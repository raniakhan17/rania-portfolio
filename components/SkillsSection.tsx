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
          return (
            <article className="ssf-card" key={group.title} tabIndex={0}>
              <div className="ssf-folder" aria-hidden="true">
                <svg className="ssf-back" viewBox="0 0 200 150" preserveAspectRatio="none">
                  <path d="M10 6c0-3.3 2.7-6 6-6h44c4 0 6.6 1.6 9.2 4.6L77 14h107c5.5 0 10 4.5 10 10v116H10V6z" fill="#8dbfe6" />
                </svg>
                <span className="ssf-sheet ssf-sheet-back" />
                <span className="ssf-paper">
                  {group.skills.slice(0, 3).map((skill) => (
                    <span className="ssf-paper-text" key={skill}>{skill}</span>
                  ))}
                </span>
                <span className="ssf-front" />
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
          padding: 40px 14px 20px; border-radius: 26px; background: transparent; outline: none;
          transition: background .3s ease;
        }
        .ssf-card:hover, .ssf-card:focus-visible { background: rgba(17, 24, 39, .045); }
        :global(.dark) .ssf-card:hover, :global(.dark) .ssf-card:focus-visible { background: rgba(255, 255, 255, .06); }

        /* ---------- folder ---------- */
        .ssf-folder { position: relative; width: 176px; max-width: 100%; aspect-ratio: 200 / 150; margin-bottom: 18px; perspective: 700px; }
        .ssf-back { position: absolute; inset: 0; width: 100%; height: 100%; }

        .ssf-sheet {
          position: absolute; left: 9%; right: 9%; top: 12%; height: 40%;
          background: #f4f6f8; border-radius: 3px;
        }
        .ssf-paper {
          position: absolute; left: 10%; right: 10%; top: 11%; height: 62%; z-index: 1;
          display: flex; flex-direction: column; gap: 4px; padding: 10px 12px;
          background: linear-gradient(180deg, #ffffff 0%, #ececec 100%);
          border-radius: 3px; box-shadow: 0 -1px 0 rgba(0, 0, 0, .04);
          transform: translateY(0); opacity: 1;
          transition: transform .5s cubic-bezier(.34, 1.3, .64, 1);
        }
        .ssf-paper-count { font-size: 8.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #6aa6d8; opacity: 0; transition: opacity .3s ease .1s; }
        .ssf-paper-text { font-size: 9.5px; line-height: 1.25; font-weight: 600; color: #4b5563; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0; transition: opacity .3s ease .1s; }
        .ssf-card:hover .ssf-paper, .ssf-card:focus-visible .ssf-paper { transform: translateY(-42%); }
        .ssf-card:hover .ssf-paper > span, .ssf-card:focus-visible .ssf-paper > span { opacity: 1; }

        .ssf-front {
          position: absolute; left: 5%; right: 3%; bottom: 0; top: 16%; z-index: 2;
          border-radius: 4px 4px 3px 3px;
          background: linear-gradient(180deg, #b3d4ee 0%, #a6cbe9 100%);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), inset 0 -2px 0 rgba(90, 150, 205, .35), 0 6px 14px -8px rgba(60, 120, 180, .45);
          transform-origin: bottom center;
          transition: transform .5s cubic-bezier(.34, 1.3, .64, 1), background .3s ease;
        }
        .ssf-card:hover .ssf-front, .ssf-card:focus-visible .ssf-front {
          transform: rotateX(-16deg) rotateZ(-1.2deg);
          background: linear-gradient(180deg, #aacfeb 0%, #9bc4e6 100%);
        }

        .ssf-list .ssf-item { white-space: nowrap; }
        .ssf-list {
          margin: 6px 0 0; max-width: 250px; font-size: 13px; line-height: 1.55; color: var(--muted, #6b7280); text-align: center;
          opacity: 0; transform: translateY(-4px); transition: opacity .3s ease, transform .3s ease;
        }
        .ssf-card:hover .ssf-list, .ssf-card:focus-visible .ssf-list { opacity: 1; transform: none; }
        @media (hover: none) { .ssf-list { opacity: 1; transform: none; } }
        .ssf-title { margin: 0; font-family: 'Manrope', sans-serif; font-size: 16px; line-height: 1.35; font-weight: 600; color: var(--primary, #111827); text-align: center; }

        @media (prefers-reduced-motion: reduce) {
          .ssf-card, .ssf-front, .ssf-paper, .ssf-paper > span { transition: none; }
        }
      `}</style>
    </section>
  );
}
