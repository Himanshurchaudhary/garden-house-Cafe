import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* ---------- Edit these for your cafe ---------- */
const ABOUT_IMAGE = "/about.webp";
const KICKER = "a little story, slowly told";
const CAPTION = "our counter, early mornings";
const STAMP = "brewed with love";

const PARAGRAPHS = [
  "Garden House did not start as a big cafe. It started as a small corner with a few plants by the window, a borrowed grinder, and a lot of questions about how good coffee should taste.",
  "Over time those questions became habits. We still taste every batch before it is served, and we still cook the food the way we would want to be fed ourselves.",
];

const POINTS = [
  { label: "Speciality coffee", text: "Small batches, brewed fresh so every cup tastes the way it should." },
  { label: "Honest kitchen", text: "Burgers, pizza and grilled chicken made simply, the way we make them at home." },
  { label: "Garden seating", text: "Sit by the window and stay as long as you like. Laptops, books and long talks are welcome." },
];

/* Torn paper edge, cut with a jagged polygon */
const TORN =
  "polygon(0% 3%, 6% 0%, 14% 2%, 25% 0%, 38% 3%, 50% 0%, 63% 2%, 76% 0%, 88% 3%, 100% 1%, 99% 14%, 100% 28%, 98% 42%, 100% 57%, 99% 72%, 100% 88%, 98% 100%, 86% 97%, 74% 100%, 60% 97%, 47% 100%, 33% 98%, 20% 100%, 8% 97%, 0% 100%, 2% 86%, 0% 70%, 2% 55%, 0% 40%, 2% 24%, 0% 10%)";

/* ---------- CSS (Garden House Cafe, torn-paper story style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.ost {
  --ost-sage: #7e9477;
  --ost-sage-soft: #b9c9b0;
  --ost-deep: #4d5f47;
  --ost-ink: #2a2521;
  --ost-cream: #f6f1e4;
  --ost-paper: #fffcf4;
  --ost-steam: #c9a27e;
  --ost-note: #f2e4b4;
  --ost-tape: rgba(230, 205, 140, 0.85);

  position: relative;
  overflow: hidden;
  padding: 120px 0 128px;
  background-color: var(--ost-cream);
  color: var(--ost-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.ost::before {
  content: "";
  position: absolute;
  inset: 0;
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
.ost .ost-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.ost .ost-ring {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.09);
  animation: ost-spin 70s linear infinite;
}
.ost .ost-ring-a { width: 380px; height: 360px; right: -150px; top: 40px; }
.ost .ost-ring-b {
  width: 260px; height: 270px; left: -90px; bottom: 60px;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); animation-direction: reverse;
}
.ost .ost-stain {
  position: absolute;
  top: 10%;
  left: 4%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 14px solid rgba(120, 90, 50, 0.05);
}
@keyframes ost-spin { to { transform: rotate(360deg); } }

.ost .ost-doodle {
  position: absolute;
  fill: none;
  stroke: var(--ost-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.55;
  pointer-events: none;
  z-index: 1;
}
.ost .ost-leaf { width: 48px; height: 34px; right: 5%; bottom: 12%; transform: rotate(-20deg); animation: ost-sway 7s ease-in-out infinite; }
.ost .ost-spark { width: 16px; height: 16px; left: 8%; top: 16%; stroke-width: 1.4; animation: ost-twinkle 3.2s ease-in-out infinite; }
.ost .ost-spark-2 { left: 46%; top: 8%; width: 12px; height: 12px; animation-delay: 1.4s; }
@keyframes ost-sway {
  0%, 100% { transform: rotate(-20deg); }
  50% { transform: rotate(-10deg) translateY(-4px); }
}
@keyframes ost-twinkle {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.3); opacity: 0.9; }
}

.ost .ost-wrap {
  position: relative;
  z-index: 2;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 88px;
  align-items: center;
}

/* ---------- Reveal ---------- */
.ost:not(.is-in) .ost-rise,
.ost:not(.is-in) .ost-note,
.ost:not(.is-in) .ost-sticker,
.ost:not(.is-in) .ost-torn { opacity: 0; }

