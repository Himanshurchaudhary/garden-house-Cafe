import { useState } from "react";
import { menu, categories } from "../data/menu.js";

/* ---------- Edit these for your cafe ---------- */
const KICKER = "what shall we pour today?";
const TITLE_A = "Our";
const TITLE_HL = "menu";
const SUB = "Speciality coffee, chai, crispy bites and slow-afternoon desserts, made fresh in Dubai.";
const CURRENCY = "AED";
const SEARCH_PLACEHOLDER = "search for a favourite...";
const EMPTY_TITLE = "Nothing matches that yet";
const EMPTY_TEXT = "Try another word, or clear the filters to see the whole menu.";
const FOOT_NOTE = "All prices in AED.";

/* Each card is pinned at a slightly different angle */
const TILTS = ["-1.6deg", "1.2deg", "-0.8deg", "1.8deg", "-1.1deg"];

/* Hand-drawn wobble loop around the plate (circle) */
const RING_PATH =
  "M50 3 C 80 2, 97 22, 97 50 C 97 79, 79 97, 50 97 C 21 97, 3 78, 3 50 C 3 22, 22 3, 54 3";

/* Hand-drawn loop around the price */
const LOOP_PATH =
  "M50 3 C 82 2, 98 10, 97 21 C 96 33, 70 38, 46 37 C 20 36, 3 30, 4 19 C 5 8, 26 3, 56 4";

/* ---------- CSS (Garden House Cafe, handmade menu page) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.gm {
  --gm-sage: #7e9477;
  --gm-sage-soft: #b9c9b0;
  --gm-deep: #4d5f47;
  --gm-ink: #2a2521;
  --gm-cream: #f6f1e4;
  --gm-paper: #fffcf4;
  --gm-kraft: #f3e7cf;
  --gm-gold: #e6cd8c;
  --gm-tape: rgba(230, 205, 140, 0.85);
  --gm-plate: 120px;

  position: relative;
  overflow-x: hidden;
  color: var(--gm-ink);
  background: var(--gm-cream);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.gm *, .gm *::before, .gm *::after { box-sizing: border-box; }
.gm-wrap { position: relative; z-index: 2; max-width: 1160px; margin: 0 auto; padding: 0 24px; }

/* paper grain used on the header and body */
.gm-grain::before {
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

/* ---------- Background decor ---------- */
.gm-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 0; }
.gm-orb {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.09);
  animation: gm-spin 70s linear infinite;
}
.gm-orb-a { width: 440px; height: 420px; left: -200px; top: 40px; }
.gm-orb-b {
  width: 300px; height: 300px; right: -130px; bottom: 40px;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); animation-direction: reverse;
}
.gm-stain {
  position: absolute;
  top: 12%;
  right: 6%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 14px solid rgba(120, 90, 50, 0.05);
}
@keyframes gm-spin { to { transform: rotate(360deg); } }

.gm-doodle {
  position: absolute;
  z-index: 1;
  fill: none;
  stroke: var(--gm-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.55;
  pointer-events: none;
}
.gm-leaf { width: 48px; height: 34px; animation: gm-sway 7s ease-in-out infinite; }
.gm-spark { width: 16px; height: 16px; stroke-width: 1.4; animation: gm-twinkle 3.2s ease-in-out infinite; }
@keyframes gm-sway {
  0%, 100% { transform: rotate(-20deg); }
  50% { transform: rotate(-10deg) translateY(-4px); }
}
@keyframes gm-twinkle {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.3); opacity: 0.9; }
}

