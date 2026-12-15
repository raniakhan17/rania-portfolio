'use client';

import { useEffect, useRef, useState } from 'react';

// A cursor that turns into a small label bubble over any element with data-hover-label.
// Only on devices with a fine pointer that can hover; touch devices keep normal behavior.
export function CursorBubble() {
  const bubble = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    setEnabled(query.matches);
    const change = () => setEnabled(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let current: string | null = null;
    function move(e: MouseEvent) {
      const el = (e.target as Element | null)?.closest?.('[data-hover-label]');
      const next = el?.getAttribute('data-hover-label') || null;
      if (next !== current) {
        current = next;
        setLabel(next);
      }
      if (bubble.current) {
        bubble.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    }
    function leave() {
      current = null;
      setLabel(null);
    }
    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    window.addEventListener('blur', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      window.removeEventListener('blur', leave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={bubble} className={`cursor-bubble${label ? ' is-on' : ''}`} aria-hidden="true">
      <span className="cursor-bubble-text">{label}</span>
      <style jsx global>{`
        .cursor-bubble {
          position: fixed; left: 0; top: 0; z-index: 9999; pointer-events: none;
          will-change: transform;
        }
        .cursor-bubble-text {
          position: absolute; left: 20px; top: 16px; max-width: 280px; padding: 9px 14px;
          border-radius: 16px 16px 16px 4px; background: #111827; color: #fff;
          font-size: 13px; line-height: 1.35; font-weight: 500; white-space: normal; width: max-content;
          box-shadow: 0 10px 28px rgba(17, 24, 39, .22);
          opacity: 0; transform: translateY(4px) scale(.96); transform-origin: top left;
          transition: opacity .16s ease, transform .16s ease;
        }
        .cursor-bubble.is-on .cursor-bubble-text { opacity: 1; transform: none; }
        .dark .cursor-bubble-text { background: #f8fafc; color: #111827; }
        @media (prefers-reduced-motion: reduce) {
          .cursor-bubble-text { transition: none; }
        }
      `}</style>
    </div>
  );
}
