import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { cafe } from "../data/info.js";

/* ---------- Edit these for your cafe ---------- */
const TAGLINE = "Speciality coffee, crispy bites and slow afternoons, in the heart of Dubai.";
const LOCATION_LINE = "Dubai, United Arab Emirates";
const SCRIBBLE = "see you at the counter!";
const COPY_NOTE = "brewed with care";

const NAV_LINKS = [
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About Us" },
  { to: "/gallery", label: "Gallery" },
  { to: "/booking", label: "Book a Table" },
  { to: "/contact", label: "Contact" },
];

/* ---------- CSS (Garden House Cafe, footer as a paper note) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.gf {
  --gf-sage: #7e9477;
  --gf-sage-soft: #b9c9b0;
  --gf-deep: #4d5f47;
  --gf-ink: #2a2521;
  --gf-cream: #f6f1e4;
  --gf-paper: #fffcf4;
  --gf-kraft: #f3e7cf;
  --gf-gold: #e6cd8c;
  --gf-board: #26352e;
  --gf-chalk: #eef0e6;
  --gf-wood: #8b5e34;

  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 110px 0 0;
  background-color: var(--gf-cream);
  color: var(--gf-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* paper grain */
.gf::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.35;
  background-image:
    radial-gradient(rgba(77, 95, 71, 0.06) 1px, transparent 1px),
    radial-gradient(rgba(120, 90, 50, 0.05) 1px, transparent 1px);
  background-size: 3px 3px, 5px 5px;
  background-position: 0 0, 2px 3px;
  mix-blend-mode: multiply;
}

/* ---------- Background ---------- */
.gf .gf-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: -1; }
.gf .gf-ring {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.09);
  animation: gf-spin 70s linear infinite;
}
.gf .gf-ring-a { width: 420px; height: 400px; left: -200px; top: 40px; }
.gf .gf-ring-b {
  width: 300px; height: 300px; right: -130px; top: 30%;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); animation-direction: reverse;
}
.gf .gf-stain {
  position: absolute;
  top: 14%;
  left: 46%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 14px solid rgba(120, 90, 50, 0.05);
}
@keyframes gf-spin { to { transform: rotate(360deg); } }

.gf .gf-wrap {
  position: relative;
  z-index: 2;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}

.gf a { color: inherit; text-decoration: none; }
.gf ul { list-style: none; margin: 0; padding: 0; }

/* ---------- Reveal ---------- */
.gf:not(.is-in) .gf-rise,
.gf:not(.is-in) .gf-letter { opacity: 0; }

