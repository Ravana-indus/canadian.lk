import { attribution } from './attribution';
import { readConsent } from './consent';
import { trackEvent } from './analytics';
import { trackMeta } from './meta';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const frappe =
  import.meta.env.VITE_FRAPPE_LEAD_ENDPOINT || 'https://frappe-lead-worker.divine-cell-37a1.workers.dev';
export const canUpload = Boolean(supabaseUrl && supabaseKey);

export const initialProfile = {
  first_name: '',
  last_name: '',
  email: '',
  mobile_no: '',
  custom_address_: '',
  custom_city: '',
  custom_preferred_language_of_communication: '',
  custom_pathway: '',
  custom_do_you_have_a_degree: '',
  custom_do_you_have_3_passes_in_a_level_in_one_sitting: '',
  custom_do_you_have_a_gpa_of_28_or_above_or_second_class_upper: '',
  custom_do_you_have_german_language: 'No',
  custom_do_you_have_ielts_60_or_above__can_archive_60: '',
  custom_funding_capacity: '',
  notes: '',
};
export type Profile = typeof initialProfile;
export type Documents = { cv?: File; transcript?: File; other?: File[] };
type Kind = 'student' | 'visitor' | 'contact';

async function upload(file: File | undefined, prefix: string) {
  if (!file) return null;
  const { createClient } = await import('@supabase/supabase-js');
  const storage = createClient(supabaseUrl, supabaseKey).storage.from('leads');
  const path = prefix + '_' + crypto.randomUUID() + '.' + file.name.split('.').pop();
  const { error } = await storage.upload(path, file);
  if (error) throw new Error('upload');
  return storage.getPublicUrl(path).data.publicUrl;
}

async function sendPortal(lead: object) {
  // Reuse the same idempotency key across retries.
  const body = JSON.stringify(lead);
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch('/api/migration-lead', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body,
      });
      if (res.ok && (await res.json()).accepted === true) return;
      if (res.status < 500 && res.status !== 429) break;
    } catch {
      // A transient failure may occur even after the server has accepted the request.
    }
    if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
  }
  throw new Error('portal');
}

function notify(endpoint: string, data: object) {
  if (!canUpload) return;
  void fetch(supabaseUrl + '/functions/v1/' + endpoint, {
    method: 'POST',
    keepalive: true,
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + supabaseKey },
    body: JSON.stringify(data),
  }).catch(() => console.warn(endpoint + ' delivery failed'));
}

function afterAcceptance(profile: Profile, kind: Kind) {
  if (kind === 'contact') {
    trackEvent('enquiry_submitted');
    trackMeta('Contact');
    return;
  }
  trackEvent('application_submitted');
  trackMeta('SubmitApplication');
  const mobile = profile.mobile_no.replace(/\D/g, '').replace(/^(94|0)/, '');
  notify('welcome-sms', { mobile_number: mobile, source: 'Canadian.lk' });
  notify('welcome-email', {
    email: profile.email,
    name: profile.first_name + ' ' + profile.last_name,
    pathway: profile.custom_pathway,
    source: 'Canadian.lk',
    replyTo: 'hello@canadian.lk',
  });
  if (readConsent()?.marketing) {
    const event_id = crypto.randomUUID();
    window.ttq?.track('CompleteRegistration', { event_id });
    notify('tiktok-event', {
      event: 'CompleteRegistration',
      email: profile.email,
      phone: profile.mobile_no,
      user_agent: navigator.userAgent,
      url: location.origin + location.pathname,
      event_id,
    });
  }
}

export async function submitLead(profile: Profile, kind: Kind, submissionId: string, files: Documents = {}) {
  const cvUrl = await upload(files.cv, 'cv');
  const transcriptUrl = await upload(files.transcript, 'transcript');
  const otherUrls = [];
  for (const file of files.other || []) otherUrls.push(await upload(file, 'other'));
  const gpa = profile.custom_do_you_have_a_gpa_of_28_or_above_or_second_class_upper;
  const ielts = profile.custom_do_you_have_ielts_60_or_above__can_archive_60;
  const notes = [
    '[CANADIAN.LK LEAD]',
    'Requested Service: ' + profile.custom_pathway,
    kind === 'student' ? 'GPA N/A Selected: ' + (gpa === 'N/A' ? 'Yes' : 'No') : '',
    profile.notes,
  ]
    .filter(Boolean)
    .join('\n');
  const lead = {
    submissionId,
    firstName: profile.first_name,
    lastName: profile.last_name,
    email: profile.email,
    phoneNumber: profile.mobile_no,
    preferredLanguage: profile.custom_preferred_language_of_communication,
    address: profile.custom_address_,
    city: profile.custom_city,
    education: 'Requested service: ' + profile.custom_pathway,
    languageLevel: ielts ? 'IELTS 6.0+: ' + ielts : undefined,
    fundingSource: profile.custom_funding_capacity,
    notes,
    hasDegree: profile.custom_do_you_have_a_degree,
    hasALevelPasses: profile.custom_do_you_have_3_passes_in_a_level_in_one_sitting,
    hasRequiredGpa: gpa,
    hasRequiredIelts: ielts,
    cvUrl,
    transcriptUrl,
    otherUrls,
    attribution: attribution(!!readConsent()?.marketing),
  };
  if (kind === 'student') {
    // Frappe's student schema expects a trailing space on Pending Transcript.
    const payload = {
      ...profile,
      custom_pathway: 'Student',
      custom_countryselection: 'Canada',
      notes,
      custom_do_you_have_a_gpa_of_28_or_above_or_second_class_upper:
        gpa === 'Pending Transcript' ? 'Pending Transcript ' : gpa === 'N/A' ? 'No' : gpa,
      custom_cv: cvUrl,
      custom_transcript: transcriptUrl,
      custom_other_documents: otherUrls.join(', ') || null,
    };
    const res = await fetch(frappe, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('frappe');
    void sendPortal(lead).catch(() => console.warn('MigrationPortal copy failed'));
  } else {
    // Frappe cannot represent visitors. Require explicit acceptance by the portal.
    await sendPortal(lead);
  }
  // Optional notifications or tracking must never turn an accepted lead into a retry.
  try {
    afterAcceptance(profile, kind);
  } catch {
    console.warn('Follow-up delivery failed');
  }
}
