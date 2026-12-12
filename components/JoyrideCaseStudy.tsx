'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const assets = '/images/design/joyride';

export function JoyrideCaseStudy({ onClose }: { onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const card = useRef<HTMLElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const elements = card.current?.querySelectorAll<HTMLElement>('button, a[href], video[controls], [tabindex="0"]');
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', handleKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  useEffect(() => { if (mounted) close.current?.focus(); }, [mounted]);
  if (!mounted) return null;

  return createPortal(
    <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="joyride-title">
      <button className="modal-backdrop" type="button" aria-label="Close Joyride" onClick={onClose} />
      <article className="modal-card joyride-case" ref={card}>
        <button className="modal-close" type="button" ref={close} onClick={onClose} aria-label="Close Joyride">×</button>
        <div className="modal-content">
          <p className="modal-kicker">Physical Computing · Game Design</p>
          <h2 id="joyride-title">Joyride</h2>
          <p className="joyride-subtitle">Racecar Simulator Driving Game</p>
          <div className="modal-tags"><span>Physical Computing</span><span>Arduino</span><span>Electronics</span><span>Soldering</span><span>Laser Cutting</span><span>Game Design</span></div>
          <p className="modal-description">Joyride is a tabletop arcade racing simulator I designed and built end to end: a laser-cut cabinet with a real steering wheel and a joystick throttle, wired to an Arduino and connected to a driving game with three worlds, Grand Prix, River Run and Deep Space. Turning the wheel steers, and pushing the joystick forward or back drives.</p>
          <dl className="joyride-summary">
            <div><dt>Problem</dt><dd>Racing games played on a keyboard don’t feel like driving.</dd></div>
            <div><dt>My role</dt><dd>Solo builder: concept, cabinet design and laser cutting, electronics and soldering, Arduino integration and calibration.</dd></div>
            <div><dt>Outcome</dt><dd>A working, playable cabinet with three game worlds, demoed in class.</dd></div>
          </dl>
          <figure className="joyride-video">
            <video autoPlay muted loop playsInline controls preload="metadata" poster={`${assets}/demo-poster.jpg`} aria-label="Joyride being played with the steering wheel and joystick">
              <source src={`${assets}/demo.mp4`} type="video/mp4" />
              Your browser does not support video playback. <a href={`${assets}/demo.mp4`}>Download the clip</a>.
            </video>
            <figcaption>Playing the Grand Prix world with the wheel and joystick.</figcaption>
          </figure>

          <section>
            <p className="joyride-eyebrow">01 / CONCEPT</p>
            <h3>Start with how driving should feel</h3>
            <p>Early sketches mapped out the controls before anything was built: a steering wheel with a potentiometer mounted underneath to read rotation, a joystick beside it for gas and reverse, and a screen held at eye level above the dashboard. The goal was a cabinet that feels like sitting behind a real wheel rather than pressing keys.</p>
            <figure><img src={`${assets}/sketches.jpg`} alt="Hand-drawn sketches of the steering wheel, joystick and cabinet layout" loading="lazy" /><figcaption>Initial sketches of the control layout and cabinet.</figcaption></figure>
          </section>

          <section>
            <p className="joyride-eyebrow">02 / DIGITAL FABRICATION</p>
            <h3>From vector files to a painted cabinet</h3>
            <p>The cabinet was designed as seven laser-cut plywood sheets: the base, deck and lip, rear panel, wheel panel, both side panels and a tablet stand. Tab-and-slot joints hold the pieces together, side vents let the electronics breathe, and the wheel panel has cutouts for the potentiometer shaft and joystick. Once assembled, the body was painted red and finished with Joyride decals.</p>
            <figure><img src={`${assets}/lasercut.jpg`} alt="Laser-cut SVG files for the seven cabinet sheets" loading="lazy" className="joyride-narrow" /><figcaption>Laser-cut files for the seven cabinet sheets.</figcaption></figure>
            <figure><img src={`${assets}/construction.jpg`} alt="Assembled red cabinet next to a stack of laser-cut plywood pieces" loading="lazy" /><figcaption>Cut pieces and the assembled, painted cabinet.</figcaption></figure>
          </section>

          <section>
            <p className="joyride-eyebrow">03 / ELECTRONICS &amp; SOLDERING</p>
            <h3>Wiring the wheel and joystick to an Arduino</h3>
            <p>An Arduino UNO R4 WiFi reads both controls as analog inputs: the joystick’s Y axis on A1 and the steering potentiometer’s wiper on A2, with 5V and ground shared through power rails. I soldered leads onto the potentiometer and joystick, then moved the circuit from a breadboard onto a solderable proto board so the connections would hold up inside the cabinet while people played.</p>
            <figure><img src={`${assets}/schematic.jpg`} alt="Wiring schematic connecting the joystick and potentiometer to an Arduino UNO R4 WiFi" loading="lazy" /><figcaption>Wiring schematic: joystick to A1, potentiometer to A2, shared 5V and ground.</figcaption></figure>
            <figure><img src={`${assets}/soldering.jpg`} alt="Soldering the potentiometer and joystick leads at a workbench" loading="lazy" /><figcaption>Soldering the potentiometer and joystick.</figcaption></figure>
            <figure><img src={`${assets}/perfboard.jpg`} alt="Soldered proto board with wires running into the cabinet" loading="lazy" /><figcaption>The circuit moved onto a soldered proto board inside the cabinet.</figcaption></figure>
          </section>

          <section>
            <p className="joyride-eyebrow">04 / SOFTWARE &amp; CALIBRATION</p>
            <h3>Making the wheel feel accurate</h3>
            <p>Every potentiometer reads a little differently, so I added a five-step control setup that runs before the game: players turn the wheel fully left, center it and turn it fully right, and the game maps their real range of motion. I also fixed a bug where the joystick and potentiometer interfered with each other. Both were sending numbers over serial, so I switched the joystick to send letters, which kept the two inputs separate.</p>
            <figure><img src={`${assets}/calibration.jpg`} alt="Joyride control setup screen asking the player to turn the wheel fully left" loading="lazy" /><figcaption>The calibration flow that runs before each session.</figcaption></figure>
          </section>

          <section>
            <p className="joyride-eyebrow">05 / THE FINAL BUILD</p>
            <h3>Pick a world and drive</h3>
            <p>Players choose between three worlds with the wheel: Grand Prix with a race car, River Run with a speedboat and Deep Space with a starfighter. Then they hold the joystick forward to start. The finished cabinet was demoed and played in class.</p>
            <div className="joyride-pair">
              <figure><img src={`${assets}/hero.jpg`} alt="Finished Joyride cabinet showing the world-select screen" loading="lazy" /><figcaption>World select on the finished cabinet.</figcaption></figure>
              <figure><img src={`${assets}/in-use.jpg`} alt="A player using the Joyride wheel and joystick" loading="lazy" /><figcaption>Playtesting the finished build.</figcaption></figure>
            </div>
          </section>
        </div>
        <style jsx>{`
          .joyride-subtitle { margin: -4px 0 16px; font-size: 17px; color: var(--muted); }
          .joyride-links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
          .joyride-btn { display: inline-flex; align-items: center; padding: 11px 20px; border-radius: 999px; background: #d93a36; color: #fff; font-size: 14px; font-weight: 600; text-decoration: none; transition: transform .2s, box-shadow .2s; }
          .joyride-btn.secondary { background: var(--line); color: var(--primary); }
          .joyride-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,.15); }
          .joyride-summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 22px 0 0; }
          .joyride-summary div { padding: 14px 16px; border-radius: 14px; background: var(--line); }
          .joyride-summary dt { font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
          .joyride-summary dd { margin: 6px 0 0; font-size: 14px; line-height: 1.6; }
          @media (max-width: 650px) { .joyride-summary { grid-template-columns: 1fr; } }
          .joyride-case section { margin-top: 40px; }
          .joyride-case h3 { margin: 8px 0 14px; font-size: 23px; line-height: 1.3; }
          .joyride-case section p { font-size: 15px; line-height: 1.8; }
          .joyride-eyebrow { font-size: 11px !important; letter-spacing: .1em; color: var(--muted); }
          .joyride-case figure { margin: 24px 0 0; }
          .joyride-case figure img { display: block; width: 100%; max-height: 640px; object-fit: contain; border-radius: 16px; background: rgba(128,128,128,.06); }
          .joyride-case figure img.joyride-narrow { max-width: 520px; margin: 0 auto; }
          .joyride-case figcaption { margin-top: 10px; font-size: 12px; line-height: 1.6; color: var(--muted); }
          .joyride-video { max-width: 380px; margin: 28px auto 0 !important; }
          .joyride-video video { display: block; width: 100%; border-radius: 18px; background: #111; }
          .joyride-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
          .joyride-pair figure img { max-height: 520px; }
          @media (max-width: 650px) { .joyride-pair { grid-template-columns: 1fr; } }
          @media (prefers-reduced-motion: reduce) { .joyride-btn { transition: none; } }
        `}</style>
      </article>
    </div>, document.body
  );
}