.gf.is-in .gf-rise {
  animation: gf-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) both;
  animation-delay: calc(var(--d, 0) * 150ms);
}
@keyframes gf-rise {
  from { opacity: 0; transform: translateY(20px) rotate(-0.6deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* ---------- Grid ---------- */
.gf .gf-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 1fr 0.9fr;
  gap: 56px;
  align-items: start;
}

/* ---------- Headings (handwritten) ---------- */
.gf .gf-h {
  margin: 0 0 22px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 36px;
  line-height: 1;
  color: var(--gf-sage);
  transform: rotate(-3deg);
  transform-origin: left center;
}

/* ---------- Brand ---------- */
.gf .gf-brand-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}
.gf .gf-mark {
  width: 56px;
  height: 56px;
  flex: none;
  overflow: visible;
  transform: rotate(-4deg);
  transition: transform 0.6s cubic-bezier(0.3, 1.4, 0.5, 1);
}
.gf .gf-brand-row:hover .gf-mark { transform: rotate(4deg) scale(1.06); }
.gf .gf-mark-arch { fill: var(--gf-sage); }
.gf .gf-mark-window {
  fill: none;
  stroke: var(--gf-paper);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.gf .gf-mark-cup { fill: var(--gf-paper); }
.gf .gf-mark-handle {
  fill: none;
  stroke: var(--gf-paper);
  stroke-width: 2.6;
  stroke-linecap: round;
}
.gf .gf-mark-steam {
  fill: none;
  stroke: var(--gf-deep);
  stroke-width: 2;
  stroke-linecap: round;
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: gf-steam 3.2s ease-in-out infinite;
}
@keyframes gf-steam {
  0%, 100% { transform: translateY(0); opacity: 0.35; }
  50% { transform: translateY(-4px); opacity: 1; }
}

.gf .gf-name {
  margin: 0;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 40px;
  line-height: 1;
  color: var(--gf-ink);
}
.gf .gf-tag {
  max-width: 300px;
  margin: 0 0 18px;
  font-size: 15px;
  line-height: 1.75;
  color: #5a4f46;
}
.gf .gf-scribble {
  display: inline-block;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 26px;
  line-height: 1.1;
  color: var(--gf-deep);
  transform: rotate(-3deg);
}
.gf .gf-scribble::before {
  content: "✦ ";
  font-size: 15px;
  color: var(--gf-sage);
}

/* ---------- Quick links: paper tabs ---------- */
.gf .gf-links { display: grid; gap: 12px; }
.gf .gf-link {
  --tilt: 0deg;
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: fit-content;
  padding: 10px 18px 10px 14px;
  background: var(--gf-paper);
  border: 1.5px solid var(--gf-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  box-shadow: 3px 4px 0 var(--gf-ink);
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 19px;
  line-height: 1;
  transform: rotate(var(--tilt));
  transition: transform 0.4s cubic-bezier(0.3, 1.5, 0.5, 1), box-shadow 0.3s ease, background 0.3s ease, color 0.3s ease;
}
.gf .gf-link:nth-child(odd) { --tilt: -1deg; }
.gf .gf-link:nth-child(even) { --tilt: 1.2deg; }
.gf .gf-no {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--gf-gold);
  font-family: "Montserrat", sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--gf-ink);
}
.gf .gf-link:focus-visible {
  outline: 2px solid var(--gf-sage);
  outline-offset: 4px;
}
.gf .gf-arrow {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  transform: translateX(-8px);
  transition: opacity 0.25s ease, transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1);
}
@media (hover: hover) {
  .gf .gf-link:hover {
    background: var(--gf-sage);
    color: var(--gf-paper);
    transform: rotate(0deg) translateX(6px);
    box-shadow: 5px 6px 0 var(--gf-ink);
  }
  .gf .gf-link:hover .gf-no { background: var(--gf-paper); }
  .gf .gf-link:hover .gf-arrow { opacity: 1; transform: translateX(0); }
}

/* ---------- Opening hours: small blackboard card ---------- */
.gf .gf-board {
  position: relative;
  padding: 26px 24px 22px;
  border: 6px solid var(--gf-wood);
  border-radius: 10px;
  background:
    radial-gradient(ellipse at 22% 18%, rgba(255, 255, 255, 0.08), transparent 55%),
    var(--gf-board);
  box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.25), 6px 8px 0 rgba(42, 37, 33, 0.35);
  transform: rotate(1.4deg);
  transition: transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);
}
.gf .gf-board::before {
  content: "";
  position: absolute;
  inset: 7px;
  border: 1.5px dashed rgba(238, 240, 230, 0.28);
  border-radius: 6px;
  pointer-events: none;
}
.gf .gf-board-title {
  margin: 0 0 14px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 32px;
  line-height: 1;
  color: var(--gf-chalk);
}
.gf .gf-board-title::after {
  content: "";
  display: block;
  width: 70px;
  height: 3px;
  margin-top: 8px;
  border-radius: 3px;
  background: var(--gf-gold);
  transform: rotate(-1.5deg);
}
.gf .gf-hours li {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 5px 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
  font-size: 19px;
  line-height: 1.3;
  color: var(--gf-chalk);
}
.gf .gf-dots {
  flex: 1;
  min-width: 14px;
  border-bottom: 2px dotted rgba(238, 240, 230, 0.35);
  transform: translateY(-5px);
}
.gf .gf-time { color: var(--gf-gold); text-align: right; }
@media (hover: hover) {
  .gf .gf-board:hover { transform: rotate(0deg) scale(1.02); }
}

