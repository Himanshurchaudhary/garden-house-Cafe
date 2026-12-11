import { useEffect, useRef, useState } from "react";

/* ---------- Edit these for your cafe ---------- */
// Replace with your real WhatsApp number: country code + number, no "+", no spaces.
const WHATSAPP_NUMBER = "971582835070";

const KICKER = "table for two? or ten?";
const TITLE_A = "Save a";
const TITLE_HL = "seat";
const TITLE_B = "We'll handle the coffee.";
const INTRO =
  "Tell us how many of you are coming and when. One tap opens WhatsApp with your message already written. Just hit send.";
const ASIDE = ["no calls,", "no forms."];
const LOCATION = "Dubai, United Arab Emirates";

const MIN_GUESTS = 1;
const MAX_GUESTS = 12;

const WHEN_OPTIONS = [
  { id: "today", label: "Today", phrase: "today" },
  { id: "tomorrow", label: "Tomorrow", phrase: "tomorrow" },
  { id: "weekend", label: "This weekend", phrase: "this weekend" },
];

/* ---------- CSS (Garden House Cafe, reservation card style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.gr {
  --gr-sage: #7e9477;
  --gr-sage-soft: #b9c9b0;
  --gr-deep: #4d5f47;
  --gr-ink: #2a2521;
  --gr-cream: #f6f1e4;
  --gr-paper: #fffcf4;
  --gr-kraft: #f3e7cf;
  --gr-gold: #e6cd8c;
  --gr-tape: rgba(230, 205, 140, 0.85);
  --gr-wa: #4d7a52;

  position: relative;
  overflow: hidden;
  padding: 120px 0 130px;
  background-color: var(--gr-cream);
  color: var(--gr-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* paper grain */
.gr::before {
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
.gr .gr-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.gr .gr-ring {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.09);
  animation: gr-spin 70s linear infinite;
}
.gr .gr-ring-a { width: 420px; height: 400px; left: -200px; top: 40px; }
.gr .gr-ring-b {
  width: 300px; height: 300px; right: -130px; bottom: 40px;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); animation-direction: reverse;
}
.gr .gr-stain {
  position: absolute;
  top: 12%;
  left: 48%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 14px solid rgba(120, 90, 50, 0.05);
}
@keyframes gr-spin { to { transform: rotate(360deg); } }

.gr .gr-doodle {
  position: absolute;
  fill: none;
  stroke: var(--gr-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.55;
  pointer-events: none;
  z-index: 1;
}
.gr .gr-leaf { width: 48px; height: 34px; left: 5%; bottom: 12%; transform: rotate(-20deg); animation: gr-sway 7s ease-in-out infinite; }
.gr .gr-spark { width: 16px; height: 16px; right: 6%; top: 12%; stroke-width: 1.4; animation: gr-twinkle 3.2s ease-in-out infinite; }
.gr .gr-spark-2 { left: 44%; top: 8%; width: 12px; height: 12px; animation-delay: 1.4s; }
@keyframes gr-sway {
  0%, 100% { transform: rotate(-20deg); }
  50% { transform: rotate(-10deg) translateY(-4px); }
}
@keyframes gr-twinkle {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.3); opacity: 0.9; }
}

.gr .gr-wrap {
  position: relative;
  z-index: 2;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}
.gr .gr-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 80px;
  align-items: center;
}

/* ---------- Reveal ---------- */
.gr:not(.is-in) .gr-rise,
.gr:not(.is-in) .gr-card { opacity: 0; }

