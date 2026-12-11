import { useEffect, useRef, useState } from "react";
import { cafe } from "../data/info.js";

/* ---------- Edit these for your cafe ---------- */
const KICKER = "pin it, call it, or write it down";
const TITLE_A = "Our little";
const TITLE_EM = "contact";
const TITLE_TAG = "board";
const INTRO = "Find our door, ring us up, or leave a note. Everything you need is pinned right here in Dubai.";
const MAP_CAPTION = "the coffee's always hot";
const SHEET_TITLE = "Drop us a line";
const SHEET_TEXT = "Tell us who you are and what you need. Your note opens in your email app, ready to send.";
const SHEET_FINE = "Nothing is sent until you hit send in your own email app.";
const SEND_LABEL = "Send it";
const SENT_LABEL = "Off it goes!";

/* ---------- CSS (Garden House Cafe, corkboard contact style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.cb {
  --cb-cork: #b98d5f;
  --cb-paper: #fffcf4;
  --cb-kraft: #f3e7cf;
  --cb-ink: #2a2521;
  --cb-sage: #7e9477;
  --cb-deep: #4d5f47;
  --cb-gold: #e6cd8c;
  --cb-red: #b5462f;

  position: relative;
  overflow: hidden;
  padding: 120px 0 130px;
  background-color: var(--cb-cork);
  background-image:
    radial-gradient(circle at 18% 22%, rgba(255, 230, 190, 0.28), transparent 45%),
    radial-gradient(circle at 84% 82%, rgba(60, 35, 15, 0.28), transparent 50%);
  color: var(--cb-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.cb *, .cb *::before, .cb *::after { box-sizing: border-box; }
.cb::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.35;
  background-image:
    radial-gradient(rgba(60, 35, 15, 0.18) 1px, transparent 1.4px),
    radial-gradient(rgba(255, 240, 210, 0.14) 1px, transparent 1.4px);
  background-size: 4px 4px, 7px 7px;
  background-position: 0 0, 3px 2px;
  mix-blend-mode: multiply;
}

.cb-wrap { position: relative; z-index: 2; max-width: 1160px; margin: 0 auto; padding: 0 24px; }

/* ---------- Doodles ---------- */
.cb-doodle {
  position: absolute;
  z-index: 1;
  fill: none;
  stroke: var(--cb-paper);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.6;
  pointer-events: none;
}
.cb-leaf { width: 50px; height: 35px; animation: cb-sway 7s ease-in-out infinite; }
.cb-spark { width: 18px; height: 18px; stroke-width: 1.5; animation: cb-twinkle 3.2s ease-in-out infinite; }
.cb-spark-2 { width: 13px; height: 13px; animation-delay: 1.4s; }
@keyframes cb-sway {
  0%, 100% { transform: rotate(-20deg); }
  50% { transform: rotate(-8deg) translateY(-5px); }
}
@keyframes cb-twinkle {
  0%, 100% { transform: scale(1); opacity: 0.35; }
  50% { transform: scale(1.3); opacity: 0.95; }
}

/* ---------- Header ---------- */
.cb-head { text-align: center; margin-bottom: 84px; }
.cb-kicker {
  display: inline-block;
  margin: 0 0 8px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 40px;
  line-height: 1;
  color: var(--cb-paper);
  text-shadow: 0 2px 0 rgba(42, 37, 33, 0.3);
  transform: rotate(-3deg);
}
.cb-title {
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(3.2rem, 7vw, 5.6rem);
  line-height: 0.98;
  letter-spacing: -1.4px;
  color: var(--cb-paper);
  text-shadow: 0 4px 0 rgba(42, 37, 33, 0.28);
}
.cb-title em { font-style: italic; font-weight: 500; color: var(--cb-gold); }
.cb-tag {
  display: inline-block;
  margin-top: 10px;
  padding: 0 0.22em 0.04em;
  background: var(--cb-kraft);
  color: var(--cb-ink);
  box-shadow: 5px 6px 0 var(--cb-ink);
  transform: rotate(-2.5deg);
  text-shadow: none;
}
.cb-intro {
  max-width: 520px;
  margin: 26px auto 0;
  font-size: 17px;
  line-height: 1.7;
  color: rgba(255, 252, 244, 0.94);
}

