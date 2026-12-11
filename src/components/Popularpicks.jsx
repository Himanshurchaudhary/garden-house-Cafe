import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { menu } from "../data/menu.js";
// Same file you import <OrderProvider> from in main.jsx (keep the exact same path + spelling)
import { useOrder } from "../pages/Ordernow.jsx";

/* Tilt angle per card, so each one looks pinned slightly differently */
const TILTS = ["-1.6deg", "1.2deg", "-0.8deg", "1.8deg", "-1.1deg"];

/* Hand-drawn wobble loop around the plate (circle) */
const RING_PATH =
  "M50 3 C 80 2, 97 22, 97 50 C 97 79, 79 97, 50 97 C 21 97, 3 78, 3 50 C 3 22, 22 3, 54 3";

/* Hand-drawn loop around the price */
const LOOP_PATH =
  "M50 3 C 82 2, 98 10, 97 21 C 96 33, 70 38, 46 37 C 20 36, 3 30, 4 19 C 5 8, 26 3, 56 4";

/* ---------- CSS (Garden House Cafe, animated handmade menu-card style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.gp {
  --gp-sage: #7e9477;
  --gp-sage-soft: #b9c9b0;
  --gp-deep: #4d5f47;
  --gp-ink: #2a2521;
  --gp-cream: #f6f1e4;
  --gp-paper: #fffcf4;
  --gp-gold: #e6cd8c;
  --gp-tape: rgba(230, 205, 140, 0.85);
  --gp-plate: 124px;
  --gp-gap: 38px;

  position: relative;
  overflow: hidden;
  padding: 110px 0 124px;
  background-color: var(--gp-cream);
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 39px,
    rgba(77, 95, 71, 0.06) 40px
  );
  color: var(--gp-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* paper grain */
.gp::before {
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

/* ---------- Floating blobs (slowly drifting warm light) ---------- */
.gp .gp-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.gp .gp-blob {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  filter: blur(40px);
  opacity: 0.55;
  animation: gp-blob 14s ease-in-out infinite;
}
.gp .gp-blob-a {
  width: 420px; height: 380px; left: -140px; top: 40px;
  background: radial-gradient(circle, rgba(126, 148, 119, 0.35), transparent 70%);
}
.gp .gp-blob-b {
  width: 380px; height: 340px; right: -120px; bottom: 40px;
  background: radial-gradient(circle, rgba(230, 205, 140, 0.35), transparent 70%);
  animation-delay: -6s;
}
.gp .gp-ring-bg {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.1);
  animation: gp-spin-slow 60s linear infinite;
}
.gp .gp-ring-a { width: 340px; height: 320px; left: -120px; top: 60px; }
.gp .gp-ring-b {
  width: 240px; height: 250px; right: -80px; bottom: 60px;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); animation-direction: reverse;
}
.gp .gp-stain {
  position: absolute;
  top: 16%;
  right: 4%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 14px solid rgba(120, 90, 50, 0.05);
}

/* SVG doodles */
.gp .gp-doodle {
  position: absolute;
  fill: none;
  stroke: var(--gp-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.55;
  pointer-events: none;
  z-index: 1;
}
.gp .gp-steam { width: 26px; height: 40px; left: 5%; top: 44%; animation: gp-wisp 5s ease-in-out infinite; }
.gp .gp-steam-2 { left: auto; right: 6%; top: 60%; animation-delay: 1.6s; }
.gp .gp-leaf { width: 46px; height: 32px; right: 9%; top: 7%; transform: rotate(-18deg); animation: gp-sway 7s ease-in-out infinite; }
.gp .gp-spark-doodle { width: 16px; height: 16px; left: 9%; top: 14%; stroke-width: 1.4; animation: gp-twinkle 3.2s ease-in-out infinite; }
.gp .gp-spark-doodle-2 { left: auto; right: 14%; top: 82%; width: 12px; height: 12px; animation-delay: 1.4s; }

@keyframes gp-wisp {
  0%, 100% { transform: translateY(0) rotate(-2deg); opacity: 0.35; }
  50% { transform: translateY(-10px) rotate(3deg); opacity: 0.7; }
}
@keyframes gp-sway {
  0%, 100% { transform: rotate(-18deg); }
  50% { transform: rotate(-8deg) translateY(-4px); }
}
@keyframes gp-twinkle {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.3); opacity: 0.9; }
}
@keyframes gp-blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(30px, -24px) scale(1.08); }
}
@keyframes gp-spin-slow { to { transform: rotate(360deg); } }

