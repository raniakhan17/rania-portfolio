'use client';

import { FlaskConical, HeartHandshake, type LucideIcon } from 'lucide-react';

type Honor = {
  kind: string;
  title: string;
  detail: string;
  image?: string;
  icon?: LucideIcon;
  href?: string;
};

const honors: Honor[] = [
  { kind: 'Recognition', title: 'Top Young Innovator', detail: 'Texas State Capitol · Innovation Day 2025', image: '/images/press/texas-capitol.jpg' },
  { kind: 'Patent', title: 'US Patent Granted', detail: 'SHIP · US 12813550 B2', image: '/images/projects/ship.png', href: 'https://patents.google.com/patent/US12813550B2/en' },
  { kind: 'Patent', title: 'Patent Published', detail: 'AIMS · reviewed by the US Department of Defense', image: '/images/projects/aims.png', href: 'https://patents.google.com/patent/US20220028234A1/en' },
  { kind: 'Award', title: 'Conrad Innovator', detail: 'Drone Defense', image: '/images/projects/drone-defense.png' },
  { kind: 'Award', title: '1st Place, AI4Good', detail: 'Promptly', image: '/images/projects/promptly.png' },
  { kind: 'Funding', title: 'Funded, Mosaic', detail: 'Claude9', image: '/images/projects/claude9.png' },
  { kind: 'Grant', title: '$25K Patent Grant', detail: 'Aeris · IYA Venture Showcase', image: '/images/projects/aeris.png' },
  { kind: 'Grant', title: '$15K USC OORI Grant', detail: 'HaptiQ, haptic assistive device', icon: FlaskConical },
  { kind: 'Service', title: 'Gold Presidential Volunteer Service Award', detail: '250+ hours teaching invention', icon: HeartHandshake },
  { kind: 'Press', title: 'Featured in Frisco Style', detail: '“Access Granted” · 2021', image: '/images/press/frisco-style-access-granted.jpg', href: 'https://friscostyle.com/access-granted/' },
  { kind: 'Press', title: 'Featured in Lifestyle Frisco', detail: 'Restart’s launch · 2021', image: '/images/projects/restart.png', href: 'https://lifestylefrisco.com/frisco-nonprofit-founded-by-teens-is-giving-kids-a-chance-to-restart/' },
];

function Card({ item, hidden }: { item: Honor; hidden?: boolean }) {
  const Icon = item.icon;
  const body = (
    <>
      <span className="honor-visual">
        {item.image
          ? <img src={item.image} alt="" loading="lazy" />
          : Icon ? <span className="honor-icon"><Icon size={34} strokeWidth={1.5} /></span> : null}
      </span>
      <span className="honor-kind">{item.kind}</span>
      <span className="honor-title">{item.title}</span>
      <span className="honor-detail">{item.detail}</span>
      {item.href ? <span className="honor-link">View ↗</span> : null}
    </>
  );
  return item.href
    ? <a className="honor-card" href={item.href} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>{body}</a>
    : <div className="honor-card">{body}</div>;
}

export function HonorsCarousel() {
  return (
    <div className="honors-marquee" role="region" aria-label="Honors, awards and press">
      <div className="honors-track">
        <div className="honors-set">
          {honors.map((item) => <Card key={item.title} item={item} />)}
        </div>
        <div className="honors-set" aria-hidden="true">
          {honors.map((item) => <Card key={item.title} item={item} hidden />)}
        </div>
      </div>

      <style jsx>{`
        .honors-marquee {
          overflow: hidden;
          -webkit-mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
          mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
        }
        .honors-track { display: flex; width: max-content; animation: honors-scroll 55s linear infinite; }
        .honors-marquee:hover .honors-track,
        .honors-marquee:focus-within .honors-track { animation-play-state: paused; }
        .honors-set { display: flex; gap: 12px; padding-right: 12px; }
        @keyframes honors-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .honors-marquee :global(.honor-card) { flex: 0 0 168px; display: flex; flex-direction: column; gap: 3px; color: var(--primary); text-decoration: none; }
        .honors-marquee :global(.honor-visual) { display: block; width: 100%; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 12px; border: 1px solid var(--line); background: var(--line); margin-bottom: 6px; }
        .honors-marquee :global(.honor-visual img) { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .3s; }
        .honors-marquee :global(a.honor-card:hover .honor-visual img) { transform: scale(1.04); }
        .honors-marquee :global(.honor-icon) { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; background: #111; color: #f5f5f5; }
        .honors-marquee :global(.honor-kind) { font-size: 9.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
        .honors-marquee :global(.honor-title) { font-size: 13.5px; line-height: 1.3; }
        .honors-marquee :global(.honor-detail) { font-size: 12px; line-height: 1.45; color: var(--muted); }
        .honors-marquee :global(.honor-link) { font-size: 11.5px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
        .honors-marquee :global(.honor-card:focus-visible) { outline: 2px solid var(--blue); outline-offset: 3px; border-radius: 12px; }
        @media (prefers-reduced-motion: reduce) {
          .honors-marquee { overflow-x: auto; -webkit-mask-image: none; mask-image: none; }
          .honors-track { animation: none; }
          .honors-set[aria-hidden='true'] { display: none; }
          .honors-marquee :global(.honor-visual img) { transition: none; }
        }
      `}</style>
    </div>
  );
}
