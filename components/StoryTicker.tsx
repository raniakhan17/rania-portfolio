'use client';

import { useEffect, useState } from 'react';

const milestones = [
  { age: '@11', text: 'launched my first business, with thousands of sales worldwide' },
  { age: '@13', text: 'secured funding for my nonprofit, which refurbished and donated laptops during quarantine' },
  { age: '@14', text: 'filed my first patent for tech protecting public spaces from mass shootings' },
  { age: '@15', text: 'recognized as a Conrad Innovator' },
  { age: '@17', text: 'three patents filed' },
  { age: 'Now @19', text: 'first patent granted' },
  { age: 'Now @19', text: 'building Aeris, a non-invasive ML screening device for early Parkinson’s' },
  { age: 'Now @19', text: 'building Echo, an EMG wearable that translates sign language into speech' },
];

const n = milestones.length;
const at = (i: number) => milestones[((i % n) + n) % n];

export function StoryTicker() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const change = () => setReduced(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % n), 2800);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  // Track holds four rows; it rolls up one row so rows 2–4 end up visible
  // (previous, current, next).
  const rows = [at(index - 2), at(index - 1), at(index), at(index + 1)];
  const roles = ['gone', 'side', 'current', 'side'];

  return (
    <div className="story-ticker">
      <button
        type="button"
        className="ticker-window"
        onClick={() => setIndex((i) => (i + 1) % n)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-label="Show next milestone"
      >
        <span className="ticker-track" key={index} aria-hidden="true">
          {rows.map((item, i) => (
            <span className={`ticker-row is-${roles[i]}`} key={i}>
              <strong>{item.age}</strong>
              <span className="ticker-text">{item.text}</span>
            </span>
          ))}
        </span>
      </button>
      <ul className="sr-only">
        {milestones.map((m) => <li key={m.text}>{m.age}: {m.text}</li>)}
      </ul>

      <style jsx>{`
        .story-ticker { --row: 1.75em; margin: 2px 0; }
        .ticker-window {
          position: relative; display: block; width: 100%; height: calc(var(--row) * 3);
          overflow: hidden; padding: 0; text-align: left; background: none; border: 0;
          font: inherit; color: inherit; cursor: pointer;
        }
        .ticker-window:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; border-radius: 6px; }
        .ticker-track { display: block; animation: ticker-roll .6s cubic-bezier(.22, .8, .3, 1) both; }
        .ticker-row {
          display: flex; align-items: baseline; gap: 10px; height: var(--row); line-height: var(--row);
          white-space: nowrap; transition: opacity .6s ease;
        }
        .ticker-row strong { flex: 0 0 auto; min-width: 4.6em; font-weight: 600; color: var(--primary); }
        .ticker-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .is-current { opacity: 1; animation: ticker-brighten .6s ease both; }
        .is-current .ticker-text { color: var(--primary); }
        .is-side { opacity: .28; }
        .is-gone { opacity: 0; }
        .is-side:first-of-type, .ticker-row:nth-child(2) { animation: ticker-dim .6s ease both; }
        @keyframes ticker-roll { from { transform: translateY(0); } to { transform: translateY(calc(var(--row) * -1)); } }
        @keyframes ticker-brighten { from { opacity: .28; } to { opacity: 1; } }
        @keyframes ticker-dim { from { opacity: 1; } to { opacity: .28; } }
        @media (max-width: 700px) {
          .story-ticker { --row: 2.9em; font-size: .9em; }
          .ticker-row { align-items: center; white-space: normal; line-height: 1.4; }
          .ticker-text { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
          .ticker-row strong { min-width: 4.2em; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ticker-track { animation: none; transform: translateY(calc(var(--row) * -1)); }
          .is-current, .ticker-row:nth-child(2) { animation: none; }
        }
      `}</style>
    </div>
  );
}
