import { useEffect, useState, useRef, type ReactNode } from 'react';
import { rememberCampaign } from '../lib/attribution';
import { useLocation } from 'react-router-dom';
import { applyConsent, trackEvent, trackPage } from '../lib/analytics';
import { CONSENT_EVENT, CONSENT_KEY, NO_CONSENT, readConsent, saveConsent, type Consent } from '../lib/consent';

export default function TrackingConsent({
  children,
}: {
  children: (prompt: ReactNode, settings: () => void) => ReactNode;
}) {
  const { pathname, search } = useLocation();
  const [consent, setConsent] = useState(readConsent);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  const [choices, setChoices] = useState(() => readConsent() || NO_CONSENT);

  useEffect(() => {
    const update = (event: Event) => setConsent((event as CustomEvent<Consent>).detail);
    const sync = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) setConsent(readConsent());
    };
    window.addEventListener(CONSENT_EVENT, update);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CONSENT_EVENT, update);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    rememberCampaign(search, !!consent?.marketing);
    applyConsent(consent || NO_CONSENT);
    trackPage(pathname);
  }, [consent, pathname, search]);

  useEffect(() => {
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link && ['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(new URL(link.href).hostname))
        trackEvent('whatsapp_clicked');
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  const save = (next: Consent) => {
    // A first opt-in can occur after the visitor has followed a service link.
    if (!consent && next.marketing) {
      const landing = performance.getEntriesByType('navigation')[0]?.name;
      if (landing) rememberCampaign(new URL(landing).search, true);
    }
    setChoices(next);
    saveConsent(next);
    setOpen(false);
  };
  const settings = () => {
    setChoices(consent || NO_CONSENT);
    setOpen(true);
  };
  const prompt = consent ? null : (
    <section className="cookies" aria-label="Cookie preferences">
      <div className="wrap">
        <span>
          We use optional cookies for analytics and advertising.{' '}
          <button onClick={settings}>Manage choices</button>
        </span>
        <button onClick={() => save(NO_CONSENT)}>Reject optional</button>
        <button onClick={() => save({ analytics: true, marketing: true })}>Accept all</button>
      </div>
    </section>
  );
  return (
    <>
      {children(prompt, settings)}
      <dialog onClose={() => setOpen(false)} ref={dialog} aria-labelledby="cookie-title">
        <h2 id="cookie-title">Cookie settings</h2>
        <p>Choose how we measure visits. You can change these settings in the footer at any time.</p>
        <label>
          <input
            type="checkbox"
            checked={choices.analytics}
            onChange={(e) => setChoices({ ...choices, analytics: e.target.checked })}
          />
          Analytics with PostHog
        </label>
        <label>
          <input
            type="checkbox"
            checked={choices.marketing}
            onChange={(e) => setChoices({ ...choices, marketing: e.target.checked })}
          />
          Advertising with Meta, TikTok and Google Tag Manager
        </label>
        <div className="actions">
          <button className="btn" onClick={() => save(choices)}>
            Save choices
          </button>
          <button onClick={() => setOpen(false)}>Cancel</button>
        </div>
      </dialog>
    </>
  );
}