/* ---------- Load-in reveal (one orchestrated moment) ---------- */
.gm-in {
  animation: gm-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) backwards;
  animation-delay: calc(var(--d, 0) * 150ms);
}
@keyframes gm-rise {
  from { opacity: 0; transform: translateY(20px) rotate(-0.8deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* ---------- Header ---------- */
.gm-head {
  position: relative;
  padding: 130px 0 110px;
  background: var(--gm-cream);
  overflow: hidden;
}
.gm-head-row {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
}
.gm-kicker {
  display: inline-block;
  margin: 0 0 6px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 40px;
  line-height: 1;
  color: var(--gm-sage);
  transform: rotate(-3deg);
}
.gm-title {
  position: relative;
  display: inline-block;
  margin: 0 0 22px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(3.6rem, 8.6vw, 7rem);
  line-height: 0.95;
  letter-spacing: -1.6px;
  color: var(--gm-ink);
}
.gm-title em {
  font-style: italic;
  font-weight: 500;
  color: var(--gm-deep);
}
.gm-hl {
  position: relative;
  display: inline-block;
  padding: 0 0.12em;
  background: linear-gradient(transparent 56%, rgba(230, 205, 140, 0.8) 56%, rgba(230, 205, 140, 0.8) 92%, transparent 92%);
  background-size: 0% 100%;
  background-repeat: no-repeat;
  animation: gm-hl 1s cubic-bezier(0.4, 0, 0.2, 1) 0.9s forwards;
}
@keyframes gm-hl { to { background-size: 100% 100%; } }

.gm-title-line {
  position: absolute;
  left: -2%;
  bottom: -14px;
  width: 104%;
  height: 12px;
  overflow: visible;
  pointer-events: none;
}
.gm-title-line path {
  fill: none;
  stroke: var(--gm-sage);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#gm-ink-wobble);
  animation: gm-draw 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.8s forwards;
}
@keyframes gm-draw { to { stroke-dashoffset: 0; } }

.gm-sub {
  display: block;
  max-width: 480px;
  margin: 0;
  font-family: "Dancing Script", cursive;
  font-size: 25px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--gm-deep);
  transform: rotate(-1deg);
}

/* header cup */
.gm-cup { width: 150px; flex: none; overflow: visible; }
.gm-cup-line {
  fill: none;
  stroke: var(--gm-ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  filter: url(#gm-ink-wobble);
  animation: gm-draw 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--d, 0) * 200ms + 400ms);
}
.gm-coffee {
  transform-box: fill-box;
  transform-origin: center;
  transform: scale(0);
  fill: var(--gm-deep);
  animation: gm-fill 1s cubic-bezier(0.3, 1, 0.4, 1) 1.5s forwards;
}
@keyframes gm-fill { to { transform: scale(1); } }
.gm-steam {
  fill: none;
  stroke: #c9a27e;
  stroke-width: 2.2;
  stroke-linecap: round;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: gm-steam 3.6s ease-in-out infinite;
  animation-delay: calc(var(--d, 0) * 0.7s + 2.2s);
}
@keyframes gm-steam {
  0% { opacity: 0; transform: translateY(6px); }
  30% { opacity: 0.9; }
  100% { opacity: 0; transform: translateY(-12px); }
}

/* ---------- Body ---------- */
.gm-body {
  position: relative;
  padding: 84px 0 120px;
  background-color: var(--gm-paper);
  background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 47px, rgba(77, 95, 71, 0.07) 48px);
}

/* category tabs: paper sticker pills */
.gm-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 16px;
  padding: 14px 6px 10px;
  margin-bottom: 30px;
}
.gm-tab {
  --t: -1deg;
  flex: none;
  padding: 11px 20px;
  border: 1.5px solid var(--gm-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--gm-cream);
  color: var(--gm-ink);
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 19px;
  line-height: 1;
  cursor: pointer;
  box-shadow: 3px 4px 0 var(--gm-ink);
  transform: rotate(var(--t));
  transition: transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1), background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.gm-tab:nth-child(even) { --t: 1.2deg; }
.gm-tab.on {
  background: var(--gm-sage);
  color: var(--gm-paper);
  transform: rotate(-2deg) translateY(-2px);
  box-shadow: 5px 6px 0 var(--gm-ink);
}
.gm-tab:focus-visible,
.gm-input:focus-visible,
.gm-switch input:focus-visible + .gm-track,
.gm-reset:focus-visible {
  outline: 2px solid var(--gm-sage);
  outline-offset: 4px;
}
@media (hover: hover) {
  .gm-tab:not(.on):hover { background: var(--gm-kraft); transform: rotate(1.5deg); }
}