.ost.is-in .ost-rise {
  animation: ost-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) both;
  animation-delay: calc(var(--d, 0) * 160ms);
}
@keyframes ost-rise {
  from { opacity: 0; transform: translateY(20px) rotate(-0.8deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* photo wipes in from the right, like a sheet being slid across */
.ost.is-in .ost-torn {
  animation: ost-wipe 1.3s cubic-bezier(0.22, 0.9, 0.3, 1) 0.2s both;
}
@keyframes ost-wipe {
  from { opacity: 0; clip-path: inset(0 0 0 100%); }
  to { opacity: 1; clip-path: inset(0 0 0 0); }
}

/* the note drops in and bounces */
.ost.is-in .ost-note {
  animation: ost-drop 1s cubic-bezier(0.3, 1.5, 0.5, 1) 1s both;
}
@keyframes ost-drop {
  from { opacity: 0; transform: translateY(-30px) rotate(-8deg); }
  to { opacity: 1; transform: translateY(0) rotate(-2deg); }
}

/* the sticker pops onto the corner */
.ost.is-in .ost-sticker {
  animation: ost-pop 0.8s cubic-bezier(0.3, 1.8, 0.5, 1) 1.3s both;
}
@keyframes ost-pop {
  from { opacity: 0; transform: rotate(-40deg) scale(0.3); }
  to { opacity: 1; transform: rotate(-10deg) scale(1); }
}

/* ---------- Visual: torn photo on a paper stack ---------- */
.ost .ost-visual {
  position: relative;
  order: 2;
  width: 100%;
  max-width: 440px;
  margin: 0 auto;
  padding: 28px 0 40px;
}

/* two sage sheets sitting under the photo, slightly off angle */
.ost .ost-sheet {
  position: absolute;
  inset: 28px 0 40px;
  background: var(--ost-sage);
  border-radius: 4px;
  clip-path: ${TORN};
  opacity: 0.9;
}
.ost .ost-sheet-a { transform: rotate(-5deg) translate(-10px, 8px); }
.ost .ost-sheet-b {
  background: var(--ost-sage-soft);
  transform: rotate(3deg) translate(12px, -6px);
  opacity: 0.8;
}

/* the photo itself: torn edges, tilts toward the cursor */
.ost .ost-torn {
  --tilt: -2deg;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  z-index: 2;
  padding: 14px;
  background: var(--ost-paper);
  clip-path: ${TORN};
  transform: rotate(var(--tilt)) perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.5s cubic-bezier(0.3, 1, 0.4, 1), filter 0.5s ease;
  filter: drop-shadow(0 18px 18px rgba(42, 37, 33, 0.28));
  will-change: transform;
}

/* washi-tape pin across the top */
.ost .ost-pin {
  position: absolute;
  z-index: 3;
  top: -4px;
  left: 50%;
  width: 110px;
  height: 26px;
  transform: translateX(-50%) rotate(-3deg);
  background: var(--ost-tape);
  box-shadow: 0 1px 2px rgba(42, 37, 33, 0.15);
  clip-path: polygon(3% 0, 97% 6%, 100% 94%, 2% 100%);
}

.ost .ost-photo {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: linear-gradient(160deg, #ebefe2, #d6e0cc);
}
.ost .ost-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 50% 40%, transparent 55%, rgba(42, 37, 33, 0.2) 100%),
    linear-gradient(to bottom, transparent 75%, rgba(42, 37, 33, 0.12));
}
.ost .ost-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.2s cubic-bezier(0.3, 1, 0.4, 1);
}
.ost .ost-torn:hover .ost-photo img { transform: scale(1.07) rotate(-0.6deg); }
.ost .ost-photo-empty {
  display: block;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 45%, #f1f4ec 0, #d6e0cc 100%);
}

/* sticky note caption, pinned under the photo */
.ost .ost-note {
  position: absolute;
  z-index: 4;
  left: -18px;
  bottom: 0;
  max-width: 78%;
  padding: 14px 20px 16px;
  background: var(--ost-note);
  color: var(--ost-deep);
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 26px;
  line-height: 1.1;
  text-align: center;
  transform: rotate(-2deg);
  box-shadow: 4px 6px 12px -6px rgba(42, 37, 33, 0.45);
}
.ost .ost-note::before {
  content: "";
  position: absolute;
  left: 50%;
  top: -7px;
  width: 14px;
  height: 14px;
  margin-left: -7px;
  border-radius: 50%;
  background: var(--ost-deep);
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.3);
}