.gp .gp-wrap {
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  width: 100%;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ---------- Reveal states ---------- */
.gp:not(.is-in) .gp-rise,
.gp:not(.is-in) .gp-card,
.gp:not(.is-in) .gp-cta,
.gp:not(.is-in) .gp-marquee { opacity: 0; }

.gp.is-in .gp-rise {
  animation: gp-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) backwards;
  animation-delay: calc(var(--d, 0) * 150ms);
}
@keyframes gp-rise {
  from { opacity: 0; transform: translateY(18px) rotate(-0.8deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

.gp.is-in .gp-card {
  animation: gp-drop 1.1s cubic-bezier(0.22, 0.9, 0.3, 1.1) backwards;
  animation-delay: calc(var(--d, 0) * 140ms + 260ms);
}
@keyframes gp-drop {
  from { opacity: 0; transform: translateY(-40px) rotate(calc(var(--tilt) - 8deg)) scale(0.96); }
  to { opacity: 1; transform: translateY(0) rotate(var(--tilt)) scale(1); }
}

.gp.is-in .gp-marquee {
  animation: gp-slide 1.2s cubic-bezier(0.22, 0.7, 0.3, 1) backwards;
  animation-delay: 500ms;
}
@keyframes gp-slide {
  from { opacity: 0; transform: rotate(-3deg) translateX(-60px); }
  to { opacity: 1; transform: rotate(-1.6deg) translateX(0); }
}

.gp.is-in .gp-cta {
  animation: gp-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) backwards;
  animation-delay: 1000ms;
}

/* ---------- Heading ---------- */
.gp .gp-head {
  position: relative;
  text-align: center;
  margin-bottom: 64px;
}
.gp .gp-kicker {
  display: inline-block;
  margin: 0 0 4px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  color: var(--gp-sage);
  transform: rotate(-3deg);
}
.gp .gp-title {
  position: relative;
  display: inline-block;
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(2.2rem, 5.2vw, 4rem);
  line-height: 1.05;
  letter-spacing: -0.4px;
  color: var(--gp-ink);
}
.gp .gp-title em {
  font-style: italic;
  font-weight: 500;
  color: var(--gp-deep);
}
.gp .gp-title::after {
  content: "";
  position: absolute;
  left: -4%;
  right: -2%;
  bottom: -0.12em;
  height: 10px;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 10' preserveAspectRatio='none'><path d='M2 6 Q 75 1 150 5 T 298 4' stroke='%237e9477' stroke-width='3' fill='none' stroke-linecap='round'/></svg>") no-repeat center / 100% 100%;
  transform: scaleX(0);
  transform-origin: left center;
  opacity: 0.85;
}
.gp.is-in .gp-title::after {
  animation: gp-underline 1.1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: 700ms;
}
@keyframes gp-underline { to { transform: scaleX(1); } }

.gp .gp-sub {
  display: block;
  margin-top: 22px;
  font-family: "Dancing Script", cursive;
  font-size: 22px;
  font-weight: 600;
  color: var(--gp-deep);
  transform: rotate(-1.5deg);
}

/* ---------- Marquee strip ---------- */
.gp .gp-marquee {
  position: relative;
  margin: 0 -40px 80px;
  padding: 14px 0;
  overflow: hidden;
  background: var(--gp-sage);
  color: var(--gp-paper);
  transform: rotate(-1.6deg);
  box-shadow: 0 10px 20px -14px rgba(42, 37, 33, 0.55);
  border-top: 2px solid var(--gp-ink);
  border-bottom: 2px solid var(--gp-ink);
}
.gp .gp-track {
  display: flex;
  width: max-content;
  animation: gp-marquee 28s linear infinite;
}
.gp .gp-marquee:hover .gp-track { animation-play-state: paused; }
.gp .gp-track-item {
  display: inline-flex;
  align-items: center;
  gap: 22px;
  padding-right: 22px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 600;
  font-size: 22px;
  letter-spacing: 0.3px;
  white-space: nowrap;
}
.gp .gp-track-item i {
  font-style: normal;
  color: var(--gp-gold);
  font-size: 16px;
}
@keyframes gp-marquee { to { transform: translateX(-50%); } }

/* ---------- Grid ---------- */
.gp .gp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 84px var(--gp-gap);
  perspective: 1200px;
}

/* ---------- Card: polaroid pinned with tape, tilts toward the cursor ---------- */
.gp .gp-card {
  --tilt: -1.4deg;
  --rx: 0deg;
  --ry: 0deg;
  --lift: 0px;
  --k: 1;
  --mx: 50%;
  --my: 50%;
  position: relative;
  box-sizing: border-box;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: calc(var(--gp-plate) / 2 + 22px) 22px 24px;
  text-align: center;
  background: var(--gp-paper);
  border-radius: 6px 8px 6px 7px;
  transform:
    perspective(900px)
    rotate(calc(var(--tilt) * var(--k)))
    rotateX(var(--rx))
    rotateY(var(--ry))
    translateY(var(--lift));
  transform-style: preserve-3d;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.9) inset,
    0 2px 3px rgba(42, 37, 33, 0.12),
    0 22px 28px -20px rgba(42, 37, 33, 0.4);
  transition: transform 0.5s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.5s ease;
  will-change: transform;
}