/* tools: search, veg switch, count */
.gm-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px 34px;
  margin-bottom: 52px;
}
.gm-search {
  position: relative;
  flex: 1 1 260px;
  max-width: 440px;
}
.gm-search-ico {
  position: absolute;
  left: 2px;
  top: 50%;
  width: 20px;
  height: 20px;
  margin-top: -10px;
  fill: none;
  stroke: var(--gm-ink);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.7;
  pointer-events: none;
}
.gm-input {
  width: 100%;
  padding: 8px 6px 8px 34px;
  border: 0;
  border-bottom: 1.5px dashed var(--gm-ink);
  border-radius: 0;
  background: transparent;
  color: var(--gm-deep);
  font-family: "Dancing Script", cursive;
  font-weight: 600;
  font-size: 24px;
  line-height: 1.2;
  outline: none;
}
.gm-input::placeholder { color: rgba(42, 37, 33, 0.45); }

/* veg switch */
.gm-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 19px;
  user-select: none;
}
.gm-switch input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.gm-track {
  position: relative;
  width: 56px;
  height: 30px;
  border: 1.5px solid var(--gm-ink);
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: var(--gm-paper);
  box-shadow: 3px 3px 0 var(--gm-ink);
  transition: background 0.3s ease;
}
.gm-knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--gm-ink);
  border-radius: 50%;
  background: var(--gm-kraft);
  transition: transform 0.4s cubic-bezier(0.3, 1.7, 0.5, 1), background 0.3s ease;
}
.gm-switch input:checked + .gm-track { background: var(--gm-sage-soft); }
.gm-switch input:checked + .gm-track .gm-knob { transform: translateX(26px); background: var(--gm-deep); }

.gm-count {
  margin-left: auto;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 28px;
  color: var(--gm-deep);
  transform: rotate(-2deg);
}

/* ---------- Dish grid ---------- */
.gm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 84px 34px;
}

/* polaroid dish card, pinned with tape */
.gm-card {
  --tilt: -1deg;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  padding: calc(var(--gm-plate) / 2 + 22px) 22px 24px;
  text-align: center;
  background: var(--gm-paper);
  border-radius: 6px 8px 6px 7px;
  transform: perspective(900px) rotate(var(--tilt)) rotateX(var(--rx)) rotateY(var(--ry));
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.9) inset,
    0 2px 3px rgba(42, 37, 33, 0.12),
    0 22px 28px -20px rgba(42, 37, 33, 0.42);
  transition: transform 0.6s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.6s ease;
  will-change: transform;
  animation: gm-card-in 1s cubic-bezier(0.22, 0.9, 0.3, 1.1) backwards;
  animation-delay: calc(var(--i, 0) * 110ms + 150ms);
}
@keyframes gm-card-in {
  from { opacity: 0; transform: perspective(900px) translateY(-36px) rotate(calc(var(--tilt) - 7deg)) scale(0.97); }
  to { opacity: 1; transform: perspective(900px) translateY(0) rotate(var(--tilt)) scale(1); }
}

