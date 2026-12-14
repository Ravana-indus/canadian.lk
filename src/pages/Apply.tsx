import { useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Details, Notice, type Fields } from '../components/ProfileFields';
import { Action, Meta } from '../components/Kit';
import { initialProfile, submitLead, canUpload, type Documents, type Profile } from '../lib/leads';
import { trackEvent } from '../lib/analytics';

const options = [
  ['All of the above', 'flight', 'Study in Canada', 'Admissions, financing and a study permit'],
  ['University Admissions', 'cap', 'Find a program', 'Shortlist and apply to a school'],
  ['Student Loans', 'house', 'Student loan', 'Explore tuition financing through Passage'],
  ['Visa & Immigration', 'law', 'Study permit', 'Get help with an existing offer'],
  ['Visitor Visa', 'shield', 'Visitor visa', 'Plan a visit to Canada'],
];
const questions: [keyof Profile, string, string[]][] = [
  ['custom_do_you_have_a_degree', 'Do you have a degree?', ['Yes', 'No', 'Pending Transcript']],
  [
    'custom_do_you_have_a_gpa_of_28_or_above_or_second_class_upper',
    'GPA of 2.8+ or second class upper?',
    ['Yes', 'No', 'Pending Transcript', 'N/A'],
  ],
  [
    'custom_do_you_have_3_passes_in_a_level_in_one_sitting',
    'Three A/L passes in one sitting?',
    ['Yes', 'No', 'Pending Results'],
  ],
  [
    'custom_do_you_have_ielts_60_or_above__can_archive_60',
    'IELTS 6.0 or equivalent?',
    ['Yes have 6.0 or better', 'No but can get', "No can't get"],
  ],
  [
    'custom_funding_capacity',
    'Available funds (LKR)',
    ['Less than 1.5 Million LKR', 'LKR 1.5M - 2.5M', 'LKR 2.5M - 4.5M', 'LKR 4.5M - 8M'],
  ],
];
const labels: Record<string, string> = {
  'N/A': 'Not applicable',
  'Yes have 6.0 or better': 'Yes, 6.0 or higher',
  'No but can get': 'Not yet, but I plan to',
  "No can't get": 'No',
  'LKR 4.5M - 8M': 'LKR 4.5M or more',
};