/* soft light that follows the cursor across the card */
.gp .gp-card::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(circle at var(--mx) var(--my), rgba(255, 255, 255, 0.55), transparent 55%);
  transition: opacity 0.4s ease;
  z-index: 4;
}

@media (hover: hover) {
  .gp .gp-card:hover {
    --k: 0.2;
    --lift: -10px;
    box-shadow:
      0 2px 3px rgba(42, 37, 33, 0.12),
      0 40px 44px -22px rgba(42, 37, 33, 0.55);
  }
  .gp .gp-card:hover::before { opacity: 1; }
  .gp .gp-card:hover .gp-disc img,
  .gp .gp-card:hover .gp-emoji { transform: scale(1.1) rotate(-2deg); }
  .gp .gp-card:hover .gp-ring { animation: gp-spin 14s linear infinite; }
  .gp .gp-card:hover .gp-no { transform: rotate(4deg) scale(1.15); color: var(--gp-deep); }
  .gp .gp-card:hover .gp-spark-dot { animation: gp-spark-pop 1s ease-out forwards; }
  .gp .gp-card:hover .gp-shine::after { animation: gp-shine 1s ease forwards; }
}

/* washi tape pieces */
.gp .gp-tape {
  position: absolute;
  z-index: 3;
  width: 80px;
  height: 24px;
  background: var(--gp-tape);
  box-shadow: 0 1px 2px rgba(42, 37, 33, 0.15);
  clip-path: polygon(4% 0, 97% 6%, 100% 92%, 3% 100%);
  transition: transform 0.6s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.gp .gp-tape-l { left: -20px; top: 16px; transform: rotate(-38deg); }
.gp .gp-tape-r { right: -22px; top: -4px; transform: rotate(34deg); background: rgba(126, 148, 119, 0.72); }
.gp .gp-card:hover .gp-tape-l { transform: rotate(-30deg) translateX(-4px); }
.gp .gp-card:hover .gp-tape-r { transform: rotate(26deg) translateX(4px); }

/* corner number */
.gp .gp-no {
  position: absolute;
  top: 12px;
  right: 16px;
  z-index: 2;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 22px;
  line-height: 1;
  color: rgba(77, 95, 71, 0.5);
  transform: rotate(-6deg);
  transition: transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1), color 0.3s ease;
}