.gm-tape {
  position: absolute;
  z-index: 3;
  width: 80px;
  height: 24px;
  background: var(--gm-tape);
  box-shadow: 0 1px 2px rgba(42, 37, 33, 0.15);
  clip-path: polygon(4% 0, 97% 6%, 100% 92%, 3% 100%);
  transition: transform 0.6s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.gm-tape-l { left: -20px; top: 16px; transform: rotate(-38deg); }
.gm-tape-r { right: -22px; top: -4px; transform: rotate(34deg); background: rgba(126, 148, 119, 0.72); }

/* round plate on the top edge */
.gm-plate {
  position: absolute;
  top: calc(var(--gm-plate) / -2);
  left: 50%;
  width: var(--gm-plate);
  height: var(--gm-plate);
  transform: translateX(-50%);
}
.gm-plate-ring {
  position: absolute;
  inset: -12px;
  width: calc(100% + 24px);
  height: calc(100% + 24px);
  overflow: visible;
  transform-origin: center;
}
.gm-plate-ring path {
  fill: none;
  stroke: var(--gm-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#gm-ink-wobble);
  animation: gm-draw 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--i, 0) * 110ms + 700ms);
}
.gm-disc {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  border: 4px solid var(--gm-paper);
  border-radius: 50%;
  background: linear-gradient(160deg, #ebefe2, #d6e0cc);
  box-shadow: 0 12px 18px -10px rgba(42, 37, 33, 0.55);
}
.gm-disc::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.35), transparent 50%);
  pointer-events: none;
}
.gm-disc img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s cubic-bezier(0.3, 1, 0.4, 1);
}
.gm-emoji {
  display: block;
  font-size: calc(var(--gm-plate) * 0.46);
  line-height: 1;
  filter: drop-shadow(0 5px 0 rgba(42, 37, 33, 0.15));
  transition: transform 0.9s cubic-bezier(0.3, 1, 0.4, 1);
  animation: gm-bob 3.6s ease-in-out infinite;
  animation-delay: calc(var(--i, 0) * -0.7s);
}
@keyframes gm-bob {
  0%, 100% { transform: translateY(0) rotate(-4deg); }
  50% { transform: translateY(-6px) rotate(4deg); }
}
.gm-mug { width: 62%; height: auto; overflow: visible; transition: transform 0.9s cubic-bezier(0.3, 1, 0.4, 1); }
.gm-mug path, .gm-mug ellipse {
  stroke: var(--gm-ink);
  stroke-width: 3;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.gm-mug .gm-mug-body { fill: var(--gm-paper); }
.gm-mug .gm-mug-coffee { fill: var(--gm-deep); }

/* meta row: veg marker + category */
.gm-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 0 0 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(42, 37, 33, 0.6);
}
.gm-veg {
  position: relative;
  flex: none;
  width: 15px;
  height: 15px;
  box-sizing: border-box;
  border: 1.5px solid #5f7d4f;
  border-radius: 46% 54% 50% 50%;
}
.gm-veg::after {
  content: "";
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: #5f7d4f;
}
.gm-veg.non { border-color: #a4452e; }
.gm-veg.non::after { background: #a4452e; }

.gm-name {
  margin: 0 0 6px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 26px;
  line-height: 1.15;
  color: var(--gm-ink);
  text-wrap: balance;
}
.gm-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0 0 14px;
  min-height: 2.3em;
  font-family: "Dancing Script", cursive;
  font-weight: 600;
  font-size: 22px;
  line-height: 1.2;
  color: var(--gm-deep);
  text-wrap: balance;
}

/* price: hand-circled tag, the loop draws itself */
.gm-price {
  position: relative;
  display: inline-block;
  margin-top: auto;
  padding: 8px 20px 9px;
  font-family: "Montserrat", sans-serif;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.6px;
  line-height: 1;
  color: var(--gm-deep);
  transform: rotate(-2deg);
  transition: background 0.4s ease, color 0.4s ease, transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.gm-loop {
  position: absolute;
  left: -14px;
  top: -8px;
  width: calc(100% + 28px);
  height: calc(100% + 16px);
  overflow: visible;
  pointer-events: none;
}
.gm-loop path {
  fill: none;
  stroke: var(--gm-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#gm-ink-wobble);
  animation: gm-draw 1.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--i, 0) * 110ms + 1000ms);
}

@media (hover: hover) {
  .gm-card:hover {
    transform: perspective(900px) rotate(0deg) translateY(-8px) rotateX(var(--rx)) rotateY(var(--ry));
    box-shadow:
      0 2px 3px rgba(42, 37, 33, 0.12),
      0 36px 42px -22px rgba(42, 37, 33, 0.5);
  }
  .gm-card:hover .gm-disc img,
  .gm-card:hover .gm-emoji,
  .gm-card:hover .gm-mug { transform: scale(1.08) rotate(-2deg); }
  .gm-card:hover .gm-plate-ring { animation: gm-spin 14s linear infinite; }
  .gm-card:hover .gm-price { background: var(--gm-sage); color: var(--gm-paper); transform: rotate(0deg) scale(1.05); }
  .gm-card:hover .gm-tape-l { transform: rotate(-30deg) translateX(-4px); }
  .gm-card:hover .gm-tape-r { transform: rotate(26deg) translateX(4px); }
}
@keyframes gm-spin { to { transform: rotate(360deg); } }

/* empty state: a paper note */
.gm-empty {
  position: relative;
  max-width: 460px;
  margin: 30px auto 0;
  padding: 44px 32px 38px;
  text-align: center;
  background: var(--gm-paper);
  border-radius: 6px 8px 6px 7px;
  box-shadow: 0 2px 3px rgba(42, 37, 33, 0.12), 0 24px 30px -20px rgba(42, 37, 33, 0.45);
  transform: rotate(-1.4deg);
  animation: gm-card-in 0.9s cubic-bezier(0.22, 0.9, 0.3, 1.1) backwards;
  --tilt: -1.4deg;
}
.gm-empty .gm-tape { top: -13px; left: 50%; margin-left: -40px; width: 100px; height: 26px; transform: rotate(-4deg); }
.gm-empty h2 {
  margin: 8px 0 10px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 32px;
  line-height: 1.1;
}
.gm-empty p {
  margin: 0 0 24px;
  font-family: "Dancing Script", cursive;
  font-size: 23px;
  line-height: 1.3;
  color: var(--gm-deep);
}
.gm-reset {
  height: 52px;
  padding: 0 26px;
  border: 1.5px solid var(--gm-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--gm-sage);
  color: var(--gm-paper);
  font-family: "Montserrat", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  box-shadow: 4px 5px 0 var(--gm-ink);
  cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.3s ease, background 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.gm-reset:active { transform: translate(2px, 3px); box-shadow: 1px 1px 0 var(--gm-ink); }
@media (hover: hover) {
  .gm-reset:hover { background: var(--gm-deep); transform: translate(-1px, -2px) rotate(-1.5deg); box-shadow: 6px 8px 0 var(--gm-ink); }
}

.gm-foot {
  margin: 60px 0 0;
  text-align: center;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 17px;
  color: rgba(42, 37, 33, 0.6);
}

/* ---------- Tablet ---------- */
@media (max-width: 960px) {
  .gm-head { padding: 110px 0 96px; }
  .gm { --gm-plate: 108px; }
  .gm-cup { width: 130px; }
  .gm-grid { grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 80px 26px; }
  .gm-name { font-size: 24px; }
}

/* ---------- Mobile ---------- */
@media (max-width: 640px) {
  .gm { --gm-plate: 92px; }
  .gm-wrap { padding: 0 16px; }
  .gm-head { padding: 96px 0 84px; }
  .gm-head-row { flex-direction: column; align-items: flex-start; gap: 24px; }
  .gm-cup { display: none; }
  .gm-kicker { font-size: 32px; }
  .gm-title { font-size: 3.4rem; }
  .gm-sub { font-size: 22px; }
  .gm-body { padding: 64px 0 90px; }
  .gm-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    gap: 12px;
    padding: 14px 4px 14px;
    margin: 0 -4px 22px;
    scrollbar-width: none;
  }
  .gm-tabs::-webkit-scrollbar { display: none; }
  .gm-tab { font-size: 17px; padding: 10px 16px; }
  .gm-tools { gap: 18px; margin-bottom: 40px; }
  .gm-search { flex: 1 1 100%; max-width: none; }
  .gm-count { margin-left: 0; font-size: 24px; }
  .gm-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 66px 14px; }
  .gm-card { padding: calc(var(--gm-plate) / 2 + 14px) 12px 16px; }
  .gm-tape { width: 52px; height: 18px; }
  .gm-tape-l { left: -12px; top: 10px; }
  .gm-tape-r { right: -12px; top: -4px; }
  .gm-meta { font-size: 10px; margin-bottom: 8px; }
  .gm-veg { width: 13px; height: 13px; }
  .gm-name { font-size: 19px; margin-bottom: 4px; }
  .gm-desc { font-size: 17px; min-height: 2.3em; margin-bottom: 10px; }
  .gm-price { font-size: 13px; padding: 6px 14px 7px; }
  .gm-empty { padding: 36px 22px 30px; }
  .gm-foot { margin-top: 44px; }
}

