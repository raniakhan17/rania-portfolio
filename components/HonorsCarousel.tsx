'use client';

import { useRef } from 'react';

type Honor = {
  kind: string;
  title: string;
  detail: string;
  image?: string;
  href?: string;
};

const honors: Honor[] = [
  { kind: 'Recognition', title: 'Top Young Innovator', detail: 'Texas State Capitol · Innovation Day 2025', image: '/images/press/texas-capitol.jpg' },
  { kind: 'Patent', title: 'US Patent Granted', detail: 'SHIP helmet impact detection · US 12813550 B2', href: 'https://patents.google.com/patent/US12813550B2/en' },
  { kind: 'Patent', title: 'Patent Published', detail: 'AIMS security system · reviewed by the US Department of Defense', href: 'https://patents.google.com/patent/US20220028234A1/en' },
  { kind: 'Award', title: 'Conrad Innovator', detail: 'Global innovation recognition for Drone Defense' },
  { kind: 'Award', title: '1st Place, AI4Good Hackathon', detail: 'Promptly, an AI prompt optimization extension' },
  { kind: 'Funding', title: 'Funded, Mosaic Case Competition', detail: 'Claude9, an enterprise launch layer for AI products' },
  { kind: 'Grant', title: '$25K Patent Grant', detail: 'Aeris · also selected for the IYA Venture Showcase' },
  { kind: 'Grant', title: '$15K USC OORI Grant', detail: 'HaptiQ, a haptic assistive device for Parkinson’s' },
  { kind: 'Service', title: 'Gold Presidential Volunteer Service Award', detail: '250+ hours teaching invention and innovation' },
  { kind: 'Press', title: 'Featured in Frisco Style', detail: '“Access Granted” · August 2021', image: '/images/press/frisco-style-access-granted.jpg', href: 'https://friscostyle.com/access-granted/' },
  { kind: 'Press', title: 'Featured in Lifestyle Frisco', detail: 'Restart’s launch · May 2021', href: 'https://lifestylefrisco.com/frisco-nonprofit-founded-by-teens-is-giving-kids-a-chance-to-restart/' },
];

export function HonorsCarousel() {
  const track = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current?.scrollBy({ left: direction * 254, behavior: reduced ? 'auto' : 'smooth' });
  }

  return (
    <div className="honors-carousel">
      <div className="honors-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous honors">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Next honors">→</button>
      </div>
      <div className="honors-track" ref={track} role="region" aria-label="Honors, awards and press" tabIndex={0}>
        {honors.map((item) => {
          const body = (
            <>
              <span className="honor-visual">
                {item.image
                  ? <img src={item.image} alt="" loading="lazy" />
                  : <span className="honor-tile" aria-hidden="true"><span className="honor-tile-kind">{item.kind}</span></span>}
              </span>
              <span className="honor-kind">{item.kind}</span>
              <span className="honor-title">{item.title}</span>
              <span className="honor-detail">{item.detail}</span>
              {item.href ? <span className="honor-link">View ↗</span> : null}
            </>
          );
          return item.href
            ? <a className="honor-card" key={item.title} href={item.href} target="_blank" rel="noopener noreferrer">{body}</a>
            : <div className="honor-card" key={item.title}>{body}</div>;
        })}
      </div>

      <style jsx>{`
        .honors-carousel { position: relative; }
        .honors-controls { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 14px; }
        .honors-controls button { width: 34px; height: 34px; border-radius: 50%; background: var(--line); color: var(--primary); font-size: 16px; }
        .honors-controls button:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; }
        .honors-track { display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x proximity; padding: 2px 2px 14px; scrollbar-width: thin; }
        .honors-track:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; }
        .honor-card { flex: 0 0 240px; display: flex; flex-direction: column; gap: 4px; scroll-snap-align: start; color: var(--primary); text-decoration: none; }
        .honor-visual { display: block; width: 100%; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 14px; border: 1px solid var(--line); background: var(--line); margin-bottom: 8px; }
        .honor-visual img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .3s; }
        a.honor-card:hover .honor-visual img, a.honor-card:hover .honor-tile { transform: scale(1.03); }
        .honor-tile { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; background: #111; transition: transform .3s; }
        .honor-tile-kind { font-size: 13px; font-weight: 600; letter-spacing: .28em; text-transform: uppercase; color: #e5e5e5; }
        .honor-kind { font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
        .honor-title { font-size: 15px; line-height: 1.35; }
        .honor-detail { font-size: 13px; line-height: 1.5; color: var(--muted); }
        .honor-link { margin-top: 2px; font-size: 12.5px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
        .honor-card:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; border-radius: 14px; }
        @media (max-width: 600px) { .honor-card { flex-basis: 70%; } }
        @media (prefers-reduced-motion: reduce) { .honor-visual img, .honor-tile { transition: none; } a.honor-card:hover .honor-visual img, a.honor-card:hover .honor-tile { transform: none; } }
      `}</style>
    </div>
  );
}
