# Canadian.lk tracking

Production integration prepared November 12, 2026. Publishing is authorized under kabikabikabi, with Kabi as the sole commit author.

## Configuration
- PostHog: US project 727432, https://us.i.posthog.com. Public project token is in .env.production.
- Meta: preserve the latest main branch Pixel/Dataset 2008747400528081, matching the existing meta-capi function. This supersedes the earlier locally prepared pixel 1732519418883429.
- .env.production contains only public browser identifiers. Hosting environment variables override these values. Never add personal API keys or server access tokens to VITE variables.
- Existing GTM container GTM-NP98ZXSM and TikTok pixel remain present, now loaded after advertising consent. GTM consent updates are sent on withdrawal; custom tags must respect consent in the container configuration. Container contents were not audited.

## Behaviour
- Separate analytics/advertising opt-in, with a Cookie settings control in the footer. The home prompt follows the service highlights. Other pages show a compact bar.
- PostHog receives manual SPA pageviews, application_started, assessment_step_completed, application_submitted, calculator_used and enquiry_submitted. Autocapture, recording, surveys and person profiles are disabled. Query strings and fragments are stripped. In-memory persistence does not retain visitor identity across reloads.
- Meta initialization and PageView have one owner. Existing browser/server ViewContent, Contact, SubmitApplication and Lead events share event IDs for deduplication and require advertising consent.
- No application answers or documents are passed to PostHog or Meta. Existing TikTok conversion payload behaviour is preserved behind advertising consent.
- A successfully accepted assessment triggers the existing Lead, SubmitApplication and CompleteRegistration events when permitted. Accepted contact messages report Contact and enquiry_submitted separately.
- Student profiles go to Frappe first and are copied to MigrationPortal. Visitor assessments and general enquiries require explicit acceptance from /api/migration-lead. The local Vite server does not host this endpoint. Set MIGRATION_PORTAL_FORM_ID and MIGRATION_PORTAL_FORM_SECRET in the production API environment.
- Campaign fields persist in memory across client-side navigation with advertising permission and clear on withdrawal.
- Student document uploads are optional. Student and visitor assessments trigger the existing SMS and email functions when configured. No Supabase function deployment is part of this change.

## Validation
Run after dependency installation:
```
node node_modules/typescript/bin/tsc -b
node node_modules/vite/bin/vite.js build
node --test tests/*.cjs
node node_modules/eslint/bin/eslint.js src
```

After deployment, verify consent rejection/acceptance/withdrawal, route navigation, provider event receipt, and application success/failure. A complete application test triggers real CRM/email/SMS actions and needs a designated test record. Meta server delivery depends on the existing meta-capi deployment and server token; repository code alone does not establish delivery.

Review the privacy and terms pages with the business before release. Check the final production GTM container against the notice.

References: https://posthog.com/docs/libraries/js/config and https://vite.dev/guide/env-and-mode.
