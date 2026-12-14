import { type ReactNode, useRef } from 'react';
import { ArrowUpRight, Plane, Play } from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
import { Action, CommonQuestions, Invitation, Meta } from '../components/Kit';
import LoanCalculator from '../components/LoanCalculator';
import Story, { type StoryPlayer } from '../components/Story';
import './home.css';

const services = [
  ['house', 'Up to 75% financing', 'Tuition loans via Passage', '#calculator'],
  ['cap', 'PGWP-eligible only', 'We verify every program', '/programs'],
  ['shield', 'Lawyer-reviewed', 'Filed through BorderPass', '/study-permit'],
];

function Flight() {
  return (
    <div className="flight" aria-hidden="true">
      <svg className="flight-lines" viewBox="0 0 700 560" fill="none">
        <g stroke="currentColor" strokeWidth=".8">
          <ellipse cx="350" cy="300" rx="500" ry="125" transform="rotate(-19 350 300)" strokeDasharray="3 5" />
          <ellipse cx="350" cy="290" rx="415" ry="182" transform="rotate(-34 350 290)" />
          <ellipse cx="350" cy="280" rx="454" ry="145" transform="rotate(25 350 280)" opacity=".6" />
        </g>
        <g className="flight-points">
          <g transform="rotate(25 350 280)">
            <circle className="point-one" r="3" />
          </g>
          <g transform="rotate(-34 350 290)">
            <circle className="point-two" r="3.5" />
          </g>
        </g>
      </svg>
      <img
        width="1402"
        height="1122"
        alt=""
        fetchPriority="high"
        src="/images/glass/flight.webp"
        srcSet="/images/glass/flight-sm.webp 760w, /images/glass/flight.webp 1402w"
        sizes="(max-width: 700px) 82vw, 48vw"
      />
    </div>
  );
}

export default function Home() {
  const player = useRef<StoryPlayer>(null);
  const consent = useOutletContext<ReactNode>();
  return (
    <>
      <Meta
        title="Study in Canada & Canadian visas from Sri Lanka"
        text="Finance up to 75% of tuition through Passage, explore PGWP-eligible programs and get lawyer-reviewed study permit support from Sri Lanka."
      />
      <section className="takeoff">
        <div className="wrap launch">
          <div className="flight-route">
            <span>Sri Lanka</span>
            <i />
            <Plane size={17} fill="currentColor" strokeWidth={1.4} />
            <i />
            <span>Canada</span>
          </div>
          <h1>
            Study in Canada.
            <br />
            <span>Keep your home.</span>
          </h1>
          <Flight />
          <p>
            With Passage, you could finance <strong>up to 75% of tuition</strong> without mortgaging your family
            home.
          </p>
          <div className="launch-actions">
            <Link className="btn" to="/apply">
              Check my eligibility <ArrowUpRight size={19} />
            </Link>
            <button className="play-story" onClick={() => player.current?.start()}>
              <span>
                <Play fill="currentColor" size={14} />
              </span>
              Play the story
            </button>
          </div>
        </div>
        <div className="wrap highlights">
          {services.map(([image, title, caption, to]) => (
            <Link key={image} to={to}>
              <img src={'/images/glass/' + image + '-sm.webp'} width="96" height="96" alt="" />
              <div>
                <strong>{title}</strong>
                <span>{caption}</span>
              </div>
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </div>
      </section>
      {consent}
      <Story ref={player} />
      <LoanCalculator />
      <section className="visit">
        <div className="wrap">
          <div>
            <div className="eyebrow">Visitor visas</div>
            <h2>
              Be there for
              <br />
              graduation.
            </h2>
            <p>
              Flying over for the ceremony? We help families in Sri Lanka prepare their Canadian visitor visa
              applications.
            </p>
            <Action to="/visitor-visa">Plan my visit</Action>
          </div>
          <img
            src="/images/glass/visit.webp"
            width="626"
            height="626"
            loading="lazy"
            alt="A chrome suitcase with a maple leaf tag and departing plane"
          />
        </div>
      </section>
      <CommonQuestions
        items={[
          [
            'Do I need to mortgage my home?',
            'Eligible students can finance tuition without pledging their home. A deposit or upfront contribution may still be required. Check your written loan offer before you commit.',
          ],
          [
            'What does PGWP mean?',
            'A post-graduation work permit can let you work in Canada after you graduate. We only apply to programs that meet current PGWP program requirements. You must also meet the individual requirements when you apply for the permit.',
          ],
          [
            'Can you help if I already have an offer?',
            'Yes. Tell us your school, campus, program and intake. We can check financing eligibility and help prepare your study permit file.',
          ],
          [
            'Who makes the final visa decision?',
            'Canadian immigration authorities decide. A licensed lawyer reviews and files your study permit application through BorderPass. No agent or lawyer can guarantee approval.',
          ],
          [
            'What does the assessment cost?',
            'The initial assessment is free. Our team can explain the school, government, financing and legal fees that may follow.',
          ],
        ]}
      />
      <Invitation />
    </>
  );
}