/* round sticker that spins a little on hover */
.ost .ost-sticker {
  position: absolute;
  z-index: 5;
  right: -14px;
  top: 40%;
  display: grid;
  place-items: center;
  width: 108px;
  height: 108px;
  padding: 12px;
  box-sizing: border-box;
  border: 2px dashed var(--ost-paper);
  border-radius: 50%;
  background: var(--ost-deep);
  color: var(--ost-paper);
  box-shadow: 0 10px 18px -8px rgba(42, 37, 33, 0.55);
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 17px;
  line-height: 1.05;
  text-align: center;
  transform: rotate(-10deg);
}
.ost .ost-sticker:hover { animation: ost-sticker-spin 1.2s ease-in-out; }
@keyframes ost-sticker-spin {
  from { transform: rotate(-10deg); }
  to { transform: rotate(350deg); }
}

/* ---------- Content ---------- */
.ost .ost-content { order: 1; }

.ost .ost-kicker {
  display: inline-block;
  margin: 0 0 4px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  color: var(--ost-sage);
  transform: rotate(-3deg);
}

.ost .ost-title {
  position: relative;
  display: inline-block;
  margin: 0 0 24px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(2.6rem, 5vw, 4.1rem);
  line-height: 1.02;
  letter-spacing: -0.5px;
  color: var(--ost-ink);
}
.ost .ost-title em {
  font-style: italic;
  font-weight: 500;
  color: var(--ost-deep);
}
.ost .ost-underline {
  position: absolute;
  left: -2%;
  bottom: -14px;
  width: 104%;
  height: 12px;
  overflow: visible;
}
.ost .ost-underline path {
  fill: none;
  stroke: var(--ost-sage);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#ost-ink-wobble);
}
.ost.is-in .ost-underline path {
  animation: ost-draw 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.7s forwards;
}
@keyframes ost-draw { to { stroke-dashoffset: 0; } }

.ost .ost-text {
  max-width: 540px;
  margin: 0 0 16px;
  font-size: 16px;
  line-height: 1.85;
  color: #4a4039;
}

/* cup illustration */
.ost .ost-cup {
  display: block;
  width: 150px;
  height: auto;
  margin: 22px 0 14px;
  overflow: visible;
}
.ost .ost-cup-line {
  fill: none;
  stroke: var(--ost-ink);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  filter: url(#ost-ink-wobble);
}
.ost.is-in .ost-cup-line {
  animation: ost-draw 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--d, 0) * 260ms + 300ms);
}
.ost .ost-coffee {
  transform-box: fill-box;
  transform-origin: center;
  transform: scale(0);
  fill: var(--ost-deep);
}
.ost.is-in .ost-coffee {
  animation: ost-fill 1s cubic-bezier(0.3, 1, 0.4, 1) 1.4s forwards;
}
@keyframes ost-fill { to { transform: scale(1); } }

.ost .ost-steam {
  fill: none;
  stroke: var(--ost-steam);
  stroke-width: 1.8;
  stroke-linecap: round;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center bottom;
}
.ost.is-in .ost-steam {
  animation: ost-steam 3.6s ease-in-out infinite;
  animation-delay: calc(var(--d, 0) * 0.7s + 2s);
}
@keyframes ost-steam {
  0% { opacity: 0; transform: translateY(6px); }
  30% { opacity: 0.9; }
  100% { opacity: 0; transform: translateY(-12px); }
}

/* points */
.ost .ost-points {
  margin: 26px 0 30px;
  padding: 0;
  list-style: none;
}
.ost .ost-point {
  position: relative;
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 4px 12px;
  padding: 16px 12px 16px 0;
  transition: transform 0.45s cubic-bezier(0.3, 1, 0.4, 1);
}
.ost .ost-point::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 2px;
  background: var(--ost-sage);
  opacity: 0.55;
  border-radius: 2px;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 1s cubic-bezier(0.4, 0, 0.2, 1);
}
.ost.is-in .ost-point::before {
  transform: scaleX(1);
  transition-delay: calc(var(--d, 0) * 180ms + 1000ms);
}
.ost .ost-point:hover { transform: translateX(8px) rotate(-0.4deg); }
.ost .ost-num {
  grid-row: span 2;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 600;
  font-size: 30px;
  line-height: 1;
  color: var(--ost-sage);
}
.ost .ost-label {
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 22px;
  line-height: 1.1;
  color: var(--ost-ink);
}
.ost .ost-point-text {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.65;
  color: #5a4f46;
}

