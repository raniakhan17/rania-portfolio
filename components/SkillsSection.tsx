'use client';

import type { CSSProperties } from 'react';
import { Compass, PenTool, Cpu, TrendingUp, type LucideIcon } from 'lucide-react';

// Edit these lists to reflect the skills you want to feature.
const skillGroups: { title: string; short: string; color: string; icon: LucideIcon; skills: string[] }[] = [
  { title: 'Product & Strategy', short: 'Strategy', color: '#6b9dce', icon: Compass, skills: ['User research', 'Product strategy', 'Human-centered design', 'Pitch storytelling', 'Business development'] },
  { title: 'Product Development & Design', short: 'Design', color: '#a88bd6', icon: PenTool, skills: ['Figma', 'Rhino', 'AutoCAD', 'Revit', 'Procreate', 'Adobe Creative Suite'] },
  { title: 'Build & Prototype', short: 'Build', color: '#5fb38a', icon: Cpu, skills: ['Python', 'HTML/CSS', 'Data Visualization', 'C++', 'SQL', 'AI', 'Hardware'] },
  { title: 'Growth & GTM', short: 'Growth', color: '#e3a03f', icon: TrendingUp, skills: ['GTM strategy', 'Clay', 'Notion', 'Excel', 'Content strategy'] },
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
            <article className="ssf-card" key={group.title} style={{ '--c': group.color } as CSSProperties} tabIndex={0}>
              <div className="ssf-folder" aria-hidden="true">
                <svg className="ssf-back" viewBox="0 0 150 110" preserveAspectRatio="none">
                  <path d="M12 4h38c3.2 0 5.4 1.2 7.2 3.6L62 14h76c6.6 0 12 5.4 12 12v72c0 6.6-5.4 12-12 12H12C5.4 110 0 104.6 0 98V16C0 9.4 5.4 4 12 4z" />
                </svg>
                {group.skills.slice(0, 3).map((skill, i) => (
                  <span className={`ssf-paper ssf-paper-${i}`} key={skill}>
                    <span className="ssf-paper-skill">{skill}</span>
                    <span className="ssf-paper-line" /><span className="ssf-paper-line short" />
                  </span>
                ))}
                <span className="ssf-front">
                  <Icon size={18} strokeWidth={2} />
                  <span className="ssf-front-label">{group.short}</span>
                </span>
              </div>
              <h3 className="ssf-title">{group.title}</h3>
              <ul className="ssf-chips" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
      <style jsx>{`
        .ssf-skills-section { grid-column: 1 / -1; width: 100%; min-width: 0; color: var(--foreground, #374151); }
        .ssf-skills-header { margin-bottom: 24px; }
        .ssf-skills-header h2 { margin: 0; font-size: 28px; line-height: 1.2; }
        .ssf-skills-header p { margin: 0 0 8px; font-size: 12px; }
        .ssf-skills-intro { display: block; margin-top: 12px; font-size: 15px; line-height: 1.6; }

        .ssf-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; align-items: stretch; }
        @media (max-width: 980px) { .ssf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 520px) { .ssf-grid { grid-template-columns: minmax(0, 1fr); } }

        .ssf-card {
          display: flex; flex-direction: column; min-width: 0; padding: 18px 16px 18px;
          border: 1px solid var(--line, #eceef1); border-radius: 22px; background: var(--background, #fff);
          transition: border-color .25s, box-shadow .25s, transform .25s;
        }
        .ssf-card:hover, .ssf-card:focus-visible {
          border-color: color-mix(in srgb, var(--c) 55%, transparent);
          box-shadow: 0 14px 30px -18px color-mix(in srgb, var(--c) 70%, transparent);
          transform: translateY(-2px); outline: none;
        }

        /* Folder */
        .ssf-folder { position: relative; width: 132px; height: 104px; margin: 4px auto 14px; perspective: 700px; }
        .ssf-back { position: absolute; inset: 0 0 auto 0; width: 100%; height: 96px; }
        .ssf-back path { fill: color-mix(in srgb, var(--c) 78%, #1f2937); }
        .ssf-paper {
          position: absolute; top: 14px; left: calc(50% - 34px); width: 68px; height: 78px; padding: 9px 8px;
          display: flex; flex-direction: column; gap: 6px; background: #fffdf9; color: #374151;
          border: 1px solid #ebe7e1; border-radius: 6px; box-shadow: 0 3px 10px rgba(0,0,0,.08);
          transition: transform .5s cubic-bezier(.34,1.3,.64,1);
        }
        .ssf-paper-0 { z-index: 3; transform: translate(-6px, 6px) rotate(-4deg); }
        .ssf-paper-1 { z-index: 2; transform: translate(0, 2px); transition-delay: 40ms; }
        .ssf-paper-2 { z-index: 1; transform: translate(6px, 6px) rotate(4deg); transition-delay: 80ms; }
        .ssf-paper-skill { font-size: 9px; line-height: 1.25; font-weight: 700; }
        .ssf-paper-line { height: 3px; width: 100%; background: #ece9e4; border-radius: 2px; }
        .ssf-paper-line.short { width: 60%; }
        .ssf-front {
          position: absolute; left: 0; right: 0; bottom: 8px; height: 66px; z-index: 5;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
          color: rgba(255,255,255,.95); border-radius: 10px;
          background: linear-gradient(180deg, color-mix(in srgb, var(--c) 80%, #fff) 0%, var(--c) 100%);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.45), 0 8px 18px -8px color-mix(in srgb, var(--c) 80%, #000);
          transform-origin: bottom center; transition: transform .5s cubic-bezier(.34,1.3,.64,1);
        }
        .ssf-front-label { font-size: 10.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
        .ssf-card:hover .ssf-front, .ssf-card:focus-visible .ssf-front { transform: rotateX(-24deg); }
        .ssf-card:hover .ssf-paper-0, .ssf-card:focus-visible .ssf-paper-0 { transform: translate(-36px, -26px) rotate(-14deg); }
        .ssf-card:hover .ssf-paper-1, .ssf-card:focus-visible .ssf-paper-1 { transform: translate(0, -36px); }
        .ssf-card:hover .ssf-paper-2, .ssf-card:focus-visible .ssf-paper-2 { transform: translate(36px, -26px) rotate(14deg); }

        .ssf-title { margin: 0 0 12px; font-family: 'Manrope', sans-serif; font-size: 15px; line-height: 1.35; font-weight: 600; color: var(--primary, #111827); text-align: center; }
        .ssf-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 0; padding: 0; list-style: none; }
        .ssf-chips li {
          padding: 5px 9px; border-radius: 999px; font-size: 12px; line-height: 1.3;
          background: color-mix(in srgb, var(--c) 12%, transparent);
          border: 1px solid color-mix(in srgb, var(--c) 28%, transparent);
        }

        @media (prefers-reduced-motion: reduce) {
          .ssf-card, .ssf-front, .ssf-paper { transition: none; }
          .ssf-card:hover { transform: none; }
        }
      `}</style>
    </section>
  );
}