/* Sparkles that burst out of the plate on hover */
.gp .gp-sparks {
  position: absolute;
  top: calc(var(--gp-plate) / -2);
  left: 50%;
  width: var(--gp-plate);
  height: var(--gp-plate);
  transform: translateX(-50%);
  pointer-events: none;
  z-index: 3;
}
.gp .gp-spark-dot {
  position: absolute;
  width: 14px;
  height: 14px;
  background: var(--gp-gold);
  clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
  opacity: 0;
}
.gp .gp-spark-dot:nth-child(1) { top: -6px; left: 10%; animation-delay: 0s; }
.gp .gp-spark-dot:nth-child(2) { top: 6%; right: -8px; animation-delay: 0.12s; width: 10px; height: 10px; }
.gp .gp-spark-dot:nth-child(3) { bottom: 4%; left: -6px; animation-delay: 0.22s; width: 12px; height: 12px; }
.gp .gp-spark-dot:nth-child(4) { bottom: -6px; right: 14%; animation-delay: 0.3s; }
@keyframes gp-spark-pop {
  0% { transform: scale(0) rotate(0deg); opacity: 0; }
  35% { transform: scale(1.2) rotate(45deg); opacity: 1; }
  100% { transform: scale(0) rotate(120deg); opacity: 0; }
}

/* Plate: photo or emoji on the top edge of the card */
.gp .gp-plate {
  position: absolute;
  top: calc(var(--gp-plate) / -2);
  left: 50%;
  width: var(--gp-plate);
  height: var(--gp-plate);
  transform: translateX(-50%);
}
.gp .gp-ring {
  position: absolute;
  inset: -12px;
  width: calc(100% + 24px);
  height: calc(100% + 24px);
  overflow: visible;
  transform-origin: center;
}
.gp .gp-ring path {
  fill: none;
  stroke: var(--gp-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#gp-ink-wobble);
}
.gp.is-in .gp-ring path {
  animation: gp-draw 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--d, 0) * 140ms + 700ms);
}
@keyframes gp-draw { to { stroke-dashoffset: 0; } }
@keyframes gp-spin { to { transform: rotate(360deg); } }

.gp .gp-disc {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  border: 4px solid var(--gp-paper);
  border-radius: 50%;
  background: linear-gradient(160deg, #ebefe2, #d6e0cc);
  box-shadow: 0 12px 18px -10px rgba(42, 37, 33, 0.55);
}
.gp .gp-disc::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.35), transparent 50%);
  pointer-events: none;
}
.gp .gp-disc img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s cubic-bezier(0.3, 1, 0.4, 1);
}
.gp .gp-emoji {
  display: block;
  font-size: calc(var(--gp-plate) * 0.46);
  line-height: 1;
  filter: drop-shadow(0 5px 0 rgba(42, 37, 33, 0.15));
  transition: transform 0.9s cubic-bezier(0.3, 1, 0.4, 1);
  animation: gp-bob 3.6s ease-in-out infinite;
  animation-delay: calc(var(--d, 0) * -0.7s);
}
@keyframes gp-bob {
  0%, 100% { transform: translateY(0) rotate(-4deg); }
  50% { transform: translateY(-6px) rotate(4deg); }
}