/* actions */
.ost .ost-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
}
.ost .ost-btn {
  display: inline-flex;
  align-items: center;
  height: 52px;
  padding: 0 28px;
  border: 1.5px solid var(--ost-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--ost-sage);
  color: var(--ost-paper);
  font-family: "Montserrat", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 4px 5px 0 var(--ost-ink);
  transition: transform 0.35s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.35s ease, background 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.ost .ost-btn svg { margin-left: 10px; transition: transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1); }
.ost .ost-btn:focus-visible {
  outline: 2px solid var(--ost-sage);
  outline-offset: 4px;
}
.ost .ost-btn:active {
  transform: translate(2px, 3px);
  box-shadow: 1px 1px 0 var(--ost-ink);
}
.ost .ost-link {
  font-family: "Dancing Script", cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--ost-deep);
  text-decoration: none;
  background: linear-gradient(var(--ost-sage), var(--ost-sage)) no-repeat 0 100% / 0 2px;
  transition: background-size 0.45s ease;
  padding-bottom: 2px;
}
.ost .ost-link:hover { background-size: 100% 2px; }

@media (hover: hover) {
  .ost .ost-btn:hover {
    transform: translate(-1px, -2px) rotate(-1.5deg);
    box-shadow: 6px 8px 0 var(--ost-ink);
    background: var(--ost-deep);
  }
  .ost .ost-btn:hover svg { transform: translateX(4px); }
  .ost .ost-torn:hover { filter: drop-shadow(0 26px 26px rgba(42, 37, 33, 0.32)); }
}

/* ---------- Tablet ---------- */
@media (max-width: 991px) {
  .ost .ost-wrap { gap: 64px; }
  .ost .ost-doodle { display: none; }
}

/* ---------- Mobile: single column, photo on top ---------- */
@media (max-width: 900px) {
  .ost { padding: 84px 0 92px; }
  .ost .ost-wrap {
    grid-template-columns: 1fr;
    gap: 56px;
    padding: 0 18px;
  }
  .ost .ost-visual { order: -1; max-width: 360px; padding: 24px 0 36px; }
  .ost .ost-note { font-size: 22px; left: -10px; }
  .ost .ost-sticker { width: 88px; height: 88px; font-size: 14px; right: -8px; }
  .ost .ost-kicker { font-size: 32px; }
  .ost .ost-text { font-size: 15px; }
  .ost .ost-cup { width: 118px; }
}

