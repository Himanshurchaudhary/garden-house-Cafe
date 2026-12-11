import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { cafe } from "../data/info.js";

/* ---------- Edit these for your cafe ---------- */
const HERO_KICKER = "hello, come closer";
const HERO_LINE_1 = "About";
const HERO_LINE_2 = "us";
const HERO_LEAD = "A small corner in Dubai, built around good coffee, warm food and slow afternoons.";
const SEAL_TEXT = `${cafe.name.toUpperCase()} · DUBAI · SPECIALITY COFFEE · `;

const INTRO_KICKER = "how it started";
const INTRO_HIGHLIGHT = "good coffee";
const INTRO_PARAS = [
  `${cafe.name} began as a small corner, a borrowed grinder and a lot of questions about how good coffee should taste.`,
  "Those questions became habits. We still taste every batch, and we still cook the food the way we would want to be fed ourselves.",
];
const NOTE_TEXT = "one cup, one story";

const JOURNEY_KICKER = "our little journey";
const JOURNEY = [
  { tag: "Day one", title: "A borrowed grinder", text: "A counter by the window, a few plants, and a lot of trial and error before the first cup felt right." },
  { tag: "The first regulars", title: "Faces we remember", text: "The early guests taught us what they wanted: a comfortable seat, a fresh bite and time to stay." },
  { tag: "Today", title: "A corner in Dubai", text: "Speciality coffee, crispy bites and a garden-side table, made fresh every morning." },
];

const RULES_KICKER = "written on paper, kept on the wall";
const RULES = [
  { title: "Fresh, always", back: "We roast in small batches and cook to order, so nothing waits on a shelf." },
  { title: "Stay as long as you like", back: "Laptops, books and long conversations are welcome at every table." },
  { title: "Every cup, tasted", back: "Before a drink leaves the counter, someone on the team has tasted it." },
];

const TEAM_KICKER = "the people behind the counter";
const TEAM = [
  { name: "Rahul Verma", role: "Head Barista", note: "the coffee wizard", img: null },
  { name: "Priya Singh", role: "Pastry Chef", note: "sweet things are her thing", img: null },
  { name: "Amit Kumar", role: "Cafe Manager", note: "keeps it all running", img: null },
];

const CTA_TITLE_A = "Come say";
const CTA_TITLE_B = "hello";
const CTA_ASIDE = "we would love to see you at the counter.";
const ADDRESS = "Dubai, United Arab Emirates"; // replace with the full street address

/* ---------- CSS (Garden House Cafe, About page: scrapbook and journal style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.am {
  --am-sage: #7e9477;
  --am-sage-soft: #b9c9b0;
  --am-deep: #4d5f47;
  --am-ink: #2a2521;
  --am-cream: #f6f1e4;
  --am-paper: #fffcf4;
  --am-kraft: #f3e7cf;
  --am-gold: #e6cd8c;
  --am-tape: rgba(230, 205, 140, 0.85);
  --am-steam: #c9a27e;

  position: relative;
  overflow-x: hidden;
  background: var(--am-cream);
  color: var(--am-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.am *, .am *::before, .am *::after { box-sizing: border-box; }

.am-sec { position: relative; overflow: hidden; }
.am-sec::before {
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
.am-wrap { position: relative; z-index: 2; max-width: 1160px; margin: 0 auto; padding: 0 24px; }

/* background decor */
.am-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.am-ring {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.09);
  animation: am-spin 70s linear infinite;
}
.am-ring-a { width: 440px; height: 420px; left: -220px; top: 60px; }
.am-ring-b {
  width: 300px; height: 300px; right: -130px; bottom: 60px;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); animation-direction: reverse;
}
@keyframes am-spin { to { transform: rotate(360deg); } }

.am-doodle {
  position: absolute;
  fill: none;
  stroke: var(--am-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.55;
  pointer-events: none;
  z-index: 1;
}
.am-leaf { width: 48px; height: 34px; animation: am-sway 7s ease-in-out infinite; }
.am-spark { width: 16px; height: 16px; stroke-width: 1.4; animation: am-twinkle 3.2s ease-in-out infinite; }
@keyframes am-sway {
  0%, 100% { transform: rotate(-20deg); }
  50% { transform: rotate(-10deg) translateY(-4px); }
}
@keyframes am-twinkle {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.3); opacity: 0.9; }
}

