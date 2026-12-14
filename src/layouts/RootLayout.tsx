import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { trackMeta } from '../lib/meta';
import TrackingConsent from '../components/TrackingConsent';
import { readConsent } from '../lib/consent';

export default function RootLayout() {
  const location = useLocation();
  const lastPath = useRef(location.pathname);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.('a')?.getAttribute('href') || '';
      if (/^(tel:|mailto:|sms:)|wa\.me|whatsapp/i.test(href)) trackMeta('Contact');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useLayoutEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    if (lastPath.current === location.pathname) return;
    lastPath.current = location.pathname;
    if (readConsent()?.marketing && window.ttq) window.ttq.page();
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [location.pathname]);

  return (
    <TrackingConsent>
      {(prompt, settings) => (
        <>
          <a className="skip" href="#main">
            Skip to main content
          </a>
          <Navbar />
          <main id="main" tabIndex={-1}>
            <Outlet context={prompt} />
          </main>
          {location.pathname !== '/' && <div className="sticky-consent">{prompt}</div>}
          <Footer settings={settings} />
        </>
      )}
    </TrackingConsent>
  );
}