@media (max-width: 480px) {
  .ost .ost-pin { width: 70px; height: 20px; }
  .ost .ost-note { padding: 10px 14px 12px; font-size: 20px; max-width: 84%; }
  .ost .ost-sticker { width: 78px; height: 78px; font-size: 12.5px; padding: 8px; }
  .ost .ost-point { grid-template-columns: 34px 1fr; padding-right: 0; }
  .ost .ost-num { font-size: 24px; }
  .ost .ost-label { font-size: 19px; }
  .ost .ost-point-text { font-size: 14px; }
  .ost .ost-btn { height: 48px; padding: 0 22px; font-size: 12px; }
  .ost .ost-link { font-size: 21px; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .ost, .ost *, .ost *::before, .ost *::after {
    animation: none !important;
    transition: none !important;
  }
  .ost .ost-rise,
  .ost .ost-torn,
  .ost .ost-note,
  .ost .ost-sticker { opacity: 1 !important; }
  .ost .ost-underline path,
  .ost .ost-cup-line { stroke-dashoffset: 0 !important; }
  .ost .ost-coffee { transform: scale(1) !important; }
  .ost .ost-point::before { transform: scaleX(1) !important; }
  .ost .ost-steam { display: none; }
}
`;

/* ---------- Doodles ---------- */
const Leaf = ({ className }) => (
  <svg className={`ost-doodle ${className || ""}`} viewBox="0 0 60 40" aria-hidden="true">
    <path d="M4 34 C 16 6, 40 4, 56 10 C 46 30, 24 38, 4 34 Z" />
    <path d="M6 33 C 22 22, 36 16, 50 12" />
  </svg>
);

const Spark = ({ className }) => (
  <svg className={`ost-doodle ${className || ""}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* Cursor tilt for the torn photo */
function tiltPhoto(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${((0.5 - y) * 6).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x - 0.5) * 8).toFixed(2)}deg`);
}

function resetPhoto(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

/* Photo if it loads, otherwise a soft gradient (so a missing file never shows a broken image) */
function StoryImage() {
  const [failed, setFailed] = useState(false);

  if (failed) return <span className="ost-photo-empty" aria-hidden="true" />;

  return (
    <img
      src={ABOUT_IMAGE}
      alt="Inside Garden House Cafe"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default function OurStory() {
  const sectionRef = useRef(null);
  const [isIn, setIsIn] = useState(false);

  // Start the reveal as soon as the section scrolls into view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsIn(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsIn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`ost${isIn ? " is-in" : ""}`} aria-labelledby="ost-title">
      <style>{css}</style>

      {/* Ink-wobble filter for the hand-drawn lines */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="ost-ink-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="6" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="ost-bg" aria-hidden="true">
        <span className="ost-ring ost-ring-a" />
        <span className="ost-ring ost-ring-b" />
        <span className="ost-stain" />
      </div>

      <Leaf className="ost-leaf" />
      <Spark className="ost-spark" />
      <Spark className="ost-spark ost-spark-2" />

      <div className="ost-wrap">
        {/* ----- Content (left on desktop) ----- */}
        <div className="ost-content">
          <span className="ost-kicker ost-rise" style={{ "--d": 0 }}>
            {KICKER}
          </span>

          <h2 id="ost-title" className="ost-title ost-rise" style={{ "--d": 1 }}>
            Our <em>Story</em>
            <svg className="ost-underline" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M3 8 C 60 2, 120 10, 180 5 S 270 7, 297 3" />
            </svg>
          </h2>

          <p className="ost-text ost-rise" style={{ "--d": 2 }}>
            {PARAGRAPHS[0]}
          </p>

          {/* Hand-drawn cup that fills up as it draws */}
          <svg className="ost-cup" viewBox="0 0 130 104" aria-hidden="true">
            <path className="ost-steam" pathLength="1" style={{ "--d": 0 }} d="M48 34 C 42 24, 54 18, 48 6" />
            <path className="ost-steam" pathLength="1" style={{ "--d": 1 }} d="M66 32 C 60 20, 72 14, 66 2" />
            <path className="ost-steam" pathLength="1" style={{ "--d": 2 }} d="M84 34 C 78 24, 90 18, 84 6" />

            <ellipse className="ost-coffee" cx="62" cy="44" rx="31" ry="5.5" />

            <path className="ost-cup-line" pathLength="1" style={{ "--d": 0 }} d="M30 44 H92 L86 80 Q84 92 72 92 H50 Q38 92 36 80 Z" />
            <path className="ost-cup-line" pathLength="1" style={{ "--d": 1 }} d="M92 54 Q114 52 112 68 Q110 80 88 78" />
            <path className="ost-cup-line" pathLength="1" style={{ "--d": 2 }} d="M14 98 Q60 106 108 98" />
          </svg>

          <p className="ost-text ost-rise" style={{ "--d": 4 }}>
            {PARAGRAPHS[1]}
          </p>

          <ul className="ost-points">
            {POINTS.map((point, i) => (
              <li key={point.label} className="ost-point" style={{ "--d": i }}>
                <span className="ost-num" aria-hidden="true">
                  {["i", "ii", "iii"][i]}
                </span>
                <span className="ost-label">{point.label}</span>
                <p className="ost-point-text">{point.text}</p>
              </li>
            ))}
          </ul>

          <div className="ost-actions ost-rise" style={{ "--d": 6 }}>
            <Link to="/about" className="ost-btn">
              Read More
              <ArrowIcon />
            </Link>
            <Link to="/menu" className="ost-link">
              see the menu
            </Link>
          </div>
        </div>

        {/* ----- Visual (right on desktop, top on mobile) ----- */}
        <div className="ost-visual">
          <span className="ost-sheet ost-sheet-a" aria-hidden="true" />
          <span className="ost-sheet ost-sheet-b" aria-hidden="true" />

          <div className="ost-torn" onMouseMove={tiltPhoto} onMouseLeave={resetPhoto}>
            <span className="ost-pin" aria-hidden="true" />
            <div className="ost-photo">
              <StoryImage />
            </div>
          </div>

          <div className="ost-note">{CAPTION}</div>

          <span className="ost-sticker" aria-hidden="true">
            {STAMP}
          </span>
        </div>
      </div>
    </section>
  );
}