/* Text */
.gp .gp-name {
  margin: 0 0 6px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 26px;
  line-height: 1.15;
  color: var(--gp-ink);
  text-wrap: balance;
}
.gp .gp-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0 0 12px;
  min-height: 2.3em;
  font-family: "Dancing Script", cursive;
  font-weight: 600;
  font-size: 23px;
  line-height: 1.15;
  color: var(--gp-deep);
  text-wrap: balance;
}

/* Veg marker and category */
.gp .gp-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 0 0 16px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(42, 37, 33, 0.6);
}
.gp .gp-veg {
  position: relative;
  flex: none;
  width: 15px;
  height: 15px;
  box-sizing: border-box;
  border: 1.5px solid #5f7d4f;
  border-radius: 46% 54% 50% 50%;
}
.gp .gp-veg::after {
  content: "";
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: #5f7d4f;
}
.gp .gp-veg.non { border-color: #a4452e; }
.gp .gp-veg.non::after { background: #a4452e; }

/* Price: hand-circled tag with a shine sweep on hover */
.gp .gp-price {
  position: relative;
  display: inline-block;
  margin-top: auto;
  padding: 8px 20px 9px;
  font-family: "Montserrat", sans-serif;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.6px;
  line-height: 1;
  color: var(--gp-deep);
  transform: rotate(-2deg);
  transition: color 0.4s ease, transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.gp .gp-card:hover .gp-price { color: var(--gp-ink); transform: rotate(0deg) scale(1.06); }
.gp .gp-loop {
  position: absolute;
  left: -14px;
  top: -8px;
  width: calc(100% + 28px);
  height: calc(100% + 16px);
  overflow: visible;
  pointer-events: none;
}
.gp .gp-loop path {
  fill: none;
  stroke: var(--gp-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#gp-ink-wobble);
}
.gp.is-in .gp-loop path {
  animation: gp-draw 1.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--d, 0) * 140ms + 1000ms);
}
.gp .gp-shine {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 999px;
  pointer-events: none;
}
.gp .gp-shine::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 60%;
  transform: translateX(-120%);
  background: linear-gradient(110deg, transparent, rgba(255, 252, 244, 0.75), transparent);
}
@keyframes gp-shine { to { transform: translateX(220%); } }

/* ---------- CTA buttons ---------- */
.gp .gp-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 22px;
  margin-top: 96px;
}
.gp .gp-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 56px;
  padding: 0 28px;
  border: 1.5px solid var(--gp-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--gp-paper);
  color: var(--gp-ink);
  font-family: "Montserrat", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 4px 5px 0 var(--gp-ink);
  transition: transform 0.35s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.35s ease, background 0.3s ease, color 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.gp .gp-btn.solid {
  background: var(--gp-sage);
  color: var(--gp-paper);
}
.gp .gp-btn svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.gp .gp-btn:focus-visible {
  outline: 2px solid var(--gp-sage);
  outline-offset: 4px;
}
.gp .gp-btn:active {
  transform: translate(2px, 3px);
  box-shadow: 1px 1px 0 var(--gp-ink);
}
@media (hover: hover) {
  .gp .gp-btn:hover {
    transform: translate(-1px, -2px) rotate(-1.5deg);
    box-shadow: 6px 8px 0 var(--gp-ink);
  }
  .gp .gp-btn.solid:hover { background: var(--gp-deep); }
  .gp .gp-btn:hover svg { transform: translateX(4px) rotate(-6deg); }
}

/* ---------- Tablet ---------- */
@media (max-width: 991px) {
  .gp {
    --gp-plate: 108px;
    --gp-gap: 28px;
  }
  .gp .gp-grid { gap: 76px 26px; }
  .gp .gp-doodle { display: none; }
  .gp .gp-name { font-size: 23px; }
  .gp .gp-desc { font-size: 21px; }
  .gp .gp-track-item { font-size: 19px; }
}

