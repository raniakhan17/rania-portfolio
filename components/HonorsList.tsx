'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { honors } from '@/lib/portfolio-data';

const honorImages: Record<string, string> = {
  'Top Young Innovator': '/images/press/texas-capitol.jpg',
  'US Patent Granted': '/images/projects/ship.png',
  'Patent Published': '/images/projects/aims.png',
  'Conrad Innovator': '/images/projects/drone-defense.png',
  '1st Place, AI4Good Hackathon': '/images/projects/promptly.png',
  'Funded, Mosaic Case Competition': '/images/projects/claude9.png',
  '$25K Patent Grant': '/images/projects/aeris.png',
  'Featured Entrepreneur': '/images/press/frisco-style-access-granted.jpg',
};

export function HonorsList() {
  const [active, setActive] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  function track(e: MouseEvent) {
    setPos({ x: e.clientX, y: e.clientY });
  }

  const image = active ? honorImages[active] : undefined;

  return (
    <div className="honors-condensed-list" onMouseMove={track} onMouseLeave={() => setActive(null)}>
      {honors.map(([title, description]) => (
        <p
          key={title}
          className={honorImages[title] ? 'has-preview' : undefined}
          onMouseEnter={() => setActive(title)}
        >
          <strong>{title}</strong>
          <span>{description}</span>
        </p>
      ))}

      {mounted && createPortal(<>{Object.values(honorImages).map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          className={`honor-hover-img${image === src ? ' is-visible' : ''}`}
          style={{
            position: 'fixed', zIndex: 60, width: 220, aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 12,
            boxShadow: '0 18px 40px rgba(0,0,0,.18)', pointerEvents: 'none', left: pos.x + 24, top: pos.y,
          }}
        />
      ))}</>, document.body)}

      <style jsx>{`
        .has-preview { cursor: default; }
        .has-preview:hover strong { text-decoration: underline; text-underline-offset: 4px; }
      `}</style>
      <style jsx global>{`
        .honor-hover-img { opacity: 0; transform: translateY(-50%) scale(0.94); transition: opacity 0.18s ease, transform 0.18s ease; }
        .honor-hover-img.is-visible { opacity: 1; transform: translateY(-50%) scale(1); }
        @media (hover: none) { .honor-hover-img { display: none; } }
        @media (prefers-reduced-motion: reduce) {
          .honor-hover-img, .honor-hover-img.is-visible { transition: none; transform: translateY(-50%); }
        }
      `}</style>
    </div>
  );
}