/* ---------- Socials: hand-cut stickers ---------- */
.gf .gf-socials { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
.gf .gf-sticker {
  --c: var(--gf-sage);
  --t: -2deg;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 18px;
  border: 1.5px solid var(--gf-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--c);
  color: var(--gf-paper);
  font-family: "Montserrat", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  box-shadow: 3px 4px 0 var(--gf-ink);
  transform: rotate(var(--t));
  transition: transform 0.35s cubic-bezier(0.3, 1.7, 0.5, 1), box-shadow 0.25s ease;
}
.gf .gf-socials li:nth-child(3n + 2) .gf-sticker { --c: var(--gf-gold); color: var(--gf-ink); --t: 2deg; }
.gf .gf-socials li:nth-child(3n + 3) .gf-sticker { --c: var(--gf-deep); --t: -1deg; }
.gf .gf-sticker svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.3s ease;
}
.gf .gf-sticker:focus-visible {
  outline: 2px solid var(--gf-sage);
  outline-offset: 4px;
}
@media (hover: hover) {
  .gf .gf-sticker:hover { transform: rotate(0deg) translateY(-4px) scale(1.05); box-shadow: 5px 7px 0 var(--gf-ink); }
  .gf .gf-sticker:hover svg { transform: translate(2px, -2px); }
}

/* ---------- Bottom bar ---------- */
.gf .gf-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 80px;
  padding: 24px 0;
  border-top: 1.5px dashed rgba(42, 37, 33, 0.3);
}
.gf .gf-copy {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(42, 37, 33, 0.7);
}
.gf .gf-copy em {
  margin-left: 8px;
  font-family: "Dancing Script", cursive;
  font-style: normal;
  font-weight: 700;
  font-size: 22px;
  color: var(--gf-deep);
}

.gf .gf-top {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--gf-ink);
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 26px;
  cursor: pointer;
}
.gf .gf-top-circle {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border: 1.5px solid var(--gf-ink);
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: var(--gf-paper);
  box-shadow: 3px 4px 0 var(--gf-ink);
  transition: transform 0.4s cubic-bezier(0.3, 1.7, 0.5, 1), background 0.3s ease;
}
.gf .gf-top-circle svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.gf .gf-top:focus-visible {
  outline: 2px solid var(--gf-sage);
  outline-offset: 4px;
  border-radius: 6px;
}
@media (hover: hover) {
  .gf .gf-top:hover .gf-top-circle {
    background: var(--gf-gold);
    transform: translateY(-5px) rotate(-6deg);
  }
}

/* ---------- Giant hand-lettered wordmark ---------- */
.gf .gf-word-clip {
  overflow: hidden;
  padding-top: 0.04em;
  font-size: min(calc(165vw / var(--len, 10)), 13rem);
  line-height: 0.9;
}
.gf .gf-word {
  display: flex;
  justify-content: center;
  margin: 0 0 -0.12em;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  white-space: pre;
  user-select: none;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(77, 95, 71, 0.35);
}
.gf .gf-letter {
  display: inline-block;
  transition: transform 0.4s cubic-bezier(0.3, 1.8, 0.5, 1), color 0.3s ease, -webkit-text-stroke-color 0.3s ease;
}
.gf.is-in .gf-letter {
  animation: gf-letter 1s cubic-bezier(0.2, 0.85, 0.3, 1) backwards;
  animation-delay: calc(var(--i) * 55ms + 250ms);
}
@keyframes gf-letter {
  from { opacity: 0; transform: translateY(85%) rotate(6deg); }
  to { opacity: 1; transform: translateY(0) rotate(0); }
}
@media (hover: hover) {
  .gf .gf-letter:hover {
    color: var(--gf-sage);
    -webkit-text-stroke-color: var(--gf-sage);
    transform: translateY(-0.06em) rotate(-4deg);
  }
}

/* ---------- Tablet / mobile ---------- */
@media (max-width: 960px) {
  .gf { padding-top: 84px; }
  .gf .gf-grid { grid-template-columns: 1fr 1fr; gap: 48px 36px; }
  .gf .gf-col-brand { grid-column: 1 / -1; }
  .gf .gf-tag { max-width: 420px; }
  .gf .gf-bar { margin-top: 60px; }
}