/* ---------- Mobile: 2 columns ---------- */
@media (max-width: 680px) {
  .gp {
    --gp-plate: 96px;
    --gp-gap: 18px;
    padding: 76px 0 84px;
  }
  .gp .gp-wrap { padding: 0 14px; }
  .gp .gp-head { margin-bottom: 52px; }
  .gp .gp-kicker { font-size: 30px; }
  .gp .gp-sub { font-size: 19px; margin-top: 16px; }
  .gp .gp-marquee { margin: 0 -20px 64px; }
  .gp .gp-track-item { font-size: 16px; gap: 14px; padding-right: 14px; }
  .gp .gp-track-item i { font-size: 12px; }
  .gp .gp-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 72px 16px;
  }
  .gp .gp-card {
    padding: calc(var(--gp-plate) / 2 + 14px) 12px 16px;
    border-radius: 6px;
  }
  .gp .gp-tape { width: 52px; height: 18px; }
  .gp .gp-tape-l { left: -12px; top: 10px; }
  .gp .gp-tape-r { right: -12px; top: -4px; }
  .gp .gp-no { top: 8px; right: 10px; font-size: 18px; }
  .gp .gp-name { font-size: 19px; margin-bottom: 4px; }
  .gp .gp-desc { font-size: 17px; min-height: 2.3em; margin-bottom: 8px; }
  .gp .gp-meta { font-size: 10px; margin-bottom: 12px; }
  .gp .gp-veg { width: 13px; height: 13px; }
  .gp .gp-price { font-size: 13px; padding: 6px 14px 7px; }
  .gp .gp-disc { border-width: 3px; }
  .gp .gp-cta { margin-top: 64px; gap: 14px; }
  .gp .gp-btn { height: 50px; padding: 0 20px; font-size: 12px; }
  .gp .gp-spark-dot { width: 10px; height: 10px; }
}