@media (max-width: 380px) {
  .gm { --gm-plate: 80px; }
  .gm-wrap { padding: 0 12px; }
  .gm-grid { gap: 56px 10px; }
  .gm-card { padding-left: 8px; padding-right: 8px; }
  .gm-name { font-size: 17px; }
  .gm-desc { font-size: 15px; }
  .gm-price { font-size: 12px; padding: 5px 11px 6px; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .gm, .gm *, .gm *::before, .gm *::after {
    animation: none !important;
    transition: none !important;
  }
  .gm-in, .gm-card, .gm-empty { opacity: 1 !important; }
  .gm-hl { background-size: 100% 100% !important; }
  .gm-title-line path,
  .gm-cup-line,
  .gm-plate-ring path,
  .gm-loop path { stroke-dashoffset: 0 !important; }
  .gm-coffee { transform: scale(1) !important; }
  .gm-steam { display: none; }
}
`;

/* ---------- Small pieces ---------- */
const Leaf = ({ className }) => (
  <svg className={`gm-doodle ${className || ""}`} viewBox="0 0 60 40" aria-hidden="true">
    <path d="M4 34 C 16 6, 40 4, 56 10 C 46 30, 24 38, 4 34 Z" />
    <path d="M6 33 C 22 22, 36 16, 50 12" />
  </svg>
);

const Spark = ({ className }) => (
  <svg className={`gm-doodle ${className || ""}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
  </svg>
);