@media (max-width: 560px) {
  .gf .gf-wrap { padding: 0 18px; }
  .gf .gf-grid { grid-template-columns: 1fr; gap: 44px; }
  .gf .gf-h { font-size: 30px; }
  .gf .gf-name { font-size: 34px; }
  .gf .gf-bar { flex-direction: column-reverse; align-items: flex-start; margin-top: 50px; }
  .gf .gf-board { transform: rotate(0.6deg); }
  .gf .gf-link { font-size: 17px; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .gf, .gf *, .gf *::before, .gf *::after {
    animation: none !important;
    transition: none !important;
  }
  .gf .gf-rise,
  .gf .gf-letter { opacity: 1 !important; }
}
`;

const ArrowIcon = () => (
  <svg className="gf-arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export default function Footer() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  // Start the reveal when the footer scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const backToTop = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  };

  const letters = cafe.name.split("");

  return (
    <footer ref={ref} className={`gf${seen ? " is-in" : ""}`}>
      <style>{css}</style>

      <div className="gf-bg" aria-hidden="true">
        <span className="gf-ring gf-ring-a" />
        <span className="gf-ring gf-ring-b" />
        <span className="gf-stain" />
      </div>

      <div className="gf-wrap">
        <div className="gf-grid">
          {/* ----- Brand ----- */}
          <div className="gf-col-brand gf-rise" style={{ "--d": 0 }}>
            <div className="gf-brand-row">
              <svg className="gf-mark" viewBox="0 0 60 60" aria-hidden="true">
                <path className="gf-mark-arch" d="M8 56 V28 C8 13 18 4 30 4 C42 4 52 13 52 28 V56 Z" />
                <path className="gf-mark-window" d="M16 16 H29 V36 H16 Z M29 26 H40" />
                <path className="gf-mark-cup" d="M22 38 H40 V46 C40 50 37 52 33 52 H29 C25 52 22 50 22 46 Z" />
                <path className="gf-mark-handle" d="M40 40 C45 39 46 45 40 46" />
                <path className="gf-mark-steam" d="M29 34 C27 30 31 28 29 24" />
              </svg>
              <h4 className="gf-name">{cafe.name}</h4>
            </div>
            <p className="gf-tag">{TAGLINE}</p>
            <span className="gf-scribble">{SCRIBBLE}</span>
          </div>

          {/* ----- Quick links ----- */}
          <div className="gf-rise" style={{ "--d": 1 }}>
            <h4 className="gf-h">Quick Links</h4>
            <ul className="gf-links">
              {NAV_LINKS.map((l, i) => (
                <li key={l.to}>
                  <Link className="gf-link" to={l.to}>
                    <span className="gf-no">{String(i + 1).padStart(2, "0")}</span>
                    <span>{l.label}</span>
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ----- Opening hours ----- */}
          <div className="gf-rise" style={{ "--d": 2 }}>
            <div className="gf-board">
              <h4 className="gf-board-title">Opening Hours</h4>
              <ul className="gf-hours">
                {cafe.timings.map((t) => (
                  <li key={t.days}>
                    <span>{t.days}</span>
                    <span className="gf-dots" aria-hidden="true" />
                    <span className="gf-time">{t.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ----- Follow us ----- */}
          <div className="gf-rise" style={{ "--d": 3 }}>
            <h4 className="gf-h">Follow Us</h4>
            <ul className="gf-socials">
              {cafe.socials.map((s) => (
                <li key={s.label}>
                  <a className="gf-sticker" href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ----- Bottom bar ----- */}
        <div className="gf-bar gf-rise" style={{ "--d": 4 }}>
          <p className="gf-copy">
            © {new Date().getFullYear()} {cafe.name}. All rights reserved. {LOCATION_LINE}.
            <em>{COPY_NOTE}</em>
          </p>

          <button type="button" className="gf-top" onClick={backToTop}>
            back to top
            <span className="gf-top-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 20V5M6 11l6-6 6 6" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* ----- Giant hand-lettered wordmark ----- */}
      <div className="gf-word-clip" style={{ "--len": Math.max(letters.length, 4) }} aria-hidden="true">
        <div className="gf-word">
          {letters.map((ch, i) => (
            <span className="gf-letter" key={i} style={{ "--i": i }}>
              {ch}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}