/* reveal */
.am-sec:not(.is-in) .am-rise { opacity: 0; }
.am-sec.is-in .am-rise {
  animation: am-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) both;
  animation-delay: calc(var(--d, 0) * 150ms);
}
@keyframes am-rise {
  from { opacity: 0; transform: translateY(22px) rotate(-0.6deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* shared type */
.am-kicker {
  display: inline-block;
  margin: 0 0 6px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  color: var(--am-sage);
  transform: rotate(-3deg);
}
.am-h2 {
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(2.5rem, 5vw, 3.9rem);
  line-height: 1.04;
  letter-spacing: -0.5px;
}
.am-em { font-style: italic; font-weight: 500; color: var(--am-deep); }

/* highlighter swipe */
.am-hl {
  position: relative;
  display: inline-block;
  padding: 0 0.12em;
  background: linear-gradient(transparent 56%, rgba(230, 205, 140, 0.8) 56%, rgba(230, 205, 140, 0.8) 92%, transparent 92%);
  background-size: 0% 100%;
  background-repeat: no-repeat;
}
.am-sec.is-in .am-hl { animation: am-hl 1s cubic-bezier(0.4, 0, 0.2, 1) 0.7s forwards; }
@keyframes am-hl { to { background-size: 100% 100%; } }

/* ink-wobble lines */
.am-draw path,
.am-line-draw {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: url(#am-ink-wobble);
}

/* ---------- HERO ---------- */
.am-hero { padding: 130px 0 120px; }
.am-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 40px;
  align-items: center;
}
.am-hero-kicker { display: block; font-size: 42px; margin-bottom: 4px; }
.am-title {
  margin: 0 0 26px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(4rem, 11vw, 9rem);
  line-height: 0.9;
  letter-spacing: -2px;
  color: var(--am-ink);
}
.am-title-2 {
  display: block;
  padding-left: 0.8em;
  font-style: italic;
  font-weight: 500;
  color: var(--am-deep);
}
.am-letter {
  display: inline-block;
  animation: am-letter 0.9s cubic-bezier(0.2, 0.85, 0.3, 1) both;
  animation-delay: calc(var(--i) * 70ms + 200ms);
}
@keyframes am-letter {
  from { opacity: 0; transform: translateY(0.4em) rotate(8deg); filter: blur(4px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}
.am-lead {
  max-width: 460px;
  margin: 0;
  font-family: "Dancing Script", cursive;
  font-size: 28px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--am-deep);
  transform: rotate(-1deg);
  animation: am-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) 0.9s both;
}

/* wax seal */
.am-seal-wrap {
  position: relative;
  justify-self: center;
  width: 300px;
  height: 300px;
  display: grid;
  place-items: center;
  animation: am-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) 0.4s both;
}
.am-seal-text {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  animation: am-spin 26s linear infinite;
}
.am-seal-text text {
  font-family: "Montserrat", sans-serif;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 3.2px;
  fill: var(--am-deep);
}
.am-seal {
  position: relative;
  display: grid;
  place-items: center;
  width: 180px;
  height: 180px;
  border-radius: 48% 52% 50% 50% / 52% 46% 54% 48%;
  background: radial-gradient(circle at 36% 30%, #94aa8b, var(--am-sage) 60%, #687e5f);
  box-shadow: inset 0 0 0 6px rgba(255, 252, 244, 0.25), 0 16px 26px -14px rgba(42, 37, 33, 0.6);
  transform: rotate(-6deg);
}
.am-seal svg {
  width: 96px;
  height: 96px;
  fill: none;
  stroke: var(--am-paper);
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.am-seal svg .am-solid { fill: var(--am-paper); stroke: none; }
.am-seal-steam { animation: am-steam-loop 3.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center bottom; }
@keyframes am-steam-loop {
  0%, 100% { transform: translateY(0); opacity: 0.3; }
  50% { transform: translateY(-5px); opacity: 1; }
}

/* hand-drawn arrow from the seal toward the title */
.am-arrow {
  position: absolute;
  left: -120px;
  top: 40px;
  width: 170px;
  height: 90px;
  overflow: visible;
  pointer-events: none;
}
.am-arrow path {
  stroke: var(--am-deep);
  stroke-width: 2.2;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  animation: am-draw 1.4s cubic-bezier(0.4, 0, 0.2, 1) 1.2s forwards;
}
@keyframes am-draw { to { stroke-dashoffset: 0; } }

/* ---------- INTRO ---------- */
.am-intro { padding: 120px 0 110px; background: var(--am-paper); }
.am-intro-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 90px;
  align-items: center;
}
.am-intro-p {
  max-width: 520px;
  margin: 0 0 18px;
  font-size: 17px;
  line-height: 1.85;
  color: #4a4039;
}
.am-intro-p--lead {
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 500;
  font-size: 30px;
  line-height: 1.35;
  color: var(--am-ink);
}

/* sticky note with a cup drawing */
.am-note {
  --tilt: -3deg;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  max-width: 400px;
  margin: 0 auto;
  padding: 44px 36px 46px;
  background: #fff1a8;
  border-radius: 2px 4px 2px 3px;
  transform: perspective(900px) rotate(var(--tilt)) rotateX(var(--rx)) rotateY(var(--ry));
  box-shadow: 0 2px 3px rgba(42, 37, 33, 0.14), 0 26px 30px -20px rgba(42, 37, 33, 0.5);
  transition: transform 0.5s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.5s ease;
  will-change: transform;
}
.am-note-tape {
  position: absolute;
  z-index: 3;
  top: -14px;
  left: 50%;
  width: 110px;
  height: 28px;
  margin-left: -55px;
  background: var(--am-tape);
  box-shadow: 0 1px 2px rgba(42, 37, 33, 0.15);
  clip-path: polygon(4% 0, 97% 6%, 100% 92%, 3% 100%);
  transform: rotate(-3deg);
}
.am-cup { display: block; width: 180px; height: auto; margin: 0 auto; overflow: visible; }
.am-cup-line {
  fill: none;
  stroke: var(--am-ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  filter: url(#am-ink-wobble);
}
.am-sec.is-in .am-cup-line { animation: am-draw 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; animation-delay: calc(var(--d, 0) * 260ms + 400ms); }
.am-coffee {
  transform-box: fill-box;
  transform-origin: center;
  transform: scale(0);
  fill: var(--am-deep);
}
.am-sec.is-in .am-coffee { animation: am-fill 1s cubic-bezier(0.3, 1, 0.4, 1) 1.5s forwards; }
@keyframes am-fill { to { transform: scale(1); } }
.am-steam {
  fill: none;
  stroke: var(--am-steam);
  stroke-width: 2.2;
  stroke-linecap: round;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center bottom;
}
.am-sec.is-in .am-steam { animation: am-steam 3.6s ease-in-out infinite; animation-delay: calc(var(--d, 0) * 0.7s + 2.2s); }
@keyframes am-steam {
  0% { opacity: 0; transform: translateY(6px); }
  30% { opacity: 0.9; }
  100% { opacity: 0; transform: translateY(-12px); }
}
.am-note-text {
  margin: 14px 0 0;
  text-align: center;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 28px;
  line-height: 1;
  color: var(--am-deep);
}
@media (hover: hover) {
  .am-note:hover { --tilt: 0deg; box-shadow: 0 2px 3px rgba(42, 37, 33, 0.14), 0 36px 40px -22px rgba(42, 37, 33, 0.55); }
}

/* ---------- JOURNEY (scroll-drawn line) ---------- */
.am-journey { padding: 120px 0 130px; background: var(--am-cream); }
.am-journey-head { text-align: center; margin-bottom: 90px; }
.am-journey-wrap { position: relative; display: flex; flex-direction: column; gap: 90px; padding: 20px 0; }
.am-journey-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 120px;
  transform: translateX(-50%);
  overflow: visible;
  pointer-events: none;
}
.am-journey-line path {
  fill: none;
  stroke: var(--am-sage);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#am-ink-wobble);
}

.am-step {
  position: relative;
  width: calc(50% - 60px);
  padding: 28px 30px 30px;
  background: var(--am-paper);
  border: 1.5px solid rgba(42, 37, 33, 0.14);
  border-radius: 8px 10px 8px 9px;
  box-shadow: 0 2px 3px rgba(42, 37, 33, 0.1), 0 20px 26px -20px rgba(42, 37, 33, 0.4);
  transition: transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1), box-shadow 0.5s ease;
}
.am-step:nth-child(odd) { margin-right: auto; --tilt: -1.2deg; text-align: right; }
.am-step:nth-child(even) { margin-left: auto; --tilt: 1.2deg; }
.am-step { transform: rotate(var(--tilt)); }

.am-step-num {
  position: absolute;
  top: -18px;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 1.5px solid var(--am-ink);
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: var(--am-gold);
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 20px;
  box-shadow: 3px 4px 0 var(--am-ink);
}
.am-step:nth-child(odd) .am-step-num { right: -23px; }
.am-step:nth-child(even) .am-step-num { left: -23px; }

.am-step-tag {
  display: block;
  margin-bottom: 4px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 26px;
  line-height: 1.1;
  color: var(--am-sage);
}
.am-step-title {
  margin: 0 0 10px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 30px;
  line-height: 1.1;
}
.am-step-text { margin: 0; font-size: 15px; line-height: 1.75; color: #5a4f46; }

@media (hover: hover) {
  .am-step:hover { transform: rotate(0deg) translateY(-6px); box-shadow: 4px 8px 0 rgba(42, 37, 33, 0.12), 0 30px 34px -20px rgba(42, 37, 33, 0.5); }
}

/* ---------- RULES (flip cards) ---------- */
.am-rules { padding: 120px 0 130px; background: var(--am-paper); }
.am-rules-head { text-align: center; margin-bottom: 70px; }
.am-rules-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 36px;
}
.am-flip {
  position: relative;
  display: block;
  width: 100%;
  height: 300px;
  padding: 0;
  border: 0;
  background: none;
  perspective: 1200px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.am-flip:focus-visible { outline: 2px solid var(--am-sage); outline-offset: 6px; border-radius: 8px; }
.am-flip-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.9s cubic-bezier(0.3, 1, 0.4, 1);
}
.am-flip.is-open .am-flip-inner { transform: rotateY(180deg); }
.am-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px 28px;
  border-radius: 8px 10px 8px 9px;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  box-shadow: 0 2px 3px rgba(42, 37, 33, 0.12), 0 22px 28px -20px rgba(42, 37, 33, 0.45);
  text-align: center;
}
.am-face--front { background: var(--am-paper); border: 1.5px solid rgba(42, 37, 33, 0.14); }
.am-face--back {
  transform: rotateY(180deg);
  background: var(--am-sage);
  color: var(--am-paper);
}
.am-rule-no {
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 34px;
  line-height: 1;
  color: var(--am-sage);
  transform: rotate(-4deg);
}
.am-rule-title {
  margin: 14px 0 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 32px;
  line-height: 1.1;
  color: var(--am-ink);
}
.am-rule-hint {
  margin-top: 22px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(42, 37, 33, 0.5);
}
.am-rule-back {
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 24px;
  line-height: 1.4;
}
.am-face--back::before {
  content: "";
  position: absolute;
  inset: 12px;
  border: 1px dashed rgba(255, 252, 244, 0.5);
  border-radius: 6px;
}
@media (hover: hover) {
  .am-flip:hover .am-flip-inner { transform: rotateY(180deg); }
}

/* ---------- TEAM (lanyard badges) ---------- */
.am-team { padding: 150px 0 140px; background: var(--am-cream); }
.am-team-head { text-align: center; margin-bottom: 40px; }
.am-team-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px 36px;
}
.am-badge-wrap {
  position: relative;
  display: flex;
  justify-content: center;
  padding-top: 120px;
}
/* the lanyard string runs up to the top of the section */
.am-badge-wrap::before {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  width: 3px;
  height: 130px;
  margin-left: -1.5px;
  background: repeating-linear-gradient(to bottom, var(--am-deep) 0 6px, transparent 6px 9px);
  opacity: 0.6;
}
.am-badge {
  position: relative;
  width: 100%;
  max-width: 300px;
  padding: 0 24px 26px;
  background: var(--am-paper);
  border: 2px solid var(--am-ink);
  border-radius: 14px 16px 12px 15px;
  text-align: center;
  box-shadow: 6px 8px 0 var(--am-ink);
  transform-origin: 50% -118px;
  animation: am-swing 6s ease-in-out infinite;
  animation-delay: calc(var(--d, 0) * -1.4s);
}
@keyframes am-swing {
  0%, 100% { transform: rotate(-2.5deg); }
  50% { transform: rotate(2.5deg); }
}
.am-badge-clip {
  position: absolute;
  top: -20px;
  left: 50%;
  width: 70px;
  height: 36px;
  margin-left: -35px;
  border: 2px solid var(--am-ink);
  border-radius: 8px;
  background: var(--am-gold);
  box-shadow: 0 3px 0 var(--am-ink);
}
.am-badge-strip {
  display: block;
  margin: 0 -24px 22px;
  padding: 26px 0 12px;
  background: var(--am-sage);
  color: var(--am-paper);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  border-radius: 14px 16px 0 0;
  border-bottom: 2px solid var(--am-ink);
}
.am-avatar {
  display: grid;
  place-items: center;
  width: 150px;
  height: 150px;
  margin: 0 auto;
  overflow: hidden;
  border: 2px solid var(--am-ink);
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: linear-gradient(135deg, var(--a), var(--b));
  transition: border-radius 0.6s ease, transform 0.6s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.am-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.am-mono {
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 54px;
  line-height: 1;
  color: var(--am-ink);
}
.am-badge-name {
  margin: 20px 0 4px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 28px;
  line-height: 1.1;
}
.am-badge-role {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(42, 37, 33, 0.6);
}
.am-badge-note {
  margin: 10px 0 0;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 24px;
  line-height: 1.05;
  color: var(--am-deep);
}
@media (hover: hover) {
  .am-badge:hover { animation-play-state: paused; transform: rotate(0deg) translateY(-6px); }
  .am-badge:hover .am-avatar { border-radius: 60% 40% 44% 56% / 44% 58% 42% 56%; transform: rotate(-6deg) scale(1.05); }
}

/* ---------- CTA (ticket) ---------- */
.am-cta { padding: 120px 0 130px; background: var(--am-sage); color: var(--am-paper); }
.am-ticket {
  --tilt: -1.2deg;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 150px;
  max-width: 920px;
  margin: 0 auto;
  background: var(--am-paper);
  color: var(--am-ink);
  border-radius: 10px 12px 10px 11px;
  transform: rotate(var(--tilt));
  box-shadow: 0 2px 3px rgba(42, 37, 33, 0.2), 0 34px 40px -24px rgba(42, 37, 33, 0.6);
  transition: transform 0.6s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.6s ease;
}
.am-ticket::before {
  content: "";
  position: absolute;
  inset: 12px 162px 12px 12px;
  border: 1px dashed rgba(126, 148, 119, 0.5);
  border-radius: 6px;
  pointer-events: none;
}
.am-ticket-main { position: relative; padding: 58px 54px 54px; }
.am-cta-title {
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(3rem, 6vw, 4.6rem);
  line-height: 0.98;
  letter-spacing: -1px;
}
.am-cta-title em { font-style: italic; font-weight: 500; color: var(--am-deep); }
.am-cta-aside {
  display: block;
  margin: 14px 0 0;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 28px;
  color: var(--am-deep);
  transform: rotate(-2deg);
}
.am-cta-address {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 26px 0 30px;
  font-size: 14px;
  font-weight: 600;
  color: rgba(42, 37, 33, 0.75);
}
.am-cta-address svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.am-cta-buttons { display: flex; flex-wrap: wrap; gap: 18px; }
.am-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 56px;
  padding: 0 26px;
  border: 1.5px solid var(--am-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--am-sage);
  color: var(--am-paper);
  font-family: "Montserrat", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 4px 5px 0 var(--am-ink);
  transition: transform 0.35s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.35s ease, background 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.am-btn--ghost { background: var(--am-paper); color: var(--am-ink); }
.am-btn svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.am-btn:focus-visible { outline: 2px solid var(--am-gold); outline-offset: 4px; }
.am-btn:active { transform: translate(2px, 3px); box-shadow: 1px 1px 0 var(--am-ink); }
@media (hover: hover) {
  .am-btn:hover { transform: translate(-1px, -2px) rotate(-1.5deg); box-shadow: 6px 8px 0 var(--am-ink); background: var(--am-deep); }
  .am-btn--ghost:hover { background: var(--am-gold); }
  .am-btn:hover svg { transform: translateX(4px) rotate(-6deg); }
  .am-ticket:hover { --tilt: 0deg; box-shadow: 0 2px 3px rgba(42, 37, 33, 0.2), 0 44px 50px -26px rgba(42, 37, 33, 0.7); }
}
.am-stub {
  position: relative;
  display: grid;
  place-items: center;
  background: var(--am-kraft);
  border-left: 1.5px dashed rgba(42, 37, 33, 0.35);
  border-radius: 0 12px 12px 0;
}
.am-stub span {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 22px;
  letter-spacing: 0.1em;
  color: var(--am-deep);
  white-space: nowrap;
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .am-hero { padding: 110px 0 100px; }
  .am-hero-grid { grid-template-columns: 1fr; justify-items: center; text-align: center; }
  .am-hero-kicker { font-size: 36px; }
  .am-title-2 { padding-left: 0; }
  .am-lead { margin: 0 auto; }
  .am-arrow { display: none; }
  .am-intro-grid { grid-template-columns: 1fr; gap: 64px; }
  .am-rules-grid { grid-template-columns: 1fr; max-width: 420px; margin: 0 auto; gap: 30px; }
  .am-flip { height: 240px; }
  .am-team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 80px 28px; }
  .am-ticket { grid-template-columns: 1fr; }
  .am-ticket::before { inset: 12px; }
  .am-stub { display: none; }
  .am-ticket-main { padding: 50px 36px 46px; }
}

@media (max-width: 640px) {
  .am-wrap { padding: 0 18px; }
  .am-hero { padding: 96px 0 88px; }
  .am-seal-wrap { width: 230px; height: 230px; }
  .am-seal { width: 140px; height: 140px; }
  .am-seal svg { width: 76px; height: 76px; }
  .am-seal-text text { font-size: 10px; letter-spacing: 2.4px; }
  .am-kicker { font-size: 32px; }
  .am-lead { font-size: 24px; }
  .am-intro { padding: 90px 0 84px; }
  .am-intro-p--lead { font-size: 24px; }
  .am-intro-p { font-size: 16px; }
  .am-note { max-width: 330px; padding: 36px 26px 38px; }
  .am-cup { width: 150px; }
  .am-journey { padding: 90px 0 96px; }
  .am-journey-head { margin-bottom: 60px; }
  .am-journey-wrap { gap: 60px; }
  .am-journey-line { left: 18px; transform: none; width: 60px; }
  .am-step { width: calc(100% - 52px); margin-left: 52px !important; margin-right: 0 !important; text-align: left !important; padding: 24px 22px 26px; }
  .am-step:nth-child(odd) .am-step-num,
  .am-step:nth-child(even) .am-step-num { left: -40px; right: auto; top: -14px; }
  .am-step-title { font-size: 26px; }
  .am-rules { padding: 90px 0 96px; }
  .am-rules-head { margin-bottom: 50px; }
  .am-face { padding: 24px 22px; }
  .am-team { padding: 110px 0 100px; }
  .am-team-grid { grid-template-columns: minmax(0, 1fr); max-width: 320px; margin: 0 auto; gap: 90px; }
  .am-badge-wrap { padding-top: 100px; }
  .am-badge-wrap::before { height: 110px; }
  .am-badge { transform-origin: 50% -98px; }
  .am-avatar { width: 130px; height: 130px; }
  .am-cta { padding: 90px 0 96px; }
  .am-ticket-main { padding: 42px 26px 40px; }
  .am-cta-buttons { flex-direction: column; align-items: stretch; }
  .am-btn { justify-content: space-between; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .am, .am *, .am *::before, .am *::after {
    animation: none !important;
    transition: none !important;
  }
  .am-sec .am-rise,
  .am-letter,
  .am-lead,
  .am-seal-wrap { opacity: 1 !important; }
  .am-cup-line,
  .am-arrow path,
  .am-journey-line path { stroke-dashoffset: 0 !important; }
  .am-coffee { transform: scale(1) !important; }
  .am-steam { display: none; }
  .am-flip.is-open .am-flip-inner,
  .am-flip:hover .am-flip-inner { transform: none; }
}
`;

/* ---------- Small pieces ---------- */
const Leaf = ({ className }) => (
  <svg className={`am-doodle ${className || ""}`} viewBox="0 0 60 40" aria-hidden="true">
    <path d="M4 34 C 16 6, 40 4, 56 10 C 46 30, 24 38, 4 34 Z" />
    <path d="M6 33 C 22 22, 36 16, 50 12" />
  </svg>
);

const Spark = ({ className }) => (
  <svg className={`am-doodle am-spark ${className || ""}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

/* Each letter animates in on load */
function Letters({ text, offset = 0 }) {
  return [...text].map((ch, i) => (
    <span key={i} className="am-letter" style={{ "--i": i + offset }}>
      {ch}
    </span>
  ));
}

/* Cursor tilt for the note and the flip cards */
function tiltEl(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${((0.5 - y) * 6).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x - 0.5) * 8).toFixed(2)}deg`);
}

function resetEl(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

/* Starts a reveal once the section scrolls into view */
function useSeen(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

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
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, seen];
}

/* Returns 0 to 1 as the journey section moves through the viewport */
function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.8;
      const span = r.height + window.innerHeight * 0.4;
      const value = (start - r.top) / span;
      setProgress(Math.min(1, Math.max(0, value)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);

  return progress;
}

const TEAM_TONES = [
  ["#d6e3c8", "#9fb78f"],
  ["#f4e3b5", "#e6cd8c"],
  ["#f3d2c0", "#c9a27e"],
];

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function About() {
  const [introRef, introSeen] = useSeen(0.2);
  const [journeyRef, journeySeen] = useSeen(0.1);
  const [rulesRef, rulesSeen] = useSeen(0.15);
  const [teamRef, teamSeen] = useSeen(0.12);
  const [ctaRef, ctaSeen] = useSeen(0.3);

  const [openRule, setOpenRule] = useState(null);
  const journeyProgress = useScrollProgress(journeyRef);

  const toggleRule = (i) => {
    // On touch screens, a tap toggles the card. Desktop uses hover instead.
    setOpenRule((cur) => (cur === i ? null : i));
  };

  return (
    <div className="am">
      <style>{css}</style>

      {/* Ink-wobble filter shared by the hand-drawn lines */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="am-ink-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="21" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* ---------- HERO ---------- */}
      <header className="am-sec am-hero">
        <div className="am-bg" aria-hidden="true">
          <span className="am-ring am-ring-a" />
          <span className="am-ring am-ring-b" />
        </div>
        <Leaf className="am-leaf" style={{ right: "6%", top: "18%" }} />
        <Spark className="am-spark" style={{ left: "8%", top: "70%" }} />

        <div className="am-wrap am-hero-grid">
          <div>
            <span className="am-kicker am-hero-kicker">{HERO_KICKER}</span>
            <h1 className="am-title" aria-label={`${HERO_LINE_1} ${HERO_LINE_2}`}>
              <span aria-hidden="true">
                <Letters text={HERO_LINE_1} />
              </span>
              <span className="am-title-2" aria-hidden="true">
                <Letters text={HERO_LINE_2} offset={HERO_LINE_1.length} />
              </span>
            </h1>
            <p className="am-lead">{HERO_LEAD}</p>
          </div>

          <div className="am-seal-wrap" aria-hidden="true">
            <svg className="am-arrow" viewBox="0 0 170 90">
              <path pathLength="1" d="M160 70 C 120 80, 60 60, 14 20" />
              <path pathLength="1" d="M26 14 L12 18 L16 32" />
            </svg>

            <svg className="am-seal-text" viewBox="0 0 300 300">
              <defs>
                <path id="am-seal-path" d="M150 150 m-112 0 a112 112 0 1 1 224 0 a112 112 0 1 1 -224 0" />
              </defs>
              <text>
                <textPath href="#am-seal-path">{SEAL_TEXT}</textPath>
              </text>
            </svg>

            <div className="am-seal">
              <svg viewBox="0 0 96 96">
                <path className="am-seal-steam" d="M40 28 C 34 20, 46 14, 40 6" />
                <path className="am-seal-steam" style={{ animationDelay: "1s" }} d="M56 28 C 50 20, 62 14, 56 6" />
                <path d="M24 36 H66 L60 62 Q58 72 46 72 H44 Q32 72 30 62 Z" />
                <path d="M66 42 Q80 40 78 52 Q76 62 62 60" />
                <path d="M18 80 Q46 86 74 80" />
                <path className="am-solid" d="M24 36 H66 L64 40 H26 Z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- INTRO ---------- */}
      <section ref={introRef} className={`am-sec am-intro${introSeen ? " is-in" : ""}`}>
        <div className="am-bg" aria-hidden="true">
          <span className="am-ring am-ring-b" />
        </div>

        <div className="am-wrap am-intro-grid">
          <div>
            <span className="am-kicker am-rise" style={{ "--d": 0 }}>
              {INTRO_KICKER}
            </span>
            <p className="am-intro-p am-intro-p--lead am-rise" style={{ "--d": 1 }}>
              We opened this place for <span className="am-hl">{INTRO_HIGHLIGHT}</span> and for people who like to stay a while.
            </p>
            {INTRO_PARAS.map((p, i) => (
              <p key={i} className="am-intro-p am-rise" style={{ "--d": i + 2 }}>
                {p}
              </p>
            ))}
          </div>

          <div
            className="am-note am-rise"
            style={{ "--d": 1, "--tilt": "-3deg" }}
            onMouseMove={tiltEl}
            onMouseLeave={resetEl}
          >
            <span className="am-note-tape" aria-hidden="true" />
            <svg className="am-cup" viewBox="0 0 130 104" aria-hidden="true">
              <path className="am-steam" pathLength="1" style={{ "--d": 0 }} d="M48 34 C 42 24, 54 18, 48 6" />
              <path className="am-steam" pathLength="1" style={{ "--d": 1 }} d="M66 32 C 60 20, 72 14, 66 2" />
              <path className="am-steam" pathLength="1" style={{ "--d": 2 }} d="M84 34 C 78 24, 90 18, 84 6" />
              <ellipse className="am-coffee" cx="62" cy="44" rx="31" ry="5.5" />
              <path className="am-cup-line" pathLength="1" style={{ "--d": 0 }} d="M30 44 H92 L86 80 Q84 92 72 92 H50 Q38 92 36 80 Z" />
              <path className="am-cup-line" pathLength="1" style={{ "--d": 1 }} d="M92 54 Q114 52 112 68 Q110 80 88 78" />
              <path className="am-cup-line" pathLength="1" style={{ "--d": 2 }} d="M14 98 Q60 106 108 98" />
            </svg>
            <p className="am-note-text">{NOTE_TEXT}</p>
          </div>
        </div>
      </section>

      {/* ---------- JOURNEY ---------- */}
      <section ref={journeyRef} className={`am-sec am-journey${journeySeen ? " is-in" : ""}`}>
        <div className="am-wrap">
          <div className="am-journey-head">
            <span className="am-kicker am-rise" style={{ "--d": 0 }}>
              {JOURNEY_KICKER}
            </span>
          </div>

          <div className="am-journey-wrap">
            <svg className="am-journey-line" viewBox="0 0 120 1000" preserveAspectRatio="none" aria-hidden="true">
              <path
                pathLength="1"
                d="M60 0 C 100 120, 20 240, 60 340 S 100 560, 60 670 S 20 880, 60 1000"
                style={{ strokeDashoffset: 1 - journeyProgress }}
              />
            </svg>

            {JOURNEY.map((step, i) => (
              <article
                key={step.title}
                className="am-step am-rise"
                style={{ "--d": i + 1, "--tilt": i % 2 === 0 ? "-1.2deg" : "1.2deg" }}
              >
                <span className="am-step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="am-step-tag">{step.tag}</span>
                <h3 className="am-step-title">{step.title}</h3>
                <p className="am-step-text">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- RULES (flip cards) ---------- */}
      <section ref={rulesRef} className={`am-sec am-rules${rulesSeen ? " is-in" : ""}`}>
        <div className="am-wrap">
          <div className="am-rules-head">
            <span className="am-kicker am-rise" style={{ "--d": 0 }}>
              {RULES_KICKER}
            </span>
          </div>

          <div className="am-rules-grid">
            {RULES.map((rule, i) => (
              <button
                key={rule.title}
                type="button"
                className={`am-flip am-rise${openRule === i ? " is-open" : ""}`}
                style={{ "--d": i + 1 }}
                onClick={() => toggleRule(i)}
                aria-pressed={openRule === i}
                aria-label={`${rule.title}. ${rule.back}`}
              >
                <span className="am-flip-inner">
                  <span className="am-face am-face--front">
                    <span className="am-rule-no">0{i + 1}</span>
                    <span className="am-rule-title">{rule.title}</span>
                    <span className="am-rule-hint">hover or tap</span>
                  </span>
                  <span className="am-face am-face--back" aria-hidden="true">
                    <p className="am-rule-back">{rule.back}</p>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TEAM (lanyard badges) ---------- */}
      <section ref={teamRef} className={`am-sec am-team${teamSeen ? " is-in" : ""}`}>
        <div className="am-bg" aria-hidden="true">
          <span className="am-ring am-ring-a" />
        </div>

        <div className="am-wrap">
          <div className="am-team-head">
            <span className="am-kicker am-rise" style={{ "--d": 0 }}>
              {TEAM_KICKER}
            </span>
            <h2 className="am-h2 am-rise" style={{ "--d": 1 }}>
              Meet our <span className="am-em">team</span>
            </h2>
          </div>

          <div className="am-team-grid">
            {TEAM.map((t, i) => {
              const [a, b] = TEAM_TONES[i % TEAM_TONES.length];
              return (
                <div
                  key={t.name}
                  className="am-badge-wrap am-rise"
                  style={{ "--d": i + 2 }}
                >
                  <article className="am-badge" style={{ "--d": i }}>
                    <span className="am-badge-clip" aria-hidden="true" />
                    <span className="am-badge-strip">Staff</span>
                    <div className="am-avatar" style={{ "--a": a, "--b": b }}>
                      {t.img ? (
                        <img src={t.img} alt={t.name} loading="lazy" decoding="async" />
                      ) : (
                        <span className="am-mono" aria-hidden="true">
                          {initials(t.name)}
                        </span>
                      )}
                    </div>
                    <h3 className="am-badge-name">{t.name}</h3>
                    <p className="am-badge-role">{t.role}</p>
                    <p className="am-badge-note">{t.note}</p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- CTA (ticket) ---------- */}
      <section ref={ctaRef} className={`am-sec am-cta${ctaSeen ? " is-in" : ""}`}>
        <div className="am-bg" aria-hidden="true">
          <span className="am-ring am-ring-b" />
        </div>

        <div className="am-wrap">
          <div className="am-ticket am-rise" style={{ "--d": 0 }} onMouseMove={tiltEl} onMouseLeave={resetEl}>
            <div className="am-ticket-main">
              <h2 className="am-cta-title">
                {CTA_TITLE_A} <em>{CTA_TITLE_B}</em>
              </h2>
              <span className="am-cta-aside">{CTA_ASIDE}</span>

              <p className="am-cta-address">
                <PinIcon />
                {ADDRESS}
              </p>

              <div className="am-cta-buttons">
                <Link to="/menu" className="am-btn">
                  See the menu
                  <ArrowIcon />
                </Link>
                <Link to="/contact" className="am-btn am-btn--ghost">
                  Contact us
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div className="am-stub" aria-hidden="true">
              <span>Admit one · coffee</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}