const SearchIcon = () => (
  <svg className="gm-search-ico" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l5 5" />
  </svg>
);

/* Fallback art when a dish has no photo or emoji */
function MugArt() {
  return (
    <svg className="gm-mug" viewBox="0 0 140 124" aria-hidden="true">
      <ellipse cx="65" cy="113" rx="50" ry="7" className="gm-mug-body" />
      <path d="M100 62 H110 C124 62 124 90 108 90 H98" className="gm-mug-body" />
      <path d="M28 56 H102 V76 C102 97 86 108 65 108 C44 108 28 97 28 76 Z" className="gm-mug-body" />
      <ellipse cx="65" cy="56" rx="37" ry="6" className="gm-mug-coffee" />
    </svg>
  );
}

/* Photo if it loads, otherwise emoji, otherwise the mug drawing */
function PlateArt({ item }) {
  const [failed, setFailed] = useState(false);
  const src = item.image || item.img;

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={item.name}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }

  if (item.emoji) {
    return (
      <span className="gm-emoji" role="img" aria-label={item.name}>
        {item.emoji}
      </span>
    );
  }

  return <MugArt />;
}

/* Cursor tilt for each dish card */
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

function MenuCard({ item, index }) {
  const desc = item.desc || item.description;
  const price = typeof item.price === "number" ? `${CURRENCY} ${item.price}` : item.price;

  return (
    <article
      className="gm-card"
      style={{ "--tilt": TILTS[index % TILTS.length], "--i": index }}
      onMouseMove={tiltEl}
      onMouseLeave={resetEl}
    >
      <span className="gm-tape gm-tape-l" aria-hidden="true" />
      <span className="gm-tape gm-tape-r" aria-hidden="true" />

      <div className="gm-plate">
        <svg className="gm-plate-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d={RING_PATH} />
        </svg>
        <span className="gm-disc">
          <PlateArt item={item} />
        </span>
      </div>

      <div className="gm-meta">
        <span
          className={`gm-veg${item.veg ? "" : " non"}`}
          role="img"
          aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
        />
        {item.category && <span>{item.category}</span>}
      </div>

      <h3 className="gm-name">{item.name}</h3>
      {desc && <p className="gm-desc">{desc}</p>}

      {price && (
        <span className="gm-price" style={{ "--i": index }}>
          <svg className="gm-loop" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d={LOOP_PATH} />
          </svg>
          {price}
        </span>
      )}
    </article>
  );
}

