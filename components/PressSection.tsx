'use client';

import Reveal from '@/components/Reveal';

const recognition = [
  'Top Young Innovator · Texas State Capitol',
  'US Patent granted · SHIP',
  'Patent published · AIMS, reviewed by the US DoD',
  '1st place · AI4Good Hackathon',
  'Conrad Innovator',
  'Funded · Mosaic Case Competition',
  '$25K grant · Aeris',
  '$15K USC OORI grant · HaptiQ',
  'IYA Venture Showcase',
];

const press: Array<{ outlet: string; date: string; title: string; blurb: string; href?: string; image?: string; kicker?: string }> = [
  {
    outlet: 'Texas State Capitol',
    date: 'Recognition',
    kicker: 'Award',
    title: 'Top Young Innovator',
    blurb: 'Recognized as a top young innovator at the Texas House of Representatives in Austin.',
    image: '/images/press/texas-capitol.jpg',
  },
  {
    outlet: 'Frisco Style',
    date: 'August 2021',
    title: 'Access Granted',
    blurb: 'A profile of The Restart Company, the nonprofit I co-founded to refurbish and donate laptops to students who don’t have one.',
    href: 'https://friscostyle.com/access-granted/',
    image: '/images/press/frisco-style-access-granted.jpg',
  },
  {
    outlet: 'Lifestyle Frisco',
    date: 'May 2021',
    title: 'Frisco Nonprofit Founded by Teens is Giving Kids a Chance to Restart',
    blurb: 'Coverage of Restart’s launch and its mission to close the digital divide one laptop at a time.',
    href: 'https://lifestylefrisco.com/frisco-nonprofit-founded-by-teens-is-giving-kids-a-chance-to-restart/',
  },
];

export function PressSection() {
  return (
    <section className="section-block press-block" aria-labelledby="press-heading">
      <Reveal>
        <div className="section-title">
          <p>recognition</p>
          <h2 id="press-heading">Press &amp; Recognition</h2>
        </div>
      </Reveal>

      <Reveal>
        <ul className="recognition-list" aria-label="Awards and recognition">
          {recognition.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Reveal>

      <Reveal>
        <div className="press-grid">
          {press.map((item) => {
            const inner = (
              <>
              <span className={item.image ? 'press-media' : 'press-media press-media-type'}>
                {item.image
                  ? <img src={item.image} alt={`${item.title}, ${item.outlet}`} loading="lazy" />
                  : <span className="press-type"><span className="press-type-tag">{item.outlet}</span><span className="press-type-title">{item.title}</span></span>}
              </span>
              <span className="press-meta">{item.outlet} · {item.date}</span>
              <span className="press-title">{item.title}</span>
              <span className="press-blurb">{item.blurb}</span>
              {item.href ? <span className="press-read">Read the article ↗</span> : null}
              </>
            );
            return item.href
              ? <a className="press-card" key={item.title} href={item.href} target="_blank" rel="noopener noreferrer">{inner}</a>
              : <div className="press-card" key={item.title}>{inner}</div>;
          })}
        </div>
      </Reveal>

      <Reveal>
        <figure className="press-quote">
          <blockquote>“They are impressively articulate about their business and their mission.”</blockquote>
          <figcaption>Bradley Elledge, volunteer mentor, Frisco Young Entrepreneurs Academy, in <cite>Frisco Style</cite></figcaption>
        </figure>
      </Reveal>

      <style jsx>{`
        .press-block { margin-top: 72px; }
        .recognition-list { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 28px; padding: 0; list-style: none; }
        .recognition-list li { padding: 7px 13px; border-radius: 999px; font-size: 13px; font-weight: 600; color: #b45309; background: rgba(245, 158, 11, .1); border: 1px solid rgba(245, 158, 11, .28); }
        .recognition-list li::before { content: '★ '; font-size: 10px; }
        :global(.dark) .recognition-list li { color: #fbbf24; background: rgba(251, 191, 36, .08); border-color: rgba(251, 191, 36, .25); }
        .press-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        @media (max-width: 1000px) { .press-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        .press-card { display: flex; flex-direction: column; gap: 8px; color: var(--primary); text-decoration: none; }
        .press-media { display: block; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 18px; background: #f7f4ef; border: 1px solid var(--line); }
        .press-media img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .3s; }
        .press-card:hover .press-media img { transform: scale(1.03); }
        .press-media-type { display: flex; align-items: center; background: #111; border-color: #111; }
        .press-type { display: flex; flex-direction: column; gap: 14px; padding: 28px; }
        .press-type-tag { align-self: flex-start; padding: 6px 10px; background: #fff; color: #111; font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
        .press-type-title { color: #fff; font-size: clamp(18px, 1.9vw, 24px); font-weight: 700; line-height: 1.2; }
        .press-meta { margin-top: 8px; font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
        .press-title { font-size: 19px; line-height: 1.35; }
        .press-blurb { font-size: 14px; line-height: 1.6; color: var(--muted); }
        .press-read { font-size: 13px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
        .press-card:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; border-radius: 18px; }
        .press-quote { margin: 36px 0 0; padding: 28px 32px; border-left: 3px solid #d97706; border-radius: 0 16px 16px 0; background: var(--line); }
        .press-quote blockquote { margin: 0; font-size: clamp(18px, 2vw, 22px); line-height: 1.5; }
        .press-quote figcaption { margin-top: 12px; font-size: 13px; color: var(--muted); }
        @media (max-width: 700px) { .press-grid { grid-template-columns: 1fr; } .press-type { padding: 24px; } }
        @media (prefers-reduced-motion: reduce) { .press-media img { transition: none; } .press-card:hover .press-media img { transform: none; } }
      `}</style>
    </section>
  );
}
