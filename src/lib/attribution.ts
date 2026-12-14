// Carry campaign data across in-app navigation, without forwarding arbitrary URL fields.
const allowed = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'campaign_id',
  'ad_set_id',
  'ad_id',
  'fbclid',
  'gclid',
  'referral_code',
];
let campaign: Record<string, string> = {};

export function rememberCampaign(search: string, permitted: boolean) {
  if (!permitted) {
    campaign = {};
    return;
  }
  const entries = [...new URLSearchParams(search)].filter(
    ([k, v]) => allowed.includes(k) && v && v.length <= 500,
  );
  if (entries.length) campaign = Object.fromEntries(entries);
}

export function attribution(permitted: boolean) {
  return permitted ? { ...campaign } : {};
}
