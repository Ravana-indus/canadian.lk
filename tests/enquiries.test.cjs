const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

// Match the tracking tests. Never contact a CRM or advertising service.
function load(name, overrides = {}) {
  const context = { exports: {}, URLSearchParams, ...overrides };
  const source = fs.readFileSync('src/lib/' + name + '.ts', 'utf8').replaceAll(
    'import.meta.env',
    JSON.stringify({
      VITE_FRAPPE_LEAD_ENDPOINT: 'https://example.test/student',
    }),
  );
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  vm.runInNewContext(outputText, context);
  return context.exports;
}

test('illustration keeps the family contribution separate and caps the loan', () => {
  const { estimateLoan } = load('loan');
  assert.equal(estimateLoan(40000).loan, 30000);
  assert.equal(estimateLoan(40000).balance, 10000);
  assert.equal(estimateLoan(100000).loan, 65000);
  assert.equal(estimateLoan(100000).balance, 35000);
});

test('campaign survives internal links, ignores private fields and clears on withdrawal', () => {
  const { attribution, rememberCampaign } = load('attribution');
  rememberCampaign('?utm_source=paid&email=private&gclid=click', true);
  rememberCampaign('?pathway=Student', true);
  assert.deepEqual({ ...attribution(true) }, { utm_source: 'paid', gclid: 'click' });
  assert.deepEqual({ ...attribution(false) }, {});
  rememberCampaign('', false);
  assert.deepEqual({ ...attribution(true) }, {});
});

function setup(accept, ok = true) {
  const events = [],
    requests = [];
  const deps = {
    './consent': { readConsent: () => ({ marketing: false }) },
    './analytics': { trackEvent: (e) => events.push(e) },
    './meta': { trackMeta: (e) => events.push(e) },
    './attribution': { attribution: () => ({}) },
  };
  const { initialProfile, submitLead } = load('leads', {
    require: (key) => deps[key],
    fetch: async (url, options) => {
      requests.push({ url, body: JSON.parse(options.body) });
      return { status: ok ? 200 : 400, ok, json: async () => ({ accepted: accept }) };
    },
  });
  const profile = { ...initialProfile, first_name: 'A', last_name: 'B', mobile_no: '0770000000' };
  return {
    events,
    requests,
    submit: (kind, custom_pathway) => submitLead({ ...profile, custom_pathway }, kind, 'test-id'),
  };
}

test('a student goes to Frappe and MigrationPortal with the actual service and one conversion', async () => {
  const s = setup(true);
  await s.submit('student', 'Student Loans');
  assert.equal(s.requests[0].body.custom_pathway, 'Student');
  assert.equal(s.requests[1].url, '/api/migration-lead');
  assert.match(s.requests[1].body.notes, /Student Loans/);
  assert.deepEqual(s.events, ['application_submitted', 'SubmitApplication']);
});

test('a visitor goes directly to the portal without being labelled a student', async () => {
  const s = setup(true);
  await s.submit('visitor', 'Visitor Visa');
  assert.equal(s.requests.length, 1);
  assert.equal(s.requests[0].url, '/api/migration-lead');
  assert.match(s.requests[0].body.notes, /Visitor Visa/);
  assert.deepEqual(s.events, ['application_submitted', 'SubmitApplication']);
});

test('contact delivery is distinct from an assessment', async () => {
  const s = setup(true);
  await s.submit('contact', 'General enquiry');
  assert.deepEqual(s.events, ['enquiry_submitted', 'Contact']);
});

test('failed or unconfirmed submissions never convert', async () => {
  for (const kind of ['contact', 'visitor', 'student']) {
    const s = setup(false, kind !== 'student');
    await assert.rejects(s.submit(kind, 'Test'));
    assert.deepEqual(s.events, []);
  }
});
