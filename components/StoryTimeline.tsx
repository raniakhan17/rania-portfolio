'use client';

import { useEffect, useRef, useState } from 'react';
import { AimsCaseStudy } from '@/components/ProjectsSection';
import { builds, patents, type Project } from '@/lib/portfolio-data';

const past = [
  { age: 11, text: 'launched my first business, with thousands of sales worldwide' },
  { age: 13, text: 'secured funding for my nonprofit, which refurbished and donated laptops during quarantine' },
  { age: 14, text: 'filed my first patent for tech protecting public spaces from mass shootings' },
  { age: 15, text: 'recognized as a Conrad Innovator' },
  { age: 17, text: 'three patents filed' },
];

function findProject(title: string): Project | undefined {
  return [...patents, ...builds].find((project) => project.title === title);
}

export function StoryTimeline() {
  const rows = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);
  const total = past.length + 1;

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const target = window.innerHeight * 0.45;
      let best = 0;
      let bestDistance = Infinity;
      rows.current.forEach((row, index) => {
        if (!row) return;
        const rect = row.getBoundingClientRect();
        const distance = Math.abs(rect.top + Math.min(rect.height, 80) / 2 - target);
        if (distance < bestDistance) { bestDistance = distance; best = index; }
      });
      setActive(best);
    }
    function onScroll() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function state(index: number) {
    return index < active ? 'is-past' : index === active ? 'is-active' : 'is-next';
  }

  function openProject(title: string) {
    const project = findProject(title);
    if (project) setOpen(project);
  }

  return (
    <section className="about-section story-section" id="about-story">
      <div className="about-section-heading">
        <h2>My story</h2>
        <p>From a first business at 11 to building at USC.</p>
      </div>

      <div className="story">
        <p className="story-label">In the past...</p>
        <ol className="story-list">
          {past.map((item, index) => (
            <li key={item.age} ref={(el) => { rows.current[index] = el; }} className={`story-row ${state(index)}`}>
              <span className="story-age">@{item.age}</span>
              <span className="story-text">{item.text}</span>
            </li>
          ))}
        </ol>

        <div ref={(el) => { rows.current[total - 1] = el; }} className={`story-row story-now ${state(total - 1)}`}>
          <span className="story-age">Now @19</span>
          <ul className="story-now-list">
            <li>
              <button type="button" onClick={() => openProject('SHIP')}>first patent granted</button>
            </li>
            <li>
              building at USC IYA
              <ul>
                <li>
                  <button type="button" onClick={() => openProject('Aeris')}>Aeris</button>, a non-invasive early Parkinson’s screening device that uses ML to analyze VOC signatures in sebum
                </li>
                <li>
                  <button type="button" onClick={() => openProject('Echo')}>Echo</button>, an EMG wearable that translates sign language into speech
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {open ? <AimsCaseStudy project={open} onClose={() => setOpen(null)} /> : null}

      <style jsx>{`
        .story { min-width: 0; }
        .story-label { margin: 0 0 10px; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
        .story-list { list-style: none; margin: 0; padding: 0; }
        .story-row {
          display: grid;
          grid-template-columns: minmax(84px, 120px) minmax(0, 1fr);
          gap: 18px;
          align-items: baseline;
          padding: 22px 0;
          border-bottom: 1px solid var(--line);
          transition: opacity .35s ease, color .35s ease;
        }
        .story-age {
          font-size: clamp(26px, 3vw, 38px);
          font-weight: 600;
          letter-spacing: -.03em;
          line-height: 1;
          transform-origin: left center;
          transition: transform .35s ease;
        }
        .story-text { font-size: clamp(17px, 1.6vw, 21px); line-height: 1.4; }
        .is-active { opacity: 1; color: var(--primary); }
        .is-active .story-age { transform: scale(1.12); }
        .is-past { opacity: .32; }
        .is-next { opacity: .16; }
        .story-now { margin-top: 18px; border-bottom: 0; grid-template-columns: minmax(84px, 120px) minmax(0, 1fr); }
        .story-now .story-age { font-size: clamp(22px, 2.4vw, 30px); white-space: nowrap; }
        .story-now-list { margin: 0; padding-left: 18px; font-size: clamp(17px, 1.6vw, 21px); line-height: 1.5; }
        .story-now-list li { margin: 4px 0; }
        .story-now-list ul { margin: 6px 0 0; padding-left: 20px; list-style: '› '; font-size: .85em; color: var(--muted); }
        .story-now-list button {
          padding: 0; background: none; border: 0; font: inherit; color: var(--primary);
          text-decoration: underline; text-underline-offset: 4px; cursor: pointer;
        }
        .story-now-list button:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; border-radius: 4px; }
        @media (max-width: 650px) {
          .story-row, .story-now { grid-template-columns: 1fr; gap: 6px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .story-row, .story-age { transition: none; }
          .is-active .story-age { transform: none; }
        }
      `}</style>
    </section>
  );
}
