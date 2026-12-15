'use client';

import { Compass, PenTool, Cpu, TrendingUp, type LucideIcon } from 'lucide-react';

// Edit these lists to reflect the skills you want to feature.
const skillGroups: { title: string; icon: LucideIcon; skills: string[] }[] = [
  { title: 'Product & Strategy', icon: Compass, skills: ['User research', 'Product strategy', 'Human-centered design', 'Pitch storytelling', 'Business development'] },
  { title: 'Product Development & Design', icon: PenTool, skills: ['Figma', 'Rhino', 'AutoCAD', 'Revit', 'Procreate', 'Adobe Creative Suite'] },
  { title: 'Build & Prototype', icon: Cpu, skills: ['Python', 'HTML/CSS', 'Data Visualization', 'C++', 'SQL', 'AI', 'Hardware'] },
  { title: 'Growth & GTM', icon: TrendingUp, skills: ['GTM strategy', 'Clay', 'Notion', 'Excel', 'Content strategy'] },
];

export default function SkillsSection() {
  return (
    <section className="ssf-skills-section" aria-labelledby="skills-title">
      <header className="section-title ssf-skills-header">
        <p>my toolkit</p>
        <h2 id="skills-title">Skills</h2>
        <span className="ssf-skills-intro">From research and product strategy to design, code, and launch.</span>
      </header>
      <div className="ssf-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <article className="ssf-card" key={group.title} tabIndex={0}>
              <div className="ssf-folder" aria-hidden="true">
                <svg className="ssf-back" viewBox="0 0 200 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="ssfBack" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#7cbcf5" />
                      <stop offset="1" stopColor="#4a9be8" />
                    </linearGradient>
                  </defs>
                  <path d="M18 0h46c5 0 8.6 1.8 11.4 5.4L84 16h98c9.9 0 18 8.1 18 18v98c0 9.9-8.1 18-18 18H18c-9.9 0-18-8.1-18-18V18C0 8.1 8.1 0 18 0z" fill="url(#ssfBack)" />
                </svg>
                <span className="ssf-paper ssf-paper-0">
                  <span className="ssf-paper-text">{group.skills[0]}</span>
                  <span className="ssf-line" /><span className="ssf-line" /><span className="ssf-line short" />
                </span>
                <span className="ssf-paper ssf-paper-1">
                  <span className="ssf-paper-text">{group.skills[1]}</span>
                  <span className="ssf-line" /><span className="ssf-line" /><span className="ssf-line short" />
                </span>
                <span className="ssf-front">
                  <span className="ssf-front-icon"><Icon size={22} strokeWidth={1.8} /></span>
                  <span className="ssf-front-meta">{group.skills.length} skills</span>
                  <span className="ssf-front-rule" /><span className="ssf-front-rule" />
                </span>
              </div>
              <h3 className="ssf-title">{group.title}</h3>
              <p className="ssf-list">{group.skills.map((skill, i) => <span key={skill}><span className="ssf-item">{skill}{i < group.skills.length - 1 ? ' ·' : ''}</span>{i < group.skills.length - 1 ? ' ' : ''}</span>)}</p>
            </article>
          );
        })}
      </div>
      <style jsx>{`
        .ssf-skills-section { grid-column: 1 / -1; width: 100%; min-width: 0; color: var(--foreground, #374151); }
        .ssf-skills-header { margin-bottom: 20px; }
        .ssf-skills-header h2 { margin: 0; font-size: 28px; line-height: 1.2; }
        .ssf-skills-header p { margin: 0 0 8px; font-size: 12px; }
        .ssf-skills-intro { display: block; margin-top: 12px; font-size: 15px; line-height: 1.6; }

        .ssf-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
        @media (max-width: 980px) { .ssf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 520px) { .ssf-grid { grid-template-columns: minmax(0, 1fr); } }

        .ssf-card {
          display: flex; flex-direction: column; align-items: center; min-width: 0;
          padding: 22px 14px 20px; border-radius: 26px; background: transparent; outline: none;
          transition: background .3s ease;
        }
        .ssf-card:hover, .ssf-card:focus-visible { background: rgba(17, 24, 39, .045); }
        :global(.dark) .ssf-card:hover, :global(.dark) .ssf-card:focus-visible { background: rgba(255, 255, 255, .06); }

        /* ---------- folder ---------- */
        .ssf-folder { position: relative; width: 176px; max-width: 100%; aspect-ratio: 200 / 150; margin-bottom: 16px; }
        .ssf-back { position: absolute; inset: 0; width: 100%; height: 100%; filter: drop-shadow(0 14px 22px rgba(74, 155, 232, .28)); }

        .ssf-paper {
          position: absolute; top: 9%; width: 52%; height: 62%; padding: 10px 10px;
          display: flex; flex-direction: column; gap: 6px; background: #fff;
          border-radius: 9px; box-shadow: 0 4px 14px rgba(15, 40, 80, .14);
          transition: transform .55s cubic-bezier(.34, 1.35, .64, 1);
        }
        .ssf-paper-0 { left: 12%; transform: rotate(-7deg); z-index: 1; }
        .ssf-paper-1 { right: 12%; transform: rotate(6deg) translateY(4px); z-index: 2; transition-delay: 40ms; }
        .ssf-paper-text { font-size: 9px; line-height: 1.2; font-weight: 700; color: #4b5563; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ssf-line { display: block; height: 4px; width: 100%; border-radius: 3px; background: #e5e7eb; }
        .ssf-line.short { width: 55%; }
        .ssf-card:hover .ssf-paper-0, .ssf-card:focus-visible .ssf-paper-0 { transform: translate(-2px, -20px) rotate(-10deg); }
        .ssf-card:hover .ssf-paper-1, .ssf-card:focus-visible .ssf-paper-1 { transform: translate(2px, -24px) rotate(8deg); }

        .ssf-front {
          position: absolute; left: 0; right: 0; bottom: 0; height: 70%; z-index: 3;
          display: flex; flex-direction: column; justify-content: flex-end; gap: 4px;
          padding: 0 16px 14px; border-radius: 16px; overflow: hidden;
          background: linear-gradient(180deg, rgba(150, 202, 248, .78) 0%, rgba(92, 166, 238, .9) 100%);
          border: 1px solid rgba(255, 255, 255, .5);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, .7), 0 10px 24px -10px rgba(40, 110, 200, .55);
          backdrop-filter: blur(10px) saturate(1.3); -webkit-backdrop-filter: blur(10px) saturate(1.3);
          transform-origin: bottom center; transition: transform .5s cubic-bezier(.34, 1.3, .64, 1);
        }
        .ssf-card:hover .ssf-front, .ssf-card:focus-visible .ssf-front { transform: perspective(600px) rotateX(-14deg); }
        .ssf-front-icon {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -62%);
          color: rgba(255, 255, 255, .92); filter: drop-shadow(0 1px 1px rgba(30, 90, 170, .3));
        }
        .ssf-front-meta { font-size: 11px; font-weight: 600; color: rgba(255, 255, 255, .88); letter-spacing: .02em; }
        .ssf-front-rule { display: block; height: 1px; background: rgba(255, 255, 255, .38); }
        .ssf-front-rule + .ssf-front-rule { margin-top: 3px; }

        .ssf-title { margin: 0 0 6px; font-family: 'Manrope', sans-serif; font-size: 16px; line-height: 1.35; font-weight: 600; color: var(--primary, #111827); text-align: center; }
        .ssf-list .ssf-item { white-space: nowrap; }
        .ssf-list { margin: 0; max-width: 250px; font-size: 13px; line-height: 1.55; color: var(--muted, #6b7280); text-align: center; }

        @media (prefers-reduced-motion: reduce) {
          .ssf-card, .ssf-front, .ssf-paper { transition: none; }
        }
      `}</style>
    </section>
  );
}
