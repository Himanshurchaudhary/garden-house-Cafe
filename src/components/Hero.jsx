import { Link } from "react-router-dom";
import { cafe } from "../data/info.js";

/* ---------- Yahan apne hisaab se badlo ---------- */
// public folder me jo cafe/brick image hai uska exact naam yahan likho
// (public/hero-bg.webp  ->  "/hero-bg.webp")
const HERO_BG = "/hero-bg.webp";

// Heading ki lines (har item nayi line me aayega)
const TITLE_LINES = ["Spicy Fried", "Chicken"];

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Hero() {
  return (
    <>
      <style>{css}</style>

      <section className="gh-hero" style={{ "--gh-hero-bg": `url(${HERO_BG})` }}>
        <div className="gh-hero-bg-layer" aria-hidden="true" />

        {/* hand-drawn rings + doodles */}
        <span className="gh-ring gh-ring-a" aria-hidden="true" />
        <span className="gh-ring gh-ring-b" aria-hidden="true" />
        <svg className="gh-doodle gh-steam" viewBox="0 0 40 60" aria-hidden="true">
          <path d="M10 56 C 4 44, 18 36, 10 24 S 4 10, 14 4" />
          <path d="M24 58 C 18 46, 32 38, 24 26 S 18 12, 28 6" />
        </svg>
        <svg className="gh-doodle gh-leaf" viewBox="0 0 60 40" aria-hidden="true">
          <path d="M4 34 C 16 6, 40 4, 56 10 C 46 30, 24 38, 4 34 Z" />
          <path d="M6 33 C 22 22, 36 16, 50 12" />
        </svg>

        <div className="gh-hero-inner">
          <p className="gh-hero-kicker">
            Welcome to <span>{cafe.name}</span>
          </p>

          <h1 className="gh-hero-title">
            {TITLE_LINES.map((line, i) => (
              <span key={line} className="gh-hero-line">
                {line}
                {i < TITLE_LINES.length - 1 && <br />}
              </span>
            ))}
          </h1>

          <p className="gh-hero-tag">Speciality coffee &amp; crispy bites</p>

          <Link to="/menu" className="gh-hero-btn">
            Order Now
            <span className="gh-hero-btn-arrow">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

/* ---------- Hero CSS (Garden House Cafe theme) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600&display=swap");

.gh-hero {
  --gh-sage: #7e9477;
  --gh-sage-soft: #b9c9b0;
  --gh-deep: #4d5f47;
  --gh-ink: #2a2521;
  --gh-cream: #f6f1e4;
  --gh-paper: #fffcf4;
  --gh-header-h: 142px;

  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-height: max(560px, calc(100vh - var(--gh-header-h)));
  min-height: max(560px, calc(100svh - var(--gh-header-h)));
  font-family: "Montserrat", sans-serif;
  color: var(--gh-paper);
  background-color: var(--gh-deep);
  background-image: var(--gh-hero-bg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

/* soft sage-to-espresso overlay so text stays readable and feels warm */
.gh-hero-bg-layer {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 30%, rgba(246, 241, 228, 0.12), transparent 55%),
    linear-gradient(100deg, rgba(42, 37, 33, 0.82) 0%, rgba(77, 95, 71, 0.62) 55%, rgba(42, 37, 33, 0.35) 100%);
  pointer-events: none;
}

/* paper grain */
.gh-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.18;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 3px 3px;
}

/* hand-drawn rings */
.gh-hero .gh-ring {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(185, 201, 176, 0.18);
  pointer-events: none;
}
.gh-hero .gh-ring-a { width: 360px; height: 330px; left: -120px; top: -60px; transform: rotate(-12deg); }
.gh-hero .gh-ring-b {
  width: 260px; height: 260px; right: -80px; bottom: -60px;
  border-width: 9px; border-color: rgba(230, 205, 140, 0.12); transform: rotate(18deg);
}

/* doodles */
.gh-hero .gh-doodle {
  position: absolute;
  fill: none;
  stroke: var(--gh-sage-soft);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.5;
  pointer-events: none;
  z-index: 1;
}
.gh-hero .gh-steam { width: 28px; height: 42px; right: 8%; top: 22%; animation: gh-h-wisp 5s ease-in-out infinite; }
.gh-hero .gh-leaf { width: 46px; height: 32px; right: 14%; bottom: 16%; transform: rotate(-18deg); animation: gh-h-sway 7s ease-in-out infinite; }

@keyframes gh-h-wisp {
  0%, 100% { transform: translateY(0) rotate(-2deg); opacity: 0.3; }
  50% { transform: translateY(-10px) rotate(3deg); opacity: 0.65; }
}
@keyframes gh-h-sway {
  0%, 100% { transform: rotate(-18deg); }
  50% { transform: rotate(-8deg) translateY(-4px); }
}

.gh-hero-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  box-sizing: border-box;
  padding: 60px clamp(20px, 6.1vw, 160px);
}

/* kicker: handwritten script */
.gh-hero-kicker {
  margin: 0 0 10px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: clamp(1.9rem, 3.6vw, 2.8rem);
  line-height: 1;
  color: var(--gh-sage-soft);
  transform: rotate(-3deg);
  transform-origin: left center;
  animation: gh-h-rise 0.9s cubic-bezier(0.22, 0.7, 0.3, 1) both;
}
.gh-hero-kicker span {
  color: var(--gh-paper);
}