.gr.is-in .gr-rise {
  animation: gr-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) both;
  animation-delay: calc(var(--d, 0) * 150ms);
}
@keyframes gr-rise {
  from { opacity: 0; transform: translateY(18px) rotate(-0.8deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* transform animations use "backwards" so hover transforms keep working afterwards */
.gr.is-in .gr-card {
  animation: gr-card-in 1.2s cubic-bezier(0.22, 0.9, 0.3, 1.05) 0.3s backwards;
}
@keyframes gr-card-in {
  from { opacity: 0; transform: perspective(1000px) translateY(50px) rotate(-5deg) scale(0.97); }
  to { opacity: 1; transform: perspective(1000px) translateY(0) rotate(var(--card-tilt)) scale(1); }
}

/* ---------- Left: heading ---------- */
.gr .gr-kicker {
  display: inline-block;
  margin: 0 0 4px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  color: var(--gr-sage);
  transform: rotate(-3deg);
}
.gr .gr-title {
  margin: 0 0 22px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(2.6rem, 5.4vw, 4.2rem);
  line-height: 1.02;
  letter-spacing: -0.5px;
  color: var(--gr-ink);
}
.gr .gr-title-line {
  display: block;
}
.gr .gr-title-line--2 {
  font-style: italic;
  font-weight: 500;
  color: var(--gr-deep);
}
/* highlighter swipe behind "seat" */
.gr .gr-hl {
  position: relative;
  display: inline-block;
  padding: 0 0.12em;
  background: linear-gradient(transparent 56%, rgba(230, 205, 140, 0.8) 56%, rgba(230, 205, 140, 0.8) 92%, transparent 92%);
  background-size: 0% 100%;
  background-repeat: no-repeat;
}
.gr.is-in .gr-hl {
  animation: gr-hl 1s cubic-bezier(0.4, 0, 0.2, 1) 0.8s forwards;
}
@keyframes gr-hl { to { background-size: 100% 100%; } }

.gr .gr-text {
  max-width: 440px;
  margin: 0 0 30px;
  font-size: 17px;
  line-height: 1.8;
  color: #4a4039;
}

/* hand-drawn location badge + aside */
.gr .gr-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 26px;
}
.gr .gr-aside {
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 28px;
  line-height: 1.05;
  color: var(--gr-deep);
  transform: rotate(-3deg);
}
.gr .gr-aside span { display: block; }
.gr .gr-loc {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1.5px solid var(--gr-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--gr-paper);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gr-ink);
  box-shadow: 3px 4px 0 var(--gr-ink);
}
.gr .gr-loc svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- Right: reservation card ---------- */
.gr .gr-card {
  --card-tilt: -1.2deg;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 84px;
  background: var(--gr-paper);
  border-radius: 6px 8px 6px 7px;
  transform: perspective(1000px) rotate(var(--card-tilt)) rotateX(var(--rx)) rotateY(var(--ry));
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.9) inset,
    0 2px 3px rgba(42, 37, 33, 0.12),
    0 36px 44px -26px rgba(42, 37, 33, 0.5);
  transition: transform 0.5s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.5s ease;
  will-change: transform;
}
/* perforated inner border */
.gr .gr-card::before {
  content: "";
  position: absolute;
  inset: 12px 12px 12px 12px;
  border: 1px dashed rgba(126, 148, 119, 0.4);
  border-radius: 4px;
  pointer-events: none;
  z-index: 1;
}

.gr .gr-tape {
  position: absolute;
  z-index: 4;
  width: 112px;
  height: 26px;
  background: var(--gr-tape);
  box-shadow: 0 1px 2px rgba(42, 37, 33, 0.15);
  clip-path: polygon(4% 0, 97% 6%, 100% 92%, 3% 100%);
}
.gr .gr-tape-l { left: 50%; top: -12px; transform: translateX(-50%) rotate(-3deg); }

.gr .gr-main {
  position: relative;
  z-index: 2;
  padding: 50px 40px 40px 42px;
}

.gr .gr-label {
  display: block;
  margin: 0 0 12px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 20px;
  color: var(--gr-deep);
}

.gr .gr-field { margin-bottom: 26px; }

/* guest counter: a hand-cut round stepper */
.gr .gr-step { display: flex; align-items: center; gap: 14px; }
.gr .gr-btn {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  padding: 0;
  border: 1.5px solid var(--gr-ink);
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: var(--gr-paper);
  color: var(--gr-ink);
  font-family: "Cormorant Garamond", serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  box-shadow: 3px 4px 0 var(--gr-ink);
  transition: transform 0.25s cubic-bezier(0.3, 1.6, 0.5, 1), box-shadow 0.25s ease, background 0.25s ease;
  -webkit-tap-highlight-color: transparent;
}
.gr .gr-btn:active:not(:disabled) { transform: translate(2px, 3px); box-shadow: 1px 1px 0 var(--gr-ink); }
.gr .gr-btn:disabled { opacity: 0.35; cursor: not-allowed; box-shadow: none; }
.gr .gr-count {
  display: inline-block;
  min-width: 64px;
  text-align: center;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 58px;
  line-height: 1;
  color: var(--gr-ink);
  animation: gr-bump 0.45s cubic-bezier(0.3, 1.8, 0.5, 1);
}
@keyframes gr-bump {
  from { transform: scale(0.6) rotate(-8deg); opacity: 0.4; }
  to { transform: scale(1) rotate(0); opacity: 1; }
}
.gr .gr-unit {
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 28px;
  color: var(--gr-sage);
}

