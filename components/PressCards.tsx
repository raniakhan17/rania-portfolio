'use client';

type PressItem = {
  outlet: string;
  date: string;
  title: string;
  blurb: string;
  href?: string;
  image?: string;
};

const press: PressItem[] = [
  {
    outlet: 'Texas State Capitol',
    date: 'Innovation Day 2025',
    title: 'Top Young Innovator',
    blurb: 'Recognized at the Texas House of Representatives in Austin for Innovation Day 2025.',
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

export function PressCards() {
  return (
    <div className="press-cards">
      <h3 className="press-cards-heading">In the press &amp; on stage</h3>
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

      <style jsx>{`
        .press-cards { margin-top: 32px; }
        .press-cards-heading { margin: 0 0 16px; font-size: 12px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
        .press-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
        .press-card { display: flex; flex-direction: column; gap: 6px; color: var(--primary); text-decoration: none; }
        .press-media { display: block; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 16px; background: #f7f4ef; border: 1px solid var(--line); }
        .press-media img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .3s; }
        a.press-card:hover .press-media img { transform: scale(1.03); }
        .press-media-type { display: flex; align-items: center; background: #111; border-color: #111; }
        .press-type { display: flex; flex-direction: column; gap: 10px; padding: 18px; }
        .press-type-tag { align-self: flex-start; padding: 5px 9px; background: #fff; color: #111; font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
        .press-type-title { color: #fff; font-size: clamp(14px, 1.25vw, 17px); font-weight: 700; line-height: 1.25; }
        .press-meta { margin-top: 8px; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
        .press-title { font-size: 16px; line-height: 1.35; }
        .press-blurb { font-size: 13.5px; line-height: 1.55; color: var(--muted); }
        .press-read { font-size: 13px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
        .press-card:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; border-radius: 16px; }
        @media (max-width: 900px) { .press-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 600px) { .press-grid { grid-template-columns: 1fr; } }
        @media (prefers-reduced-motion: reduce) { .press-media img { transition: none; } a.press-card:hover .press-media img { transform: none; } }
      `}</style>
    </div>
  );
}
