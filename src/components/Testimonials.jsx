import { useEffect, useRef, useState } from "react";

/* ---------- Edit these for your cafe ---------- */
const KICKER = "postcards from our guests";
const TITLE_A = "Notes";
const TITLE_HL = "from";
const TITLE_B = "our table";
const SUB = "Guests who came back, and left a little note behind.";
const SEND_TO = "Garden House Cafe";
const SEND_LINES = ["Speciality coffee & bites", "Dubai, United Arab Emirates"];
const SLIDE_MS = 7000;

const REVIEWS = [
  {
    name: "Aarav S.",
    text: "Best cappuccino in Dubai, and the ambience is so cozy. Perfect place to work or catch up with friends!",
    rating: 5,
  },
  {
    name: "Neha K.",
    text: "The brownie is out of this world. Staff is super friendly and the service is quick, even during lunch rush.",
    rating: 5,
  },
  {
    name: "Rohit M.",
    text: "The masala chai and sandwich combo is my daily go-to. Great value for money.",
    rating: 4,
  },
];

/* Avatar colours and small tilts, one per reviewer */
const TONES = [
  ["#d6e3c8", "#9fb78f"],
  ["#f4e3b5", "#e6cd8c"],
  ["#f3d2c0", "#c9a27e"],
];
const PICK_TILTS = ["-2deg", "1.4deg", "-0.8deg"];

const initials = (name) =>
  name
    .replace(".", "")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

const pad = (n) => String(n).padStart(2, "0");

/* ---------- CSS (Garden House Cafe, postcard style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.gb {
  --gb-sage: #7e9477;
  --gb-sage-soft: #b9c9b0;
  --gb-deep: #4d5f47;
  --gb-ink: #2a2521;
  --gb-cream: #f6f1e4;
  --gb-paper: #fffcf4;
  --gb-kraft: #f3e7cf;
  --gb-gold: #e6cd8c;

  position: relative;
  overflow: hidden;
  padding: 120px 0 130px;
  background-color: var(--gb-cream);
  color: var(--gb-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* paper grain */
.gb::before {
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
.gb .gb-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.gb .gb-ring {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.09);
  animation: gb-spin 70s linear infinite;
}
.gb .gb-ring-a { width: 420px; height: 400px; left: -200px; top: 60px; }
.gb .gb-ring-b {
  width: 300px; height: 300px; right: -130px; bottom: 60px;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); animation-direction: reverse;
}
.gb .gb-bloom {
  position: absolute;
  top: -10%;
  right: -8%;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(126, 148, 119, 0.18), transparent 65%);
}
@keyframes gb-spin { to { transform: rotate(360deg); } }

.gb .gb-wrap {
  position: relative;
  z-index: 2;
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}

/* ---------- Reveal ---------- */
.gb:not(.is-in) .gb-rise,
.gb:not(.is-in) .gb-post,
.gb:not(.is-in) .gb-pick { opacity: 0; }

