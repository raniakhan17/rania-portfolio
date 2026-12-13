'use client';

import { useEffect, useState } from 'react';

const milestones = [
  { age: '@11', text: 'launched my first business, with thousands of sales worldwide' },
  { age: '@13', text: 'secured funding for my nonprofit, which refurbished and donated laptops during quarantine' },
  { age: '@14', text: 'filed my first patent for tech protecting public spaces from mass shootings' },
  { age: '@15', text: 'recognized as a Conrad Innovator' },
  { age: '@17', text: 'three patents filed' },
  { age: 'Now @19', text: 'first patent granted' },
  { age: 'Now @19', text: 'building Aeris, a non-invasive early Parkinson’s screening device that uses ML to analyze VOC signatures in sebum' },
  { age: 'Now @19', text: 'building Echo, an EMG wearable that translates sign language into speech' },
];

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
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % milestones.length), 3200);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const item = milestones[index];

  return (
    <div className="story-ticker">
      <button
        type="button"
        className="ticker-line"
        onClick={() => setIndex((i) => (i + 1) % milestones.length)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-label="Show next milestone"
      >
        <span className="ticker-item" key={index} aria-hidden="true">
          <strong>{item.age}</strong> {item.text}
        </span>
      </button>
      <ul className="sr-only">
        {milestones.map((m) => <li key={m.text}>{m.age}: {m.text}</li>)}
      </ul>

      <style jsx>{`
        .story-ticker { margin: 4px 0 0; }
        .ticker-line {
          display: flex; align-items: flex-start; width: 100%; min-height: 3.4em; padding: 0; text-align: left;
          background: none; border: 0; font: inherit; color: inherit; cursor: pointer;
        }
        .ticker-line:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; border-radius: 6px; }
        .ticker-item { display: block; line-height: 1.5; animation: ticker-in .5s ease both; }
        .ticker-item strong { color: var(--primary); font-weight: 600; margin-right: 4px; }
        @keyframes ticker-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .ticker-item { animation: none; } }
      `}</style>
    </div>
  );
}