/* time chips: little paper tags */
.gr .gr-chips { display: flex; flex-wrap: wrap; gap: 10px; }
.gr .gr-chip {
  padding: 10px 18px;
  border: 1.5px dashed rgba(42, 37, 33, 0.5);
  border-radius: 14px 18px 12px 16px;
  background: transparent;
  color: var(--gr-ink);
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1), background 0.3s ease, color 0.3s ease, border-style 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.gr .gr-chip.on {
  background: var(--gr-sage);
  color: var(--gr-paper);
  border: 1.5px solid var(--gr-ink);
  box-shadow: 3px 4px 0 var(--gr-ink);
  transform: rotate(-2deg) translateY(-2px);
}
.gr .gr-chip:focus-visible,
.gr .gr-btn:focus-visible,
.gr .gr-go:focus-visible {
  outline: 2px solid var(--gr-sage);
  outline-offset: 4px;
}

/* handwritten message preview on lined paper */
.gr .gr-note-wrap {
  margin: 0 0 26px;
  padding: 14px 16px 6px;
  background: var(--gr-kraft);
  border-radius: 6px 8px 6px 7px;
  transform: rotate(0.6deg);
}
.gr .gr-note {
  min-height: 96px;
  margin: 0;
  font-family: "Dancing Script", cursive;
  font-weight: 600;
  font-size: 22px;
  line-height: 32px;
  color: var(--gr-deep);
  background: repeating-linear-gradient(transparent 0 31px, rgba(77, 95, 71, 0.22) 31px 32px);
}