/* title: serif, large, italic second line */
.gh-hero-title {
  margin: 0 0 22px;
  font-family: "Cormorant Garamond", serif;
  font-size: clamp(3.2rem, 8.1vw, 8.6rem);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -1px;
  color: var(--gh-paper);
  overflow-wrap: break-word;
  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
  animation: gh-h-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) 0.1s both;
}
.gh-hero-line {
  display: inline-block;
}
.gh-hero-line:last-child {
  font-style: italic;
  font-weight: 500;
  color: var(--gh-sage-soft);
}

/* tagline with the logo's thin rule */
.gh-hero-tag {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 40px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--gh-sage-soft);
  animation: gh-h-rise 0.9s cubic-bezier(0.22, 0.7, 0.3, 1) 0.2s both;
}
.gh-hero-tag::before {
  content: "";
  display: block;
  width: 48px;
  height: 1px;
  background: var(--gh-sage-soft);
  opacity: 0.7;
}

/* button: pill, hand-cut feel */
.gh-hero-btn {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  height: 56px;
  padding: 0 14px 0 28px;
  max-width: 100%;
  box-sizing: border-box;
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--gh-sage);
  color: var(--gh-paper);
  font-family: "Montserrat", sans-serif;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-decoration: none;
  text-transform: uppercase;
  white-space: nowrap;
  box-shadow: 0 10px 22px -10px rgba(0, 0, 0, 0.5);
  transition: background 0.35s ease, transform 0.35s cubic-bezier(0.3, 1, 0.4, 1);
  animation: gh-h-rise 0.9s cubic-bezier(0.22, 0.7, 0.3, 1) 0.3s both;
}
.gh-hero-btn:hover {
  background: var(--gh-paper);
  color: var(--gh-deep);
  transform: translateY(-3px) rotate(-1deg);
}
.gh-hero-btn:focus-visible {
  outline: 2px solid var(--gh-paper);
  outline-offset: 4px;
}
.gh-hero-btn-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--gh-paper);
  color: var(--gh-deep);
  transition: transform 0.35s ease;
}
.gh-hero-btn:hover .gh-hero-btn-arrow {
  transform: translateX(3px);
}

@keyframes gh-h-rise {
  from { opacity: 0; transform: translateY(22px) rotate(-0.6deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* ===== Tablet ===== */
@media (max-width: 1024px) {
  .gh-hero-title { font-size: clamp(3.4rem, 9vw, 7.5rem); margin-bottom: 18px; }
}

/* ===== Mobile (<= 640px) ===== */
@media (max-width: 640px) {
  .gh-hero {
    --gh-header-h: 116px;
    min-height: max(460px, calc(100vh - var(--gh-header-h)));
    min-height: max(460px, calc(100svh - var(--gh-header-h)));
    background-position: 62% center;
  }
  .gh-hero-bg-layer {
    background: linear-gradient(180deg, rgba(42, 37, 33, 0.7) 0%, rgba(77, 95, 71, 0.75) 100%);
  }
  .gh-hero-inner { padding: 36px 20px; }
  .gh-hero-kicker { font-size: 1.9rem; margin-bottom: 6px; }
  .gh-hero-title {
    font-size: clamp(2.6rem, 13vw, 4.4rem);
    line-height: 1.02;
    letter-spacing: -0.5px;
    margin-bottom: 14px;
  }
  .gh-hero-tag { font-size: 11px; letter-spacing: 2px; margin-bottom: 26px; }
  .gh-hero-tag::before { width: 28px; }
  .gh-hero-btn { height: 50px; padding: 0 10px 0 20px; gap: 12px; font-size: 13px; letter-spacing: 1px; }
  .gh-hero-btn-arrow { width: 30px; height: 30px; }
  .gh-hero .gh-doodle { display: none; }
}

/* ===== Chhote phones (<= 360px) ===== */
@media (max-width: 360px) {
  .gh-hero-inner { padding: 28px 16px; }
  .gh-hero-kicker { font-size: 1.6rem; }
  .gh-hero-title { font-size: clamp(2.2rem, 12vw, 3rem); margin-bottom: 10px; }
  .gh-hero-tag { margin-bottom: 20px; }
  .gh-hero-btn { height: 46px; padding: 0 8px 0 16px; font-size: 12px; gap: 10px; }
  .gh-hero-btn-arrow { width: 28px; height: 28px; }
}

/* ===== Landscape phones (chhoti height) ===== */
@media (max-height: 500px) and (orientation: landscape) {
  .gh-hero { min-height: 100svh; }
  .gh-hero-inner { padding: 24px clamp(20px, 5vw, 60px); }
  .gh-hero-title { font-size: clamp(2.2rem, 7vw, 4rem); margin-bottom: 10px; }
  .gh-hero-kicker { margin-bottom: 4px; }
  .gh-hero-tag { margin-bottom: 16px; }
}

/* ===== Motion kam karne wale users ke liye ===== */
@media (prefers-reduced-motion: reduce) {
  .gh-hero *,
  .gh-hero *::before,
  .gh-hero *::after {
    animation: none !important;
    transition: none !important;
  }
  .gh-hero-btn:hover { transform: none; }
}
`;