.gb.is-in .gb-rise {
  animation: gb-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) both;
  animation-delay: calc(var(--d, 0) * 150ms);
}
@keyframes gb-rise {
  from { opacity: 0; transform: translateY(18px) rotate(-0.8deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* transform animations use "backwards" so hover transforms keep working afterwards */
.gb.is-in .gb-post {
  animation: gb-post-in 1.2s cubic-bezier(0.22, 0.9, 0.3, 1.05) 0.3s backwards;
}
@keyframes gb-post-in {
  from { opacity: 0; transform: perspective(1100px) translateY(50px) rotate(-5deg) scale(0.97); }
  to { opacity: 1; transform: perspective(1100px) translateY(0) rotate(var(--post-tilt)) scale(1); }
}

.gb.is-in .gb-pick {
  animation: gb-pick-in 0.8s cubic-bezier(0.3, 1.5, 0.5, 1) backwards;
  animation-delay: calc(var(--d, 0) * 120ms + 900ms);
}
@keyframes gb-pick-in {
  from { opacity: 0; transform: translateY(20px) rotate(calc(var(--tilt) - 6deg)); }
  to { opacity: 1; transform: translateY(0) rotate(var(--tilt)); }
}

/* ---------- Heading ---------- */
.gb .gb-head {
  text-align: center;
  margin-bottom: 64px;
}
.gb .gb-kicker {
  display: inline-block;
  margin: 0 0 4px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  color: var(--gb-sage);
  transform: rotate(-3deg);
}
.gb .gb-title {
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(2.5rem, 5.4vw, 4.1rem);
  line-height: 1.05;
  letter-spacing: -0.4px;
  color: var(--gb-ink);
}
/* highlighter swipe behind "from" */
.gb .gb-hl {
  position: relative;
  display: inline-block;
  font-style: italic;
  font-weight: 500;
  color: var(--gb-deep);
  padding: 0 0.12em;
  background: linear-gradient(transparent 58%, rgba(230, 205, 140, 0.75) 58%, rgba(230, 205, 140, 0.75) 92%, transparent 92%);
  background-size: 0% 100%;
  background-repeat: no-repeat;
}
.gb.is-in .gb-hl {
  animation: gb-hl 1s cubic-bezier(0.4, 0, 0.2, 1) 0.7s forwards;
}
@keyframes gb-hl { to { background-size: 100% 100%; } }

.gb .gb-sub {
  display: block;
  max-width: 500px;
  margin: 24px auto 0;
  font-family: "Dancing Script", cursive;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--gb-deep);
  transform: rotate(-1deg);
}

/* ---------- Postcard ---------- */
.gb .gb-post {
  --post-tilt: -0.6deg;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  background: var(--gb-paper);
  border-radius: 6px 8px 6px 7px;
  transform: perspective(1100px) rotate(var(--post-tilt)) rotateX(var(--rx)) rotateY(var(--ry));
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.9) inset,
    0 2px 3px rgba(42, 37, 33, 0.12),
    0 36px 44px -26px rgba(42, 37, 33, 0.5);
  transition: transform 0.5s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.5s ease;
  will-change: transform;
}
/* thin inner printed border, like a real postcard */
.gb .gb-post::before {
  content: "";
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(126, 148, 119, 0.35);
  border-radius: 4px;
  pointer-events: none;
  z-index: 1;
}

.gb .gb-tape {
  position: absolute;
  z-index: 4;
  width: 104px;
  height: 26px;
  background: rgba(230, 205, 140, 0.85);
  box-shadow: 0 1px 2px rgba(42, 37, 33, 0.15);
  clip-path: polygon(4% 0, 97% 6%, 100% 92%, 3% 100%);
}
.gb .gb-tape-l { left: 50%; top: -12px; transform: translateX(-50%) rotate(-3deg); }

/* message side */
.gb .gb-msg {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  padding: 56px 52px 50px;
}
.gb .gb-msg-inner {
  display: flex;
  flex-direction: column;
  flex: 1;
}
.gb .gb-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 26px;
}
.gb .gb-stars { display: flex; gap: 6px; }
.gb .gb-star {
  width: 22px;
  height: 22px;
  fill: transparent;
  stroke: rgba(42, 37, 33, 0.25);
  stroke-width: 1.6;
  stroke-linejoin: round;
}
.gb .gb-star.on {
  fill: var(--gb-gold);
  stroke: var(--gb-ink);
  animation: gb-star 0.5s calc(var(--s) * 90ms + 300ms) cubic-bezier(0.3, 1.7, 0.5, 1) backwards;
}
@keyframes gb-star {
  from { transform: scale(0) rotate(-60deg); opacity: 0; }
  to { transform: scale(1) rotate(0); opacity: 1; }
}
.gb .gb-count {
  font-family: "Dancing Script", cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--gb-sage);
}

