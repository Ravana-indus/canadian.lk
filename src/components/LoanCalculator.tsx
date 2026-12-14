import { useRef, useState } from 'react';
import { Action } from './Kit';
import { trackEvent } from '../lib/analytics';
import { estimateLoan } from '../lib/loan';

export default function LoanCalculator() {
  const [amount, setAmount] = useState('40000');
  const [rate, setRate] = useState('215');
  const used = useRef(false);
  const total = Number(amount);
  const { loan, balance } = estimateLoan(total);
  const valid = total >= 1000 && total <= 250000 && Number.isInteger(total);
  const validRate = Number(rate) > 0 && Number(rate) <= 10000;
  const format = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  return (
    <section className="paper" id="calculator">
      <div className="wrap split space">
        <div>
          <div className="eyebrow">Student loans through Passage</div>
          <h2>Who pays what?</h2>
          <p>
            Enter your full tuition. See how much you could borrow and how much your family would need to cover.
          </p>
          <div
            className="funding-gauge"
            role="img"
            aria-label={
              valid
                ? 'Estimated loan covers up to ' + Math.floor((100 * loan) / total) + '% of tuition'
                : 'Enter your tuition to estimate financing'
            }
          >
            <svg viewBox="0 0 300 300" aria-hidden="true">
              <defs>
                <linearGradient id="chrome" x1="0" y1="0" x2="1" y2=".75">
                  <stop stopColor="#646872" />
                  <stop offset=".13" stopColor="#dadde3" />
                  <stop offset=".23" stopColor="white" />
                  <stop offset=".26" stopColor="#aaaeb7" />
                  <stop offset=".36" stopColor="#e8eaed" />
                  <stop offset=".51" stopColor="#a4a8b0" />
                  <stop offset=".52" stopColor="#fff" />
                  <stop offset=".76" stopColor="#a3a5ac" />
                  <stop offset="1" stopColor="#e9ebf0" />
                </linearGradient>
                <linearGradient id="ruby" x1=".8" y1="0" x2=".1" y2="1">
                  <stop stopColor="#930006" />
                  <stop offset=".14" stopColor="#ff3441" />
                  <stop offset=".31" stopColor="#bf0011" />
                  <stop offset=".52" stopColor="#fc0b1d" />
                  <stop offset=".77" stopColor="#a90005" />
                  <stop offset=".96" stopColor="#ff3641" />
                </linearGradient>
                <radialGradient id="bevel">
                  <stop offset=".78" stopColor="#000" stopOpacity=".25" />
                  <stop offset=".8" stopColor="#fff" stopOpacity=".5" />
                  <stop offset=".82" stopColor="#000" stopOpacity=".08" />
                  <stop offset=".9" stopColor="#fff" stopOpacity=".05" />
                  <stop offset=".96" stopColor="#fff" stopOpacity=".32" />
                  <stop offset="1" stopColor="#000" stopOpacity=".18" />
                </radialGradient>
              </defs>
              <g fill="none" strokeWidth="32">
                <circle cx="150" cy="150" r="127" stroke="url(#chrome)" />
                <circle
                  cx="150"
                  cy="150"
                  r="127"
                  stroke="url(#ruby)"
                  pathLength="100"
                  transform="rotate(-90 150 150)"
                  strokeDasharray={(valid ? (100 * loan) / total : 0) + ' 100'}
                />
              </g>
              <circle
                cx="150"
                cy="150"
                r="143"
                fill="url(#bevel)"
                style={{ maskImage: 'radial-gradient(circle,transparent 51.9%,black 52.5%)' }}
              />
            </svg>
            <div>
              <small>Up to</small>
              <strong>{valid ? Math.floor((100 * loan) / total) + '%' : '—'}</strong>
              <small>financed</small>
            </div>
          </div>
        </div>
        <div
          className="calculator"
          onChange={() => {
            if (!used.current) {
              used.current = true;
              trackEvent('calculator_used');
            }
          }}
        >
          <label>
            Total program tuition (CAD)
            <input
              type="number"
              inputMode="numeric"
              min="1000"
              max="250000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-invalid={!valid}
            />
          </label>
          <input
            type="range"
            aria-label="Adjust tuition in Canadian dollars"
            min="1000"
            max="250000"
            step="500"
            value={total}
            onChange={(e) => setAmount(e.target.value)}
          />
          <div aria-live="polite">
            {valid ? (
              <>
                {[
                  [loan, 'Potential loan'],
                  [balance, 'Your share'],
                ].map(([n, label]) => (
                  <div className="estimate" key={label}>
                    <span>{label}</span>
                    <strong>
                      CAD {format(+n)}
                      {validRate && <small>≈ LKR {format(Math.round(+n * +rate))}</small>}
                    </strong>
                  </div>
                ))}
              </>
            ) : (
              <p role="alert">Enter a whole amount between CAD 1,000 and 250,000.</p>
            )}
          </div>
          <label className="exchange">
            Example rate · 1 CAD in LKR
            <input
              type="number"
              min="0.01"
              max="10000"
              step="0.01"
              inputMode="decimal"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              aria-invalid={!validRate}
            />
          </label>
          <small>
            {validRate
              ? 'Illustration only. Subject to approval and a CAD 65,000 cap. Budget separately for deposits, interest, living costs and travel.'
              : 'Enter a rate between 0.01 and 10,000 to see LKR values.'}
          </small>
          <Action secondary to="/apply?pathway=Student%20Loans">
            Request a financing assessment
          </Action>
        </div>
      </div>
    </section>
  );
}
