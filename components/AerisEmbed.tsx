'use client';

import { useRef } from 'react';

const AERIS_URL = 'https://aeris-web-seven.vercel.app/';

export function AerisEmbed() {
  const frame = useRef<HTMLIFrameElement>(null);

  function fullscreen() {
    const el = frame.current;
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => window.open('/aeris', '_blank'));
    else window.open('/aeris', '_blank');
  }

  return (
    <div className="aeris-embed">
      <div className="aeris-embed-bar">
        <span className="aeris-embed-label">Live site · scroll to explore</span>
        <div className="aeris-embed-actions">
          <button type="button" onClick={fullscreen}>Expand ⤢</button>
          <a href="/aeris" target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
        </div>
      </div>
      <iframe ref={frame} src={AERIS_URL} title="Aeris website" loading="lazy" allowFullScreen />

      <style jsx>{`
        .aeris-embed { margin: 28px 0 8px; border: 1px solid var(--line, #e5e7eb); border-radius: 16px; overflow: hidden; background: #fff; }
        .aeris-embed-bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 14px; border-bottom: 1px solid var(--line, #e5e7eb); background: #fafafa; }
        .aeris-embed-label { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #6b7280; }
        .aeris-embed-actions { display: flex; gap: 8px; }
        .aeris-embed-actions button, .aeris-embed-actions a {
          padding: 7px 14px; border-radius: 999px; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; text-decoration: none;
          border: 1px solid #111; background: #111; color: #fff; transition: transform .2s;
        }
        .aeris-embed-actions a { background: transparent; color: #111; }
        .aeris-embed-actions button:hover, .aeris-embed-actions a:hover { transform: translateY(-1px); }
        .aeris-embed-actions button:focus-visible, .aeris-embed-actions a:focus-visible { outline: 2px solid #6b9dce; outline-offset: 2px; }
        iframe { display: block; width: 100%; height: min(70vh, 620px); border: 0; background: #fff; }
        @media (max-width: 600px) {
          .aeris-embed-label { display: none; }
          iframe { height: 60vh; }
        }
        @media (prefers-reduced-motion: reduce) { .aeris-embed-actions button, .aeris-embed-actions a { transition: none; } }
      `}</style>
    </div>
  );
}