.gb .gb-quote {
  margin: 0 0 30px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 500;
  font-size: clamp(1.6rem, 2.7vw, 2.2rem);
  line-height: 1.4;
  color: var(--gb-ink);
}
.gb .gb-word {
  display: inline-block;
  animation: gb-word 0.6s cubic-bezier(0.2, 0.8, 0.3, 1) backwards;
  animation-delay: calc(var(--w) * 32ms + 150ms);
}
@keyframes gb-word {
  from { opacity: 0; transform: translateY(0.5em); filter: blur(4px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

.gb .gb-sign {
  position: relative;
  align-self: flex-start;
  margin-top: auto;
  padding: 0 4px 8px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 34px;
  line-height: 1;
  color: var(--gb-deep);
  transform: rotate(-3deg);
  animation: gb-fade 0.6s 0.6s ease backwards;
}
.gb .gb-sign-line {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 10px;
  overflow: visible;
}
.gb .gb-sign-line path {
  fill: none;
  stroke: var(--gb-sage);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#gb-ink-wobble);
  animation: gb-draw 1s cubic-bezier(0.4, 0, 0.2, 1) 0.9s forwards;
}
@keyframes gb-draw { to { stroke-dashoffset: 0; } }
@keyframes gb-fade { from { opacity: 0; } to { opacity: 1; } }

/* address side, on a slightly darker kraft tone */
.gb .gb-addr {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  padding: 56px 40px 50px;
  background: var(--gb-kraft);
  border-left: 1.5px dashed rgba(42, 37, 33, 0.28);
}

.gb .gb-stamp {
  position: absolute;
  top: 26px;
  right: 26px;
  display: grid;
  place-items: center;
  align-content: center;
  width: 92px;
  height: 108px;
  background: var(--gb-sage);
  color: var(--gb-paper);
  box-shadow: 0 6px 12px -8px rgba(42, 37, 33, 0.5);
  transform: rotate(3deg);
  clip-path: polygon(
    0 4%, 4% 0, 8% 4%, 12% 0, 16% 4%, 20% 0, 24% 4%, 28% 0, 32% 4%, 36% 0, 40% 4%, 44% 0, 48% 4%, 52% 0, 56% 4%, 60% 0, 64% 4%, 68% 0, 72% 4%, 76% 0, 80% 4%, 84% 0, 88% 4%, 92% 0, 96% 4%, 100% 0,
    100% 25%, 96% 29%, 100% 33%, 96% 37%, 100% 41%, 96% 45%, 100% 49%, 96% 53%, 100% 57%, 96% 61%, 100% 65%, 96% 69%, 100% 73%, 96% 77%, 100% 81%, 96% 85%, 100% 89%, 96% 93%, 100% 96%, 96% 100%,
    92% 96%, 88% 100%, 84% 96%, 80% 100%, 76% 96%, 72% 100%, 68% 96%, 64% 100%, 60% 96%, 56% 100%, 52% 96%, 48% 100%, 44% 96%, 40% 100%, 36% 96%, 32% 100%, 28% 96%, 24% 100%, 20% 96%, 16% 100%, 12% 96%, 8% 100%, 4% 96%, 0 100%,
    4% 89%, 0 85%, 4% 81%, 0 77%, 4% 73%, 0 69%, 4% 65%, 0 61%, 4% 57%, 0 53%, 4% 49%, 0 45%, 4% 41%, 0 37%, 4% 33%, 0 29%
  );
  animation: gb-stamp-in 0.9s cubic-bezier(0.3, 1.8, 0.5, 1) 1.1s backwards;
}
@keyframes gb-stamp-in {
  from { opacity: 0; transform: rotate(-20deg) scale(1.6); }
  to { opacity: 1; transform: rotate(3deg) scale(1); }
}
.gb .gb-stamp-gh {
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 30px;
  line-height: 1;
}
.gb .gb-stamp-val {
  margin-top: 6px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--gb-gold);
}

/* postmark: a loose ink circle, slowly turning */
.gb .gb-postmark {
  position: absolute;
  top: 40px;
  right: 116px;
  width: 104px;
  height: 104px;
  color: var(--gb-deep);
  opacity: 0.55;
  mix-blend-mode: multiply;
  transform: rotate(-12deg);
  pointer-events: none;
  animation: gb-spin 40s linear infinite;
}
.gb .gb-postmark text { font-family: "Montserrat", sans-serif; }

.gb .gb-to {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(42, 37, 33, 0.55);
  margin-top: 150px;
}
.gb .gb-to-name {
  display: block;
  margin-top: 6px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 32px;
  line-height: 1.05;
  color: var(--gb-deep);
}
.gb .gb-line-text {
  display: block;
  margin-top: 6px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 18px;
  color: rgba(42, 37, 33, 0.75);
}
.gb .gb-rule {
  display: block;
  height: 0;
  margin-top: 22px;
  border-top: 1px solid rgba(42, 37, 33, 0.2);
}
.gb .gb-rule + .gb-rule { margin-top: 24px; }
.gb .gb-addr-foot {
  margin-top: auto;
  padding-top: 22px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 16px;
  color: rgba(42, 37, 33, 0.6);
}

/* ---------- Reviewer picks ---------- */
.gb .gb-reel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  margin-top: 56px;
}
.gb .gb-pick {
  --tilt: 0deg;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 20px 14px 26px;
  background: transparent;
  border: 1.5px dashed rgba(42, 37, 33, 0.3);
  border-radius: 14px 18px 12px 16px;
  color: inherit;
  font: inherit;
  text-align: center;
  cursor: pointer;
  opacity: 0.6;
  transform: rotate(var(--tilt));
  transition: transform 0.45s cubic-bezier(0.3, 1.5, 0.5, 1), opacity 0.35s ease, background 0.35s ease, box-shadow 0.35s ease;
  -webkit-tap-highlight-color: transparent;
}
.gb .gb-pick.on {
  opacity: 1;
  background: var(--gb-sage);
  color: var(--gb-paper);
  border-style: solid;
  border-color: var(--gb-ink);
  box-shadow: 5px 6px 0 var(--gb-ink);
  transform: rotate(0deg) translateY(-6px);
}
.gb .gb-pick:focus-visible {
  outline: 2px solid var(--gb-sage);
  outline-offset: 4px;
}
.gb .gb-blob {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border: 1.5px solid var(--gb-ink);
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: linear-gradient(135deg, var(--a), var(--b));
  color: var(--gb-ink);
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 22px;
  transition: transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.gb .gb-pick.on .gb-blob { transform: rotate(-8deg) scale(1.05); }
.gb .gb-pick-name {
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 21px;
  line-height: 1.1;
}
.gb .gb-pick-stars {
  font-size: 11px;
  letter-spacing: 3px;
  color: var(--gb-gold);
}
.gb .gb-pick:not(.on) .gb-pick-stars { color: var(--gb-deep); }

/* progress: a pen line that fills while this review is shown */
.gb .gb-prog {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: -10px;
  height: 4px;
  border-radius: 4px;
  background: var(--gb-deep);
  transform-origin: left center;
  transform: scaleX(0);
  animation-name: gb-fill;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
.gb .gb-pick.on .gb-prog { background: var(--gb-gold); }
.gb.is-paused .gb-prog { animation-play-state: paused; }
@keyframes gb-fill { to { transform: scaleX(1); } }

@media (hover: hover) {
  .gb .gb-post:hover {
    box-shadow:
      0 2px 3px rgba(42, 37, 33, 0.12),
      0 46px 54px -28px rgba(42, 37, 33, 0.55);
  }
  .gb .gb-post:hover .gb-stamp { transform: rotate(-4deg) scale(1.05); }
  .gb .gb-pick:not(.on):hover { opacity: 1; transform: rotate(0deg) translateY(-3px); }
  .gb .gb-pick:hover .gb-blob { transform: rotate(6deg) scale(1.08); }
}

/* ---------- Tablet / mobile ---------- */
@media (max-width: 860px) {
  .gb { padding: 92px 0 104px; }
  .gb .gb-head { margin-bottom: 52px; }
  .gb .gb-kicker { font-size: 32px; }
  .gb .gb-sub { font-size: 21px; }
  .gb .gb-post { grid-template-columns: 1fr; }
  .gb .gb-msg { padding: 50px 30px 36px; }
  .gb .gb-quote { font-size: 23px; line-height: 1.45; margin-bottom: 26px; }
  .gb .gb-addr {
    padding: 36px 30px 40px;
    border-left: 0;
    border-top: 1.5px dashed rgba(42, 37, 33, 0.28);
  }
  .gb .gb-stamp { width: 76px; height: 90px; top: 20px; right: 22px; }
  .gb .gb-stamp-gh { font-size: 24px; }
  .gb .gb-postmark { top: 24px; right: 110px; width: 80px; height: 80px; }
  .gb .gb-to { margin-top: 0; }
  .gb .gb-to-name { font-size: 28px; }
  .gb .gb-reel { gap: 12px; margin-top: 46px; }
  .gb .gb-pick { padding: 16px 8px 22px; }
  .gb .gb-blob { width: 50px; height: 50px; font-size: 19px; }
  .gb .gb-pick-name { font-size: 17px; }
  .gb .gb-bloom { display: none; }
}

@media (max-width: 480px) {
  .gb .gb-wrap { padding: 0 16px; }
  .gb .gb-msg { padding: 46px 22px 30px; }
  .gb .gb-addr { padding: 30px 22px 34px; }
  .gb .gb-postmark { display: none; }
  .gb .gb-to-name { font-size: 25px; }
  .gb .gb-line-text { font-size: 16px; }
  .gb .gb-pick-stars { letter-spacing: 1px; }
  .gb .gb-sign { font-size: 29px; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .gb, .gb *, .gb *::before, .gb *::after {
    animation: none !important;
    transition: none !important;
  }
  .gb .gb-rise,
  .gb .gb-post,
  .gb .gb-pick { opacity: 1 !important; }
  .gb .gb-hl { background-size: 100% 100% !important; }
  .gb .gb-sign-line path { stroke-dashoffset: 0 !important; }
  .gb .gb-prog { display: none; }
}
`;

/* ---------- Small pieces ---------- */
function Star({ on, i }) {
  return (
    <svg className={`gb-star${on ? " on" : ""}`} style={{ "--s": i }} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 L14.6 9 L21 9.4 L16 13.6 L17.7 20 L12 16.5 L6.3 20 L8 13.6 L3 9.4 L9.4 9 Z" />
    </svg>
  );
}

function Postmark({ mark }) {
  return (
    <svg className="gb-postmark" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="gb-circ" d="M16 60 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fontSize="9" fontWeight="700" letterSpacing="2.2" fill="currentColor">
        <textPath href="#gb-circ">GARDEN HOUSE · DUBAI · GUEST NOTE · </textPath>
      </text>
      <text x="60" y="67" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="20" fill="currentColor">
        {mark}
      </text>
    </svg>
  );
}

/* Cursor tilt for the postcard */
function tiltPost(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${((0.5 - y) * 4).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
}

function resetPost(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

export default function PostcardReviews() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = REVIEWS.length;
  const current = REVIEWS[active];
  const next = () => setActive((a) => (a + 1) % total);

  // Start the reveal as soon as the section scrolls into view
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
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`gb${seen ? " is-in" : ""}${paused ? " is-paused" : ""}`}
      aria-labelledby="gb-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <style>{css}</style>

      {/* Ink-wobble filter for the hand-drawn lines */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="gb-ink-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="11" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="gb-bg" aria-hidden="true">
        <span className="gb-ring gb-ring-a" />
        <span className="gb-ring gb-ring-b" />
        <span className="gb-bloom" />
      </div>

      <div className="gb-wrap">
        <header className="gb-head">
          <span className="gb-kicker gb-rise" style={{ "--d": 0 }}>
            {KICKER}
          </span>

          <h2 id="gb-title" className="gb-title gb-rise" style={{ "--d": 1 }}>
            {TITLE_A} <span className="gb-hl">{TITLE_HL}</span> {TITLE_B}
          </h2>

          <p className="gb-sub gb-rise" style={{ "--d": 2 }}>
            {SUB}
          </p>
        </header>

        <article className="gb-post" onMouseMove={tiltPost} onMouseLeave={resetPost} style={{ "--post-tilt": "-0.6deg" }}>
          <span className="gb-tape gb-tape-l" aria-hidden="true" />

          {/* Message side */}
          <div className="gb-msg">
            <div className="gb-meta">
              <div className="gb-stars" role="img" aria-label={`${current.rating} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} i={i} on={i < current.rating} />
                ))}
              </div>
              <span className="gb-count">
                {pad(active + 1)} / {pad(total)}
              </span>
            </div>

            {/* keyed so the words and signature replay on every change */}
            <div key={active} className="gb-msg-inner">
              <p className="gb-quote">
                {current.text.split(" ").map((w, i) => (
                  <span key={i}>
                    <span className="gb-word" style={{ "--w": i }}>
                      {w}
                    </span>{" "}
                  </span>
                ))}
              </p>

              <span className="gb-sign">
                {current.name}
                <svg className="gb-sign-line" viewBox="0 0 160 10" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M2 6 C 40 1, 90 9, 158 4" />
                </svg>
              </span>
            </div>
          </div>

          {/* Address side */}
          <div className="gb-addr">
            <div key={`stamp-${active}`} className="gb-stamp" aria-hidden="true">
              <span className="gb-stamp-gh">GH</span>
              <span className="gb-stamp-val">{current.rating} ★</span>
            </div>

            <Postmark mark="✦" />

            <span className="gb-to">To</span>
            <span className="gb-to-name">{SEND_TO}</span>
            {SEND_LINES.map((line) => (
              <span className="gb-line-text" key={line}>
                {line}
              </span>
            ))}

            <span className="gb-rule" />
            <span className="gb-rule" />

            <span className="gb-addr-foot">written by a guest, kept with love</span>
          </div>
        </article>

        {/* Reviewer picks, each with a pen-line progress bar */}
        <div className="gb-reel" role="tablist" aria-label="Guest reviews">
          {REVIEWS.map((r, i) => {
            const on = i === active;
            const [a, b] = TONES[i % TONES.length];
            return (
              <button
                key={r.name}
                type="button"
                role="tab"
                aria-selected={on}
                className={`gb-pick${on ? " on" : ""}`}
                style={{ "--tilt": PICK_TILTS[i % PICK_TILTS.length], "--d": i }}
                onClick={() => setActive(i)}
              >
                <span className="gb-blob" style={{ "--a": a, "--b": b }} aria-hidden="true">
                  {initials(r.name)}
                </span>
                <span className="gb-pick-name">{r.name}</span>
                <span className="gb-pick-stars" aria-hidden="true">
                  {"★".repeat(r.rating)}
                  {"☆".repeat(5 - r.rating)}
                </span>

                {on && (
                  <span
                    key={active}
                    className="gb-prog"
                    style={{ animationDuration: `${SLIDE_MS}ms` }}
                    onAnimationEnd={next}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}