/* ---------- Small phones ---------- */
@media (max-width: 360px) {
  .gp { --gp-plate: 84px; --gp-gap: 12px; }
  .gp .gp-wrap { padding: 0 10px; }
  .gp .gp-card { padding-left: 8px; padding-right: 8px; }
  .gp .gp-name { font-size: 17px; }
  .gp .gp-desc { font-size: 15px; }
  .gp .gp-price { font-size: 12px; padding: 5px 11px 6px; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .gp *, .gp *::before, .gp *::after {
    animation: none !important;
    transition: none !important;
  }
  .gp .gp-rise, .gp .gp-card, .gp .gp-cta, .gp .gp-marquee { opacity: 1 !important; }
  .gp .gp-ring path,
  .gp .gp-loop path { stroke-dashoffset: 0 !important; }
  .gp .gp-title::after { transform: scaleX(1) !important; }
}
`;

/* ---------- Doodles (inline SVG) ---------- */
const Steam = ({ className }) => (
  <svg className={`gp-doodle ${className || ""}`} viewBox="0 0 40 60" aria-hidden="true">
    <path d="M10 56 C 4 44, 18 36, 10 24 S 4 10, 14 4" />
    <path d="M24 58 C 18 46, 32 38, 24 26 S 18 12, 28 6" />
  </svg>
);

const Leaf = ({ className }) => (
  <svg className={`gp-doodle ${className || ""}`} viewBox="0 0 60 40" aria-hidden="true">
    <path d="M4 34 C 16 6, 40 4, 56 10 C 46 30, 24 38, 4 34 Z" />
    <path d="M6 33 C 22 22, 36 16, 50 12" />
  </svg>
);

const Spark = ({ className }) => (
  <svg className={`gp-doodle ${className || ""}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

/* Photo if it loads, otherwise the emoji (so a missing file never shows a broken image) */
function PlateArt({ item, index }) {
  const [failed, setFailed] = useState(false);

  if (item.image && !failed) {
    return (
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className="gp-emoji" role="img" aria-label={item.name} style={{ "--d": index }}>
      {item.emoji}
    </span>
  );
}

/* Cursor tilt: the card leans toward the pointer and the light follows it */
function tiltCard(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${((0.5 - y) * 8).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
  el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
}

function resetCard(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

export default function PopularPicks() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const { openOrder } = useOrder();

  // Items marked `popular: true` in data/menu.js
  const items = menu.filter((m) => m.popular);

  // Start the reveal animations as soon as the section scrolls into view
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

  if (items.length === 0) return null;

  // Doubled list so the marquee loops seamlessly
  const marqueeItems = [...items, ...items];

  return (
    <section ref={ref} className={`gp${seen ? " is-in" : ""}`} aria-labelledby="gp-title">
      <style>{css}</style>

      {/* Ink-wobble filter for the hand-drawn rings and loops */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="gp-ink-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="gp-bg" aria-hidden="true">
        <span className="gp-blob gp-blob-a" />
        <span className="gp-blob gp-blob-b" />
        <span className="gp-ring-bg gp-ring-a" />
        <span className="gp-ring-bg gp-ring-b" />
        <span className="gp-stain" />
      </div>

      <Steam className="gp-steam" />
      <Steam className="gp-steam-2" />
      <Leaf className="gp-leaf" />
      <Spark className="gp-spark-doodle" />
      <Spark className="gp-spark-doodle gp-spark-doodle-2" />

      <div className="gp-wrap">
        <div className="gp-head">
          <span className="gp-kicker gp-rise" style={{ "--d": 0 }}>
            tried, loved, ordered again
          </span>
          <h2 id="gp-title" className="gp-title gp-rise" style={{ "--d": 1 }}>
            Our Popular <em>Picks</em>
          </h2>
          <span className="gp-sub gp-rise" style={{ "--d": 2 }}>
            customers ke favourite, bar bar order hone wale items
          </span>
        </div>

        {/* Scrolling strip of popular item names */}
        <div className="gp-marquee gp-rise-marquee" aria-hidden="true">
          <div className="gp-track">
            {marqueeItems.map((m, i) => (
              <span className="gp-track-item" key={`${m.id}-${i}`}>
                {m.name}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        <div className="gp-grid">
          {items.map((item, i) => (
            <article
              className="gp-card"
              key={item.id}
              style={{ "--tilt": TILTS[i % TILTS.length], "--d": i }}
              onMouseMove={tiltCard}
              onMouseLeave={resetCard}
            >
              <span className="gp-tape gp-tape-l" aria-hidden="true" />
              <span className="gp-tape gp-tape-r" aria-hidden="true" />
              <span className="gp-no" aria-hidden="true">
                #{String(i + 1).padStart(2, "0")}
              </span>

              <div className="gp-plate">
                <span className="gp-sparks" aria-hidden="true">
                  <span className="gp-spark-dot" />
                  <span className="gp-spark-dot" />
                  <span className="gp-spark-dot" />
                  <span className="gp-spark-dot" />
                </span>

                <svg className="gp-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d={RING_PATH} />
                </svg>

                <span className="gp-disc">
                  <PlateArt item={item} index={i} />
                </span>
              </div>

              <h3 className="gp-name">{item.name}</h3>
              <p className="gp-desc">{item.desc}</p>

              <div className="gp-meta">
                <span
                  className={`gp-veg${item.veg ? "" : " non"}`}
                  role="img"
                  aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
                />
                <span>{item.category}</span>
              </div>

              <span className="gp-price" style={{ "--d": i }}>
                <svg className="gp-loop" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d={LOOP_PATH} />
                </svg>
                <span className="gp-shine" aria-hidden="true" />
                AED {item.price}
              </span>
            </article>
          ))}
        </div>

        <div className="gp-cta gp-rise" style={{ "--d": 4 }}>
          <Link to="/menu" className="gp-btn">
            Full Menu Dekho
            <ArrowIcon />
          </Link>
          <button type="button" className="gp-btn solid" onClick={() => openOrder()} aria-haspopup="dialog">
            Order Now
            <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}