/* ---------- Page ---------- */
export default function Menu() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  const q = query.trim().toLowerCase();
  const filtered = menu.filter((item) => {
    const matchCat = active === "All" || item.category === active;
    const matchSearch = item.name.toLowerCase().includes(q);
    const matchVeg = !vegOnly || item.veg;
    return matchCat && matchSearch && matchVeg;
  });

  const clearFilters = () => {
    setActive("All");
    setQuery("");
    setVegOnly(false);
  };

  return (
    <main className="gm">
      <style>{css}</style>

      {/* Ink-wobble filter shared by the hand-drawn lines */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="gm-ink-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="31" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* ---------- header ---------- */}
      <header className="gm-head gm-grain">
        <div className="gm-bg" aria-hidden="true">
          <span className="gm-orb gm-orb-a" />
          <span className="gm-orb gm-orb-b" />
          <span className="gm-stain" />
        </div>
        <Leaf className="gm-leaf" style={{ right: "7%", top: "16%" }} />
        <Spark className="gm-spark" style={{ left: "6%", top: "70%" }} />

        <div className="gm-wrap gm-head-row">
          <div>
            <span className="gm-kicker gm-in" style={{ "--d": 0 }}>
              {KICKER}
            </span>
            <h1 className="gm-title gm-in" style={{ "--d": 1 }}>
              {TITLE_A} <span className="gm-hl">{TITLE_HL}</span>
              <svg className="gm-title-line" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M3 8 C 60 2, 120 10, 180 5 S 270 7, 297 3" />
              </svg>
            </h1>
            <p className="gm-sub gm-in" style={{ "--d": 2 }}>
              {SUB}
            </p>
          </div>

          <svg className="gm-cup gm-in" style={{ "--d": 3 }} viewBox="0 0 130 104" aria-hidden="true">
            <path className="gm-steam" pathLength="1" style={{ "--d": 0 }} d="M48 34 C 42 24, 54 18, 48 6" />
            <path className="gm-steam" pathLength="1" style={{ "--d": 1 }} d="M66 32 C 60 20, 72 14, 66 2" />
            <path className="gm-steam" pathLength="1" style={{ "--d": 2 }} d="M84 34 C 78 24, 90 18, 84 6" />
            <ellipse className="gm-coffee" cx="62" cy="44" rx="31" ry="5.5" />
            <path className="gm-cup-line" pathLength="1" style={{ "--d": 0 }} d="M30 44 H92 L86 80 Q84 92 72 92 H50 Q38 92 36 80 Z" />
            <path className="gm-cup-line" pathLength="1" style={{ "--d": 1 }} d="M92 54 Q114 52 112 68 Q110 80 88 78" />
            <path className="gm-cup-line" pathLength="1" style={{ "--d": 2 }} d="M14 98 Q60 106 108 98" />
          </svg>
        </div>
      </header>

      {/* ---------- filters + grid ---------- */}
      <section className="gm-body gm-grain" aria-label="Menu items">
        <div className="gm-wrap">
          <div className="gm-tabs" role="group" aria-label="Category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`gm-tab${active === c ? " on" : ""}`}
                aria-pressed={active === c}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="gm-tools">
            <div className="gm-search">
              <SearchIcon />
              <input
                className="gm-input"
                type="search"
                placeholder={SEARCH_PLACEHOLDER}
                aria-label="Search menu items"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <label className="gm-switch">
              <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
              <span className="gm-track" aria-hidden="true">
                <span className="gm-knob" />
              </span>
              Veg only
            </label>

            <span className="gm-count" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "item" : "items"}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="gm-empty" role="status">
              <span className="gm-tape" aria-hidden="true" />
              <h2>{EMPTY_TITLE}</h2>
              <p>{EMPTY_TEXT}</p>
              <button type="button" className="gm-reset" onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="gm-grid">
              {filtered.map((item, i) => (
                <MenuCard key={item.id} item={item} index={Math.min(i, 9)} />
              ))}
            </div>
          )}

          <p className="gm-foot">{FOOT_NOTE}</p>
        </div>
      </section>
    </main>
  );
}