function Academic({ data, change }: Fields) {
  return (
    <div className="fields">
      {questions.map(([key, label, answers], i) => (
        <label key={key} className={i === 4 ? 'full' : ''}>
          {label}
          <select required name={key} value={data[key]} onChange={change}>
            <option disabled value="">
              Select an answer
            </option>
            {answers.map((value) => (
              <option value={value} key={value}>
                {labels[value] || value}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

function Assessment({ pathway }: { pathway: string }) {
  const [data, set] = useState({ ...initialProfile, custom_pathway: pathway });
  const [step, go] = useState(pathway ? 1 : 0);
  const [purpose, choose] = useState('');
  const [files, attach] = useState<Documents>({});
  const [busy, sending] = useState(false);
  const [error, warn] = useState('');
  const [id] = useState(() => crypto.randomUUID());
  const started = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const visitor = data.custom_pathway === 'Visitor Visa';
  const change: Fields['change'] = (e) => set({ ...data, [e.target.name]: e.target.value });
  function start() {
    if (!started.current) {
      started.current = true;
      trackEvent('application_started');
    }
  }
  function move(next: number) {
    warn('');
    go(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start' });
    });
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    start();
    if (step === 1) {
      trackEvent('assessment_step_completed');
      move(2);
      return;
    }
    if (step !== 2) return;
    sending(true);
    warn('');
    try {
      const profile = visitor ? { ...data, notes: 'Purpose of trip: ' + purpose + '\n' + data.notes } : data;
      await submitLead(profile, visitor ? 'visitor' : 'student', id, visitor ? {} : files);
      move(3);
    } catch (err) {
      warn(
        err instanceof Error && err.message === 'upload'
          ? 'An upload failed. Check your file or remove it to continue.'
          : 'We couldn’t confirm your submission.',
      );
    } finally {
      sending(false);
    }
  }
  const titles = [
    'How can we help?',
    visitor ? 'Your visit' : 'Your academic profile',
    'Your contact details',
    'Assessment requested',
  ];
  return (
    <div className="paper">
      <Meta
        title="Free Canada assessment"
        text="Request an assessment for Canadian admissions, student financing, a study permit or a visitor visa from Sri Lanka."
      />
      <div className="wrap split space align-top assessment">
        <div>
          <div className="eyebrow">Free assessment</div>
          <h1>Tell us about your plans.</h1>
          <p>
            Our Sri Lankan team will review your details and contact you in your preferred language. You can
            start without documents.
          </p>
          <Action secondary to="/contact">
            I have a different question
          </Action>
        </div>
        <form className="form-card" onSubmit={submit} onChange={start}>
          {step < 3 && (
            <div className="progress">
              Step {step + 1} of 3 <progress max={3} value={step + 1} />
            </div>
          )}
          <h2 ref={heading} tabIndex={-1}>
            {titles[step]}
          </h2>
          <fieldset key={step} disabled={busy}>
            {step === 0 &&
              options.map(([value, image, title, text]) => (
                <button
                  key={value}
                  type="button"
                  className="option"
                  onClick={() => {
                    start();
                    if (visitor !== (value === 'Visitor Visa')) {
                      set({
                        ...initialProfile,
                        custom_pathway: value,
                        first_name: data.first_name,
                        last_name: data.last_name,
                        email: data.email,
                        mobile_no: data.mobile_no,
                        custom_preferred_language_of_communication:
                          data.custom_preferred_language_of_communication,
                      });
                      attach({});
                      choose('');
                    } else set({ ...data, custom_pathway: value });
                    move(1);
                  }}
                >
                  <img src={'/images/glass/' + image + '-sm.webp'} alt="" />
                  <span>
                    {title}
                    <small>{text}</small>
                  </span>
                  <ArrowRight size={18} />
                </button>
              ))}
            {step === 1 && (
              <>
                {visitor ? (
                  <label>
                    Reason for visiting
                    <select required value={purpose} onChange={(e) => choose(e.target.value)}>
                      <option value="" disabled>
                        Select a reason
                      </option>
                      <option>Family or friends</option>
                      <option>Holiday</option>
                      <option>Graduation or event</option>
                      <option>Other</option>
                    </select>
                  </label>
                ) : (
                  <Academic data={data} change={change} />
                )}
                <label>
                  {visitor ? 'Travel dates and plans' : 'Program, intake or questions'} (optional)
                  <textarea name="notes" rows={3} maxLength={4000} value={data.notes} onChange={change} />
                </label>
              </>
            )}
            {step === 2 && (
              <>
                <Details data={data} change={change} />
                {!visitor && canUpload && (
                  <details className="files">
                    <summary>Supporting documents (optional)</summary>
                    <p>
                      Only include relevant academic documents. Leave out passports, bank details and
                      identification numbers. You can share documents later.
                    </p>
                    <label>
                      CV {files.cv?.name}
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => attach({ ...files, cv: e.target.files?.[0] })}
                      />
                    </label>
                    <label>
                      Transcript {files.transcript?.name}
                      <input
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={(e) => attach({ ...files, transcript: e.target.files?.[0] })}
                      />
                    </label>
                    <label>
                      Other academic files {files.other?.map((f) => f.name).join(', ')}
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={(e) => attach({ ...files, other: Array.from(e.target.files || []) })}
                      />
                    </label>
                    <button
                      type="button"
                      className="text-link"
                      onClick={(e) => {
                        attach({});
                        e.currentTarget
                          .closest('details')
                          ?.querySelectorAll('input')
                          .forEach((input) => (input.value = ''));
                      }}
                    >
                      Clear files
                    </button>
                  </details>
                )}
                <Notice error={error} />
              </>
            )}
            {step > 0 && step < 3 && (
              <div className="actions">
                <button type="button" onClick={() => move(step - 1)}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button type="submit" className="btn">
                  {busy ? 'Sending…' : step === 1 ? 'Continue' : 'Request assessment'} <ArrowRight size={17} />
                </button>
              </div>
            )}
            {step === 3 && (
              <div role="status">
                <CheckCircle2 size={34} />
                <p>
                  Thank you, {data.first_name}. We’ve received your request. Our team will contact you about
                  your next steps.
                </p>
                <Link className="text-link" to="/">
                  Return home
                </Link>
              </div>
            )}
          </fieldset>
        </form>
      </div>
    </div>
  );
}

export default function Apply() {
  const value = new URLSearchParams(useLocation().search).get('pathway');
  const pathway = options.find(([key]) => key === value)?.[0] || '';
  return <Assessment key={pathway} pathway={pathway} />;
}