/* ---------- Reveal ---------- */
.cb:not(.is-in) .cb-card { opacity: 0; }
.cb.is-in .cb-card {
  animation: cb-pop 1s cubic-bezier(0.22, 0.9, 0.3, 1.1) backwards;
  animation-delay: calc(var(--d, 0) * 150ms + 250ms);
}
@keyframes cb-pop {
  from { opacity: 0; transform: translateY(50px) rotate(calc(var(--tilt) - 6deg)); }
  to { opacity: 1; transform: translateY(0) rotate(var(--tilt)); }
}
.cb:not(.is-in) .cb-head .cb-kicker,
.cb:not(.is-in) .cb-title,
.cb:not(.is-in) .cb-intro { opacity: 0; }
.cb.is-in .cb-head .cb-kicker { animation: cb-rise 0.9s cubic-bezier(0.22, 0.7, 0.3, 1) backwards; }
.cb.is-in .cb-title { animation: cb-rise 0.9s cubic-bezier(0.22, 0.7, 0.3, 1) 0.15s backwards; }
.cb.is-in .cb-intro { animation: cb-rise 0.9s cubic-bezier(0.22, 0.7, 0.3, 1) 0.3s backwards; }
@keyframes cb-rise {
  from { opacity: 0; transform: translateY(20px) rotate(-0.6deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* ---------- Red yarn connecting the cards ---------- */
.cb-yarn {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  overflow: visible;
}
.cb-yarn path {
  fill: none;
  stroke: var(--cb-red);
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  filter: drop-shadow(0 2px 1px rgba(42, 37, 33, 0.35));
}
.cb.is-in .cb-yarn path { animation: cb-draw 2.6s cubic-bezier(0.4, 0, 0.2, 1) 0.9s forwards; }
@keyframes cb-draw { to { stroke-dashoffset: 0; } }

/* ---------- Board grid ---------- */
.cb-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 60px 34px;
}

/* ---------- Pinned card ---------- */
.cb-card {
  --tilt: 0deg;
  position: relative;
  min-width: 0;
  padding: 46px 30px 30px;
  background: var(--cb-paper);
  border-radius: 4px 6px 5px 4px;
  transform: rotate(var(--tilt));
  box-shadow:
    0 2px 3px rgba(42, 37, 33, 0.18),
    0 24px 28px -18px rgba(42, 37, 33, 0.6);
  transition: transform 0.55s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.55s ease;
  will-change: transform;
}
.cb-card--kraft { background: var(--cb-kraft); }

/* red pushpin */
.cb-pin {
  position: absolute;
  z-index: 4;
  top: -13px;
  left: 50%;
  width: 26px;
  height: 26px;
  margin-left: -13px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #f0907a, var(--cb-red) 55%, #6e2213);
  box-shadow: 0 4px 0 rgba(42, 37, 33, 0.35), 0 8px 10px -4px rgba(0, 0, 0, 0.35);
}
.cb.is-in .cb-pin {
  animation: cb-pin-drop 0.7s cubic-bezier(0.3, 1.6, 0.5, 1) backwards;
  animation-delay: calc(var(--p, 0) * 130ms + 900ms);
}
@keyframes cb-pin-drop {
  from { opacity: 0; transform: translateY(-40px) scale(1.4); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.cb-label {
  display: block;
  margin: 0 0 10px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 26px;
  line-height: 1;
  color: var(--cb-sage);
  transform: rotate(-2deg);
}
.cb-label--deep { color: var(--cb-deep); }
.cb-h {
  margin: 0 0 10px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 30px;
  line-height: 1.1;
}
.cb-p { margin: 0; font-size: 15.5px; line-height: 1.7; color: #4a4039; }

/* text link with a hand-drawn underline */
.cb-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  padding-bottom: 2px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 24px;
  color: var(--cb-deep);
  text-decoration: none;
  background: linear-gradient(var(--cb-sage), var(--cb-sage)) no-repeat 0 100% / 0 2px;
  transition: background-size 0.45s ease;
}
.cb-link:hover { background-size: 100% 2px; }
.cb-link svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* grid placement */
.cb-find { grid-column: span 5; --tilt: -2deg; }
.cb-map { grid-column: span 7; --tilt: 1.4deg; padding: 34px 26px 26px; }
.cb-call { grid-column: span 4; --tilt: 1.8deg; }
.cb-mail { grid-column: span 4; --tilt: -1.2deg; }
.cb-hours { grid-column: span 4; --tilt: 1deg; }
.cb-sheet { grid-column: span 12; --tilt: -0.6deg; padding: 58px 58px 46px; }

/* ---------- Find card ---------- */
.cb-find .cb-p { font-size: 17px; font-weight: 600; color: var(--cb-ink); }

/* ---------- Call card ---------- */
.cb-phone-ico {
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  margin-bottom: 14px;
  border: 1.5px solid var(--cb-ink);
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: var(--cb-gold);
  box-shadow: 3px 4px 0 var(--cb-ink);
}
.cb-phone-ico svg {
  width: 30px;
  height: 30px;
  fill: none;
  stroke: var(--cb-ink);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 50% 50%;
}
.cb-num {
  display: inline-block;
  margin-top: 6px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 28px;
  line-height: 1.2;
  color: var(--cb-ink);
  text-decoration: none;
  border-bottom: 2px dashed var(--cb-red);
  transition: color 0.25s ease;
}

/* ---------- Mail card: envelope that opens ---------- */
.cb-env {
  position: relative;
  perspective: 500px;
  height: 100px;
  margin: 8px 0 20px;
  background: #e9dcc0;
  border: 1.5px solid var(--cb-ink);
  border-radius: 4px;
  box-shadow: 3px 4px 0 var(--cb-ink);
}
.cb-letter {
  position: absolute;
  z-index: 1;
  left: 12px;
  right: 12px;
  top: 10px;
  height: 80px;
  background: var(--cb-paper) repeating-linear-gradient(transparent 0 13px, rgba(47, 63, 158, 0.22) 13px 14px);
  border: 1px solid rgba(42, 37, 33, 0.2);
  border-radius: 2px;
  transition: transform 0.7s cubic-bezier(0.3, 1.4, 0.5, 1);
}
.cb-flap {
  position: absolute;
  z-index: 2;
  top: 0;
  left: 0;
  right: 0;
  height: 54%;
  background: #d6c39a;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: 50% 0;
  transition: transform 0.6s cubic-bezier(0.3, 1, 0.4, 1);
}
.cb-seal-ink {
  position: absolute;
  z-index: 3;
  left: 50%;
  top: 40%;
  width: 26px;
  height: 26px;
  margin-left: -13px;
  border-radius: 50%;
  background: var(--cb-sage);
  border: 1.5px solid var(--cb-ink);
  box-shadow: 0 2px 0 var(--cb-ink);
}

/* ---------- Hours card: clock ---------- */
.cb-clock {
  display: block;
  width: 110px;
  height: 110px;
  margin: 0 auto 14px;
  overflow: visible;
}
.cb-hr, .cb-min, .cb-sec { transform-origin: 50px 50px; }
.cb-hr { animation: cb-spin 240s linear infinite; }
.cb-min { animation: cb-spin 60s linear infinite; }
.cb-sec { animation: cb-spin 60s steps(60) infinite; }
@keyframes cb-spin { to { transform: rotate(360deg); } }

.cb-hours-list { list-style: none; margin: 0; padding: 0; }
.cb-hours-list li {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 5px 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
  font-size: 18px;
  line-height: 1.35;
}
.cb-dots {
  flex: 1;
  min-width: 12px;
  border-bottom: 2px dotted rgba(42, 37, 33, 0.35);
  transform: translateY(-4px);
}
.cb-time {
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 22px;
  color: var(--cb-deep);
  text-align: right;
}

/* ---------- Map card ---------- */
.cb-frame {
  position: relative;
  height: 340px;
  overflow: hidden;
  border: 2px solid var(--cb-ink);
  border-radius: 10px;
  background: var(--cb-kraft);
}
.cb-map {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  filter: saturate(0.85) sepia(0.12);
}
.cb-map-cap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 18px;
}
.cb-map-cap-t {
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 28px;
  line-height: 1;
  color: var(--cb-deep);
  transform: rotate(-1.5deg);
}

/* ---------- Buttons (hand-cut pills) ---------- */
.cb-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 50px;
  padding: 0 22px;
  border: 1.5px solid var(--cb-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--cb-red);
  color: var(--cb-paper);
  font-family: "Montserrat", sans-serif;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 4px 5px 0 var(--cb-ink);
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.35s ease, background 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.cb-btn--ink { background: var(--cb-ink); }
.cb-btn svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.cb-btn:active:not(:disabled) { transform: translate(2px, 3px); box-shadow: 1px 1px 0 var(--cb-ink); }
.cb-btn:disabled { opacity: 0.5; cursor: not-allowed; box-shadow: none; }
.cb-btn:focus-visible,
.cb-link:focus-visible,
.cb-num:focus-visible,
.cb-input:focus-visible,
.cb-area:focus-visible {
  outline: 2px solid var(--cb-gold);
  outline-offset: 4px;
}

/* ---------- Note sheet (form) ---------- */
.cb-sheet-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 48px;
  align-items: start;
}
.cb-sheet-title {
  margin: 0 0 16px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 48px;
  line-height: 1.02;
  letter-spacing: -0.5px;
}
.cb-sheet-title em { font-style: italic; font-weight: 500; color: var(--cb-deep); }
.cb-sheet-text { margin: 0; font-size: 16px; line-height: 1.75; color: #4a4039; }
.cb-field { display: block; margin-bottom: 22px; }
.cb-lab {
  display: block;
  margin-bottom: 6px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 20px;
  color: var(--cb-deep);
}
.cb-input {
  width: 100%;
  height: 48px;
  padding: 8px 4px;
  border: 0;
  border-bottom: 1.5px dashed var(--cb-ink);
  border-radius: 0;
  background: transparent;
  color: var(--cb-deep);
  font-family: "Dancing Script", cursive;
  font-weight: 600;
  font-size: 24px;
  outline: none;
  transition: border-color 0.3s ease;
}
.cb-input:focus { border-bottom-style: solid; border-bottom-color: var(--cb-sage); }
.cb-area {
  width: 100%;
  min-height: 176px;
  padding: 6px 4px;
  border: 0;
  border-radius: 0;
  background: repeating-linear-gradient(transparent 0 31px, rgba(77, 95, 71, 0.22) 31px 32px);
  color: var(--cb-deep);
  font-family: "Dancing Script", cursive;
  font-weight: 600;
  font-size: 22px;
  line-height: 32px;
  resize: vertical;
  outline: none;
}
.cb-area:focus { background-color: rgba(255, 252, 244, 0.55); }
.cb-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  margin-top: 6px;
}
.cb-fine {
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 16px;
  color: rgba(42, 37, 33, 0.65);
}

/* the sheet flies off when sent */
.cb .cb-sheet.is-sending {
  animation: cb-fly 0.8s cubic-bezier(0.5, 0, 0.8, 0.4) forwards;
}
@keyframes cb-fly {
  to { opacity: 0; transform: translate(35vw, -45vh) rotate(16deg) scale(0.7); }
}

/* ---------- Hover (mouse devices only) ---------- */
@media (hover: hover) {
  .cb-card:hover {
    transform: rotate(0deg) translateY(-6px);
    box-shadow:
      0 2px 3px rgba(42, 37, 33, 0.18),
      0 36px 40px -20px rgba(42, 37, 33, 0.7);
  }
  .cb-call:hover .cb-phone-ico svg { animation: cb-ring 0.6s ease-in-out infinite; }
  .cb-mail:hover .cb-flap { transform: rotateX(180deg); }
  .cb-mail:hover .cb-letter { transform: translateY(-34px) rotate(-3deg); }
  .cb-num:hover { color: var(--cb-red); }
  .cb-btn:not(:disabled):hover {
    transform: translate(-1px, -2px) rotate(-1.5deg);
    box-shadow: 6px 8px 0 var(--cb-ink);
    background: #8e3620;
  }
  .cb-btn--ink:not(:disabled):hover { background: var(--cb-deep); }
  .cb-btn:hover svg { transform: translateX(4px) rotate(-6deg); }
}
@keyframes cb-ring {
  0%, 100% { transform: rotate(0deg); }
  20% { transform: rotate(-14deg); }
  40% { transform: rotate(12deg); }
  60% { transform: rotate(-8deg); }
  80% { transform: rotate(6deg); }
}

/* ---------- Tablet ---------- */
@media (max-width: 960px) {
  .cb { padding: 100px 0 110px; }
  .cb-head { margin-bottom: 64px; }
  .cb-find, .cb-map, .cb-sheet { grid-column: span 12; }
  .cb-call, .cb-mail { grid-column: span 6; }
  .cb-hours { grid-column: span 12; }
  .cb-frame { height: 380px; }
  .cb-sheet-grid { grid-template-columns: minmax(0, 1fr); gap: 32px; }
}

/* ---------- Mobile ---------- */
@media (max-width: 640px) {
  .cb { padding: 84px 0 92px; }
  .cb-wrap { padding: 0 16px; }
  .cb-head { margin-bottom: 52px; }
  .cb-kicker { font-size: 32px; }
  .cb-title { font-size: 3.2rem; }
  .cb-intro { font-size: 16px; }
  .cb-grid { gap: 52px 16px; }
  .cb-call, .cb-mail, .cb-hours { grid-column: span 12; }
  .cb-card { padding: 42px 22px 24px; }
  .cb-map { padding: 30px 14px 20px; }
  .cb-frame { height: 280px; }
  .cb-h { font-size: 26px; }
  .cb-num { font-size: 24px; }
  .cb-sheet { padding: 44px 22px 30px; }
  .cb-sheet-title { font-size: 38px; }
  .cb-input { font-size: 22px; }
  .cb-area { font-size: 20px; }
  .cb-foot { flex-direction: column; align-items: stretch; }
  .cb-btn { justify-content: space-between; }
  .cb-yarn { display: none; }
  .cb-leaf { display: none; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .cb, .cb *, .cb *::before, .cb *::after {
    animation: none !important;
    transition: none !important;
  }
  .cb-card,
  .cb-head .cb-kicker,
  .cb-title,
  .cb-intro { opacity: 1 !important; }
  .cb-yarn path { stroke-dashoffset: 0 !important; }
}
`;

/* ---------- Small pieces ---------- */
const Leaf = ({ className, style }) => (
  <svg className={`cb-doodle ${className || ""}`} style={style} viewBox="0 0 60 40" aria-hidden="true">
    <path d="M4 34 C 16 6, 40 4, 56 10 C 46 30, 24 38, 4 34 Z" />
    <path d="M6 33 C 22 22, 36 16, 50 12" />
  </svg>
);

const Spark = ({ className, style }) => (
  <svg className={`cb-doodle ${className || ""}`} style={style} viewBox="0 0 24 24" aria-hidden="true">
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
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

/* Ticks around the clock face, computed once */
const TICKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * 30 * Math.PI) / 180;
  return {
    x1: 50 + Math.sin(a) * 37,
    y1: 50 - Math.cos(a) * 37,
    x2: 50 + Math.sin(a) * 43,
    y2: 50 - Math.cos(a) * 43,
  };
});

export default function ContactBoard() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);

  // Start the reveal as soon as the board scrolls into view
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

  const mapQuery = cafe.mapQuery || cafe.address;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const phoneHref = `tel:${String(cafe.phone).replace(/\s/g, "")}`;
  const timings = Array.isArray(cafe.timings) ? cafe.timings : [];

  // Let the sheet fly off, then open the email app with the note filled in
  const onSubmit = (e) => {
    e.preventDefault();
    const text = note.trim();
    if (!text || sending) return;

    setSending(true);
    window.setTimeout(() => {
      const body = `Hi, I'm ${name.trim() || "a guest"}.\n\n${text}`;
      const subject = `Hello from ${cafe.name} website`;
      window.location.href = `mailto:${cafe.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSending(false);
    }, 900);
  };

  return (
    <section ref={ref} className={`cb${seen ? " is-in" : ""}`} aria-labelledby="cb-title">
      <style>{css}</style>

      {/* Ink-wobble filter for the hand-drawn lines */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="cb-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="51" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Red yarn that links the pinned cards */}
      <svg className="cb-yarn" viewBox="0 0 1200 1500" preserveAspectRatio="none" aria-hidden="true">
        <path
          pathLength="1"
          d="M150 260 C 420 120, 600 360, 820 230 S 1080 420, 1020 640 S 560 760, 480 980 S 150 1180, 110 1420"
        />
      </svg>

      <Leaf className="cb-leaf" style={{ right: "4%", top: "10%" }} />
      <Spark className="cb-spark" style={{ left: "5%", top: "24%" }} />
      <Spark className="cb-spark cb-spark-2" style={{ right: "9%", top: "58%" }} />

      <div className="cb-wrap">
        {/* ---------- header ---------- */}
        <header className="cb-head">
          <span className="cb-kicker">{KICKER}</span>
          <h1 id="cb-title" className="cb-title">
            {TITLE_A} <em>{TITLE_EM}</em>
            <br />
            <span className="cb-tag">{TITLE_TAG}</span>
          </h1>
          <p className="cb-intro">{INTRO}</p>
        </header>

        <div className="cb-grid">
          {/* ---------- find us ---------- */}
          <article className="cb-card cb-find" style={{ "--d": 0 }}>
            <span className="cb-pin" style={{ "--p": 0 }} aria-hidden="true" />
            <span className="cb-label">find our door</span>
            <h2 className="cb-h">Come on by</h2>
            <p className="cb-p">{cafe.address}</p>
            <a className="cb-link" href={directionsHref} target="_blank" rel="noopener noreferrer">
              Get directions
              <ArrowIcon />
            </a>
          </article>

          {/* ---------- map ---------- */}
          <figure className="cb-card cb-map" style={{ "--d": 1 }}>
            <span className="cb-pin" style={{ "--p": 1, left: "18%" }} aria-hidden="true" />
            <span className="cb-label cb-label--deep">on the map</span>
            <div className="cb-frame">
              <iframe
                className="cb-map"
                title={`Map showing ${cafe.name}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <figcaption className="cb-map-cap">
              <span className="cb-map-cap-t">{MAP_CAPTION}</span>
              <a className="cb-btn cb-btn--ink" href={directionsHref} target="_blank" rel="noopener noreferrer">
                Open in Maps
                <ArrowIcon />
              </a>
            </figcaption>
          </figure>

          {/* ---------- call ---------- */}
          <article className="cb-card cb-call cb-card--kraft" style={{ "--d": 2 }}>
            <span className="cb-pin" style={{ "--p": 2, left: "30%" }} aria-hidden="true" />
            <span className="cb-phone-ico" aria-hidden="true">
              <PhoneIcon />
            </span>
            <span className="cb-label">ring us</span>
            <a className="cb-num" href={phoneHref}>
              {cafe.phone}
            </a>
          </article>

          {/* ---------- write ---------- */}
          <article className="cb-card cb-mail" style={{ "--d": 3 }}>
            <span className="cb-pin" style={{ "--p": 3, left: "70%" }} aria-hidden="true" />
            <span className="cb-label">or write to us</span>
            <div className="cb-env" aria-hidden="true">
              <span className="cb-letter" />
              <span className="cb-flap" />
              <span className="cb-seal-ink" />
            </div>
            <a className="cb-num" href={`mailto:${cafe.email}`} style={{ fontSize: 22, wordBreak: "break-all" }}>
              {cafe.email}
            </a>
          </article>

          {/* ---------- hours ---------- */}
          <article className="cb-card cb-hours" style={{ "--d": 4 }}>
            <span className="cb-pin" style={{ "--p": 4 }} aria-hidden="true" />
            <span className="cb-label cb-label--deep">open hours</span>
            <svg className="cb-clock" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="44" fill="#fffcf4" stroke="#2a2521" strokeWidth="2.6" />
              {TICKS.map((t, i) => (
                <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#2a2521" strokeWidth="2" strokeLinecap="round" />
              ))}
              <line className="cb-hr" x1="50" y1="50" x2="50" y2="28" stroke="#2a2521" strokeWidth="3.4" strokeLinecap="round" />
              <line className="cb-min" x1="50" y1="50" x2="50" y2="17" stroke="#2a2521" strokeWidth="2.2" strokeLinecap="round" />
              <line className="cb-sec" x1="50" y1="58" x2="50" y2="14" stroke="#b5462f" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="50" cy="50" r="3" fill="#2a2521" />
            </svg>
            <ul className="cb-hours-list">
              {timings.map((t) => (
                <li key={t.days}>
                  <span>{t.days}</span>
                  <span className="cb-dots" aria-hidden="true" />
                  <span className="cb-time">{t.time}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* ---------- note sheet ---------- */}
          <form
            className={`cb-card cb-sheet${sending ? " is-sending" : ""}`}
            style={{ "--d": 5 }}
            onSubmit={onSubmit}
          >
            <span className="cb-pin" style={{ "--p": 5, left: "50%" }} aria-hidden="true" />
            <div className="cb-sheet-grid">
              <div>
                <span className="cb-label">a little note</span>
                <h2 className="cb-sheet-title">
                  {SHEET_TITLE.split(" ").slice(0, -1).join(" ")} <em>{SHEET_TITLE.split(" ").slice(-1)}</em>
                </h2>
                <p className="cb-sheet-text">{SHEET_TEXT}</p>
              </div>

              <div>
                <label className="cb-field">
                  <span className="cb-lab">Your name</span>
                  <input
                    className="cb-input"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="e.g. Aisha"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="cb-field">
                  <span className="cb-lab">Your note</span>
                  <textarea
                    className="cb-area"
                    name="message"
                    rows={4}
                    placeholder="Table for four on Friday evening? Any allergies we should know about?"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    required
                  />
                </label>

                <div className="cb-foot">
                  <button type="submit" className="cb-btn" disabled={!note.trim() || sending}>
                    {sending ? SENT_LABEL : SEND_LABEL}
                    <ArrowIcon />
                  </button>
                  <span className="cb-fine">{SHEET_FINE}</span>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}