/* main button: hand-cut pill with a pulse */
.gr .gr-go {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: 100%;
  height: 60px;
  padding: 0 14px 0 22px;
  border: 1.5px solid var(--gr-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--gr-wa);
  color: var(--gr-paper);
  font-family: "Montserrat", sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 5px 6px 0 var(--gr-ink);
  transition: transform 0.35s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.35s ease, background 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.gr .gr-go-icon {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--gr-paper);
  color: var(--gr-wa);
}
.gr .gr-go-icon::after {
  content: "";
  position: absolute;
  inset: -2px;
  border: 1.5px solid var(--gr-paper);
  border-radius: 50%;
  opacity: 0.6;
  animation: gr-ping 2.4s ease-out infinite;
}
@keyframes gr-ping {
  0% { transform: scale(1); opacity: 0.7; }
  80%, 100% { transform: scale(1.6); opacity: 0; }
}
.gr .gr-go-icon svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.gr .gr-go-icon .dot { fill: currentColor; stroke: none; }
.gr .gr-go-arrow {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.gr .gr-go:active { transform: translate(2px, 3px); box-shadow: 1px 1px 0 var(--gr-ink); }

.gr .gr-fine {
  margin: 14px 0 0;
  text-align: center;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 16px;
  color: rgba(42, 37, 33, 0.6);
}

/* stub on the right edge, like a torn-off reservation slip */
.gr .gr-stub {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  border-left: 1.5px dashed rgba(42, 37, 33, 0.35);
  background: var(--gr-kraft);
}
.gr .gr-stub-text {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 18px;
  letter-spacing: 0.12em;
  color: var(--gr-deep);
  white-space: nowrap;
}

/* round stamp on the card */
.gr .gr-stamp {
  position: absolute;
  left: -30px;
  bottom: 60px;
  z-index: 5;
  display: grid;
  place-items: center;
  width: 104px;
  height: 104px;
  padding: 10px;
  box-sizing: border-box;
  border: 2px dashed var(--gr-deep);
  border-radius: 50%;
  background: rgba(255, 252, 244, 0.94);
  color: var(--gr-deep);
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 16px;
  line-height: 1.05;
  text-align: center;
  box-shadow: 0 8px 14px -8px rgba(42, 37, 33, 0.45);
  transform: rotate(-12deg);
  animation: gr-stamp 0.8s cubic-bezier(0.3, 1.8, 0.5, 1) 1.1s backwards;
  transition: transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.gr:not(.is-in) .gr-stamp { opacity: 0; }
@keyframes gr-stamp {
  from { opacity: 0; transform: rotate(-30deg) scale(1.6); }
  to { opacity: 1; transform: rotate(-12deg) scale(1); }
}

@media (hover: hover) {
  .gr .gr-card:hover {
    box-shadow:
      0 2px 3px rgba(42, 37, 33, 0.12),
      0 46px 54px -28px rgba(42, 37, 33, 0.55);
  }
  .gr .gr-card:hover .gr-stamp { transform: rotate(-6deg) scale(1.05); }
  .gr .gr-chip:not(.on):hover { transform: rotate(1.5deg); background: rgba(185, 201, 176, 0.25); }
  .gr .gr-btn:not(:disabled):hover { background: var(--gr-kraft); transform: rotate(-4deg); }
  .gr .gr-go:hover {
    background: #3f6644;
    transform: translate(-1px, -2px) rotate(-1deg);
    box-shadow: 6px 8px 0 var(--gr-ink);
  }
  .gr .gr-go:hover .gr-go-arrow { transform: translateX(5px); }
}

/* ---------- Tablet / mobile ---------- */
@media (max-width: 960px) {
  .gr { padding: 96px 0 110px; }
  .gr .gr-grid { grid-template-columns: 1fr; gap: 64px; }
  .gr .gr-card { justify-self: center; width: 100%; max-width: 520px; --card-tilt: 1deg; }
  .gr .gr-text { margin-bottom: 24px; }
}

@media (max-width: 600px) {
  .gr { padding: 84px 0 96px; }
  .gr .gr-wrap { padding: 0 16px; }
  .gr .gr-kicker { font-size: 32px; }
  .gr .gr-text { font-size: 16px; }
  .gr .gr-card { grid-template-columns: minmax(0, 1fr); }
  .gr .gr-main { padding: 46px 24px 30px; }
  .gr .gr-stub { display: none; }
  .gr .gr-count { font-size: 50px; min-width: 56px; }
  .gr .gr-btn { width: 42px; height: 42px; font-size: 24px; }
  .gr .gr-chip { font-size: 16px; padding: 9px 14px; }
  .gr .gr-note { font-size: 20px; }
  .gr .gr-go { height: 56px; font-size: 13px; }
  .gr .gr-stamp { width: 84px; height: 84px; font-size: 13px; left: auto; right: -10px; bottom: auto; top: -40px; }
  .gr .gr-aside { font-size: 24px; }
}

@media (max-width: 380px) {
  .gr .gr-main { padding: 42px 18px 26px; }
  .gr .gr-count { font-size: 44px; }
  .gr .gr-chip { font-size: 15px; padding: 8px 12px; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .gr, .gr *, .gr *::before, .gr *::after {
    animation: none !important;
    transition: none !important;
  }
  .gr .gr-rise,
  .gr .gr-card,
  .gr .gr-stamp { opacity: 1 !important; }
  .gr .gr-hl { background-size: 100% 100% !important; }
}
`;

/* ---------- Icons ---------- */
const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
    <circle className="dot" cx="8.5" cy="12" r="1.1" />
    <circle className="dot" cx="12" cy="12" r="1.1" />
    <circle className="dot" cx="15.5" cy="12" r="1.1" />
  </svg>
);

const ArrowIcon = () => (
  <svg className="gr-go-arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

/* Cursor tilt for the reservation card */
function tiltCard(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${((0.5 - y) * 4).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
}

function resetCard(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

export default function BookingCta() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [whenId, setWhenId] = useState("today");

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
      { threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const when = WHEN_OPTIONS.find((o) => o.id === whenId);
  const people = guests === 1 ? "1 person" : `${guests} people`;
  const message = `Hi! I'd like to book a table for ${people} ${when.phrase}. Is a table available? Thank you!`;
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <section ref={ref} className={`gr${seen ? " is-in" : ""}`} aria-labelledby="gr-title">
      <style>{css}</style>

      {/* Ink-wobble filter for the hand-drawn lines */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="gr-ink-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="12" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="gr-bg" aria-hidden="true">
        <span className="gr-ring gr-ring-a" />
        <span className="gr-ring gr-ring-b" />
        <span className="gr-stain" />
      </div>

      <svg className="gr-doodle gr-leaf" viewBox="0 0 60 40" aria-hidden="true">
        <path d="M4 34 C 16 6, 40 4, 56 10 C 46 30, 24 38, 4 34 Z" />
        <path d="M6 33 C 22 22, 36 16, 50 12" />
      </svg>
      <svg className="gr-doodle gr-spark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
      </svg>
      <svg className="gr-doodle gr-spark gr-spark-2" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
      </svg>

      <div className="gr-wrap">
        <div className="gr-grid">
          {/* ----- Left: heading ----- */}
          <div className="gr-left">
            <span className="gr-kicker gr-rise" style={{ "--d": 0 }}>
              {KICKER}
            </span>

            <h2 id="gr-title" className="gr-title gr-rise" style={{ "--d": 1 }}>
              <span className="gr-title-line">
                {TITLE_A} <span className="gr-hl">{TITLE_HL}</span>
              </span>
              <span className="gr-title-line gr-title-line--2">{TITLE_B}</span>
            </h2>

            <p className="gr-text gr-rise" style={{ "--d": 2 }}>
              {INTRO}
            </p>

            <div className="gr-meta gr-rise" style={{ "--d": 3 }}>
              <span className="gr-loc">
                <PinIcon />
                {LOCATION}
              </span>
              <span className="gr-aside">
                {ASIDE.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
            </div>
          </div>

          {/* ----- Right: reservation card ----- */}
          <div
            className="gr-card"
            onMouseMove={tiltCard}
            onMouseLeave={resetCard}
          >
            <span className="gr-tape gr-tape-l" aria-hidden="true" />

            <div className="gr-main">
              <div className="gr-field">
                <span className="gr-label" id="gr-guests-label">Who is coming?</span>
                <div className="gr-step" role="group" aria-labelledby="gr-guests-label">
                  <button
                    type="button"
                    className="gr-btn"
                    onClick={() => setGuests((g) => Math.max(MIN_GUESTS, g - 1))}
                    disabled={guests <= MIN_GUESTS}
                    aria-label="One less guest"
                  >
                    &minus;
                  </button>
                  <span className="gr-count" key={guests} aria-live="polite">
                    {guests}
                  </span>
                  <button
                    type="button"
                    className="gr-btn"
                    onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                    disabled={guests >= MAX_GUESTS}
                    aria-label="One more guest"
                  >
                    +
                  </button>
                  <span className="gr-unit">{guests === 1 ? "guest" : "guests"}</span>
                </div>
              </div>

              <div className="gr-field">
                <span className="gr-label" id="gr-when-label">When?</span>
                <div className="gr-chips" role="group" aria-labelledby="gr-when-label">
                  {WHEN_OPTIONS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      className={`gr-chip${o.id === whenId ? " on" : ""}`}
                      aria-pressed={o.id === whenId}
                      onClick={() => setWhenId(o.id)}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <span className="gr-label">Your message</span>
              <div className="gr-note-wrap">
                <p className="gr-note">{message}</p>
              </div>

              <a className="gr-go" href={link} target="_blank" rel="noopener noreferrer">
                <span className="gr-go-icon" aria-hidden="true">
                  <WhatsAppIcon />
                </span>
                <span>Book a Table</span>
                <ArrowIcon />
              </a>

              <p className="gr-fine">Opens WhatsApp with your message ready to send.</p>
            </div>

            <div className="gr-stub" aria-hidden="true">
              <span className="gr-stub-text">Table No. 7</span>
            </div>

            <span className="gr-stamp" aria-hidden="true">
              Seat
              <br />
              saved!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}