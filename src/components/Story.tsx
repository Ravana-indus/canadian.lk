import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

const chapters = ['The house', 'The course', 'The agent'];
const scenes = [
  {
    image: 'mortgage',
    alt: 'A chain and padlock bind a glass house.',
    title: '“Just mortgage the house.”',
    text: 'An offer letter arrives. So does the tuition bill. Suddenly the home your parents spent years building is on the line.',
    action: 'See another way',
  },
  {
    image: 'keys',
    alt: 'The chain lies broken. The family keeps the key.',
    title: 'The keys stay with you.',
    text: 'We help eligible students borrow up to 75% of tuition through Passage, without putting the family home up as collateral.',
    action: 'Estimate my loan',
    to: '#calculator',
  },
  {
    image: 'dead-end',
    alt: 'A graduation cap sits at the end of a broken bridge.',
    title: '“Any course will do.”',
    text: 'Two programs at the same college can have different rules for a post-graduation work permit. Did your agent check yours?',
    action: 'See what we check',
  },
  {
    image: 'bridge',
    alt: 'An intact glass bridge connects graduation to Toronto.',
    title: 'We check before you pay.',
    text: 'We check the school, campus and exact program against current Canadian rules. We only apply to PGWP-eligible programs. Personal requirements still apply.',
    action: 'Explore programs',
    to: '/programs',
  },
  {
    image: 'agent',
    alt: 'A faceless agent offers a cracked passport.',
    title: '“Visa guaranteed.”',
    text: 'The agent around the corner says it’s a sure thing. But who will sign your file? No agent can guarantee a Canadian visa.',
    action: 'See who files your application',
  },
  {
    image: 'passport',
    alt: 'An intact passport stands behind a chrome shield and a fountain pen.',
    title: 'A lawyer signs off.',
    text: 'We prepare your study permit file with you. A licensed Canadian immigration lawyer reviews and submits it through BorderPass. Canada makes the decision.',
    action: 'Check my eligibility',
    to: '/apply',
  },
];

export type StoryPlayer = { start: () => void };

export default function Story({ ref }: { ref: Ref<StoryPlayer> }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const timer = useRef<HTMLSpanElement>(null);
  const scene = scenes[index];
  const final = index === scenes.length - 1;

  const seek = (position: number, play = false) => {
    timer.current?.getAnimations().forEach((animation) => (animation.currentTime = 0));
    setIndex(position);
    setPlaying(play);
    setFinished(false);
  };
  useImperativeHandle(ref, () => ({
    start() {
      seek(0, true);
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'center',
      });
    },
  }));

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    const onHide = () => {
      if (document.hidden) setPlaying(false);
    };
    observer.observe(panel.current!);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onHide);
    };
  }, []);

  const playLabel = finished ? 'Replay story' : playing ? 'Pause story' : 'Play story';
  const Icon = finished ? RotateCcw : playing ? Pause : Play;
  return (
    <section className="film" tabIndex={-1} ref={panel} aria-label="The Canadian.lk story" id="story">
      <div className="wrap theatre">
        <div className="chapters" role="group" aria-label="Story chapters">
          {chapters.map((name, n) => (
            <button key={name} aria-pressed={Math.floor(index / 2) === n} onClick={() => seek(n * 2)}>
              <span>0{n + 1}</span>
              {name}
            </button>
          ))}
        </div>
        <div className="screen" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <div className="cinema">
            {scenes.map(({ image, alt }, n) => (
              <img
                aria-hidden={index !== n}
                loading="lazy"
                width="626"
                height="626"
                key={image}
                className={n === index ? 'show' : ''}
                src={'/images/glass/' + image + '.webp'}
                alt={alt}
              />
            ))}
          </div>
          <div className="scene" key={index}>
            <div className="eyebrow">{index % 2 ? 'With Canadian.lk' : 'The risk'}</div>
            <h2>{scene.title}</h2>
            <p>{scene.text}</p>
            {scene.to ? (
              <Link className="text-link" to={scene.to}>
                {scene.action}
                <ArrowRight size={18} />
              </Link>
            ) : (
              <button className="text-link" onClick={() => seek(index + 1)}>
                {scene.action}
                <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
        <div className="controls">
          <button
            aria-label={playLabel}
            title={playLabel}
            onClick={() => (finished ? seek(0, true) : setPlaying(!playing))}
          >
            <Icon size={16} fill={finished ? 'none' : 'currentColor'} />
          </button>
          <div className="frames">
            {scenes.map(({ title }, n) => (
              <button
                key={title}
                aria-label={'Scene ' + (n + 1) + ' – ' + title}
                aria-current={n === index ? 'step' : undefined}
                onClick={() => seek(n)}
              >
                <span className="track">
                  <span
                    className={n < index ? 'complete' : n === index ? 'elapsed' : ''}
                    key={index}
                    ref={n === index ? timer : null}
                    style={{
                      animationPlayState: playing ? 'running' : 'paused',
                      animationDuration: n % 2 ? '8s' : '6s',
                    }}
                    onAnimationEnd={() => {
                      if (n !== index) return;
                      if (final) {
                        setFinished(true);
                        setPlaying(false);
                      } else setIndex(index + 1);
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
          <span>0{index + 1} / 06</span>
          <button disabled={index === 0} onClick={() => seek(index - 1)} aria-label="Previous scene">
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={() => seek(final ? 0 : index + 1)}
            aria-label={final ? 'Return to first scene' : 'Next scene'}
          >
            {final ? <RotateCcw size={18} /> : <ArrowRight size={18} />}
          </button>
        </div>
      </div>
    </section>
  );
}
