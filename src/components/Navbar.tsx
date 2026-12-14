import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Brand from './Brand';

const links = [
  {
    label: 'Study in Canada',
    items: [
      ['Study in Canada', '/study-in-canada'],
      ['Programs & PGWP', '/programs'],
      ['How to apply', '/flight-plan'],
    ],
  },
  { label: 'Student loans', to: '/student-loans' },
  {
    label: 'Visa services',
    items: [
      ['All services', '/services'],
      ['Study permits', '/study-permit'],
      ['Visitor visas', '/visitor-visa'],
      ['Other enquiries', '/contact'],
    ],
  },
  { label: 'About us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function Navigation() {
  const [mobile, setMobile] = useState(false);
  const [group, setGroup] = useState('');
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) {
        setMobile(false);
        setGroup('');
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, []);
  return (
    <header
      ref={header}
      className="mast"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          if (group) {
            header.current?.querySelector<HTMLButtonElement>('nav button[aria-expanded=true]')?.focus();
            setGroup('');
          } else {
            setMobile(false);
            header.current?.querySelector<HTMLButtonElement>('.toggle')?.focus();
          }
        }
      }}
    >
      <div className="wrap nav-row">
        <Brand />
        <nav aria-label="Main" id="menu" className={mobile ? 'expanded' : ''}>
          {links.map(({ label, to, items }) =>
            to ? (
              <NavLink key={label} to={to}>
                {label}
              </NavLink>
            ) : (
              <div key={label} className="nav-group">
                <button aria-expanded={group === label} onClick={() => setGroup(group === label ? '' : label)}>
                  {label} <ChevronDown size={15} />
                </button>
                {group === label && (
                  <div className="dropdown">
                    {items?.map(([text, url]) => (
                      <NavLink key={url} to={url}>
                        {text}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
        </nav>
        <Link className="btn" to="/apply">
          Free assessment <ArrowUpRight size={18} />
        </Link>
        <button
          className="toggle"
          aria-controls="menu"
          aria-expanded={mobile}
          aria-label={mobile ? 'Close menu' : 'Open menu'}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default function Navbar() {
  return <Navigation key={useLocation().key} />;
}
