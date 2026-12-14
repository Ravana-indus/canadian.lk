import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export function Meta({ title, text }: { title: string; text: string }) {
  const url = 'https://www.canadian.lk' + useLocation().pathname;
  return (
    <Helmet>
      <title>{title + ' | Canadian.lk'}</title>
      <meta name="description" content={text} />
      <meta property="og:title" content={title + ' | Canadian.lk'} />
      <meta property="og:description" content={text} />
      <meta property="og:url" content={url} />
      <link rel="canonical" href={url} />
    </Helmet>
  );
}

export function Action({
  to = '/apply',
  children = 'Check my eligibility',
  secondary = false,
}: {
  to?: string;
  children?: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link to={to} className={secondary ? 'text-link' : 'btn'}>
      {children} <ArrowRight size={19} />
    </Link>
  );
}

export function Intro({
  label,
  title,
  text,
  image,
  dark = false,
  children,
}: {
  label: string;
  title: string;
  text: string;
  image?: string;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={dark ? 'studio night' : 'studio'}>
      <Meta title={title} text={text} />
      <div className={'wrap intro space ' + (image ? 'split' : '')}>
        <div>
          <div className="eyebrow">{label}</div>
          <h1>{title}</h1>
          <p>{text}</p>
          {children}
        </div>
        {image && <img width="600" height="600" alt="" src={'/images/glass/' + image + '.webp'} />}
      </div>
    </section>
  );
}

export function Steps({
  title,
  rows,
  label = 'How it works',
}: {
  title: string;
  rows: string[][];
  label?: string;
}) {
  return (
    <section className="wrap split space align-top">
      <div>
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
      </div>
      <ol className="steps">
        {rows.map(([name, copy], i) => (
          <li key={name}>
            <span>0{i + 1}</span>
            <div>
              <h3>{name}</h3>
              <p>{copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CommonQuestions({ items }: { items: string[][] }) {
  return (
    <section className="wrap split space align-top faq">
      <div>
        <div className="eyebrow">Frequently asked questions</div>
        <h2>Before you apply</h2>
        <Action secondary to="/contact">
          Ask our team
        </Action>
      </div>
      <div>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q} <Plus size={21} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Invitation({ to = '/apply' }: { to?: string }) {
  return (
    <section className="invitation">
      <div className="wrap">
        <div>
          <h2>Let’s talk about Canada.</h2>
          <p>Speak to our team in English, Sinhala or Tamil.</p>
        </div>
        <Link to={to} className="btn">
          Get a free assessment <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section className="partners">
      <div className="wrap space">
        <div className="eyebrow">Our Canadian partners</div>
        <h2>Who handles your application?</h2>
        <div className="split align-top">
          <div>
            <h3>
              <a href="https://passage.com/" target="_blank" rel="noreferrer">
                Passage <ArrowUpRight />
              </a>
            </h3>
            <p>
              Our student financing partner assesses your application and sets out the loan amount, upfront
              payment and repayment terms for your program.
            </p>
            <Action secondary to="/student-loans">
              Explore student loans
            </Action>
          </div>
          <div>
            <h3>
              <a href="https://www.borderpass.ai/" target="_blank" rel="noreferrer">
                BorderPass <ArrowUpRight />
              </a>
            </h3>
            <p>
              Through BorderPass, a licensed Canadian immigration lawyer reviews your study permit file and
              submits it to Immigration, Refugees and Citizenship Canada (IRCC).
            </p>
            <Action secondary to="/study-permit">
              See how legal review works
            </Action>
          </div>
        </div>
      </div>
    </section>
  );
}
