type SiteEmbedProps = {
  src: string;
  expandHref: string;
  title: string;
};

export function SiteEmbed({ src, expandHref, title }: SiteEmbedProps) {
  return (
    <div className="site-embed">
      <div className="site-embed-bar">
        <span className="site-embed-label">Live site · scroll to explore</span>
        <a href={expandHref} target="_blank" rel="noopener noreferrer">Expand ↗</a>
      </div>
      <iframe src={src} title={title} loading="lazy" />

      <style jsx>{`
        .site-embed { margin: 28px 0 8px; border: 1px solid var(--line, #e5e7eb); border-radius: 16px; overflow: hidden; background: #fff; }
        .site-embed-bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 60px 10px 14px; border-bottom: 1px solid var(--line, #e5e7eb); background: #fafafa; }
        .site-embed-label { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #6b7280; }
        .site-embed-bar a {
          padding: 7px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; text-decoration: none;
          border: 1px solid #111; background: #111; color: #fff; transition: transform .2s;
        }
        .site-embed-bar a:hover { transform: translateY(-1px); }
        .site-embed-bar a:focus-visible { outline: 2px solid #6b9dce; outline-offset: 2px; }
        iframe { display: block; width: 100%; height: min(70vh, 620px); border: 0; background: #fff; }
        @media (max-width: 600px) {
          .site-embed-label { display: none; }
          iframe { height: 60vh; }
        }
        @media (prefers-reduced-motion: reduce) { .site-embed-bar a { transition: none; } }
      `}</style>
    </div>
  );
}
