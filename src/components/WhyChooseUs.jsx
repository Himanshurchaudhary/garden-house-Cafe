import { useEffect, useRef, useState } from "react";

/* ---------- Edit these for your cafe ---------- */
const KICKER = "kyun aana chahiye?";
const HEADING_A = "Why";
const HEADING_MARK = "Choose";
const HEADING_B = "Us";
const SUB = "Sirf coffee nahi, poora vibe milta hai yahan. Teen cheezein jo hume alag banati hain.";

const FEATURES = [
  {
    no: "01",
    title: "Fresh Ingredients",
    text: "Roz taaza beans aur ingredients se bana khana.",
    note: "roz subah ki taazgi",
    icon: "leaf",
    theme: "sage",
    ring: "FRESH DAILY GARDEN",
    lift: "0px",
    tilt: "-2deg",
  },
  {
    no: "02",
    title: "Free WiFi",
    text: "Kaam karo ya padho, fast WiFi aur plugs ke saath.",
    note: "plug points pakke",
    icon: "wifi",
    theme: "paper",
    ring: "FAST FREE CONNECTED",
    lift: "56px",
    tilt: "1.5deg",
  },
  {
    no: "03",
    title: "Cozy Ambience",
    text: "Soft music aur comfortable seating.",
    note: "chill mode on",
    icon: "note",
    theme: "espresso",
    ring: "SLOW SOFT COZY",
    lift: "18px",
    tilt: "-1deg",
  },
];

/* ---------- CSS (Garden House Cafe, postage-stamp route style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.gx {
  --gx-sage: #7e9477;
  --gx-sage-soft: #b9c9b0;
  --gx-deep: #4d5f47;
  --gx-ink: #2a2521;
  --gx-cream: #f6f1e4;
  --gx-paper: #fffcf4;
  --gx-gold: #e6cd8c;
  --gx-clay: #c9a27e;

  position: relative;
  overflow: hidden;
  padding: 120px 0 130px;
  background-color: var(--gx-cream);
  color: var(--gx-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.gx::before {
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
.gx .gx-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.gx .gx-ring {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.09);
  animation: gx-spin 70s linear infinite;
}
.gx .gx-ring-a { width: 420px; height: 400px; left: -190px; top: 80px; }
.gx .gx-ring-b {
  width: 280px; height: 290px; right: -110px; bottom: 100px;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); animation-direction: reverse;
}
@keyframes gx-spin { to { transform: rotate(360deg); } }

.gx .gx-wrap {
  position: relative;
  z-index: 2;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}

/* ---------- Reveal ---------- */
.gx:not(.is-in) .gx-rise,
.gx:not(.is-in) .gx-tile { opacity: 0; }

.gx.is-in .gx-rise {
  animation: gx-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) both;
  animation-delay: calc(var(--d, 0) * 150ms);
}
@keyframes gx-rise {
  from { opacity: 0; transform: translateY(18px) rotate(-0.8deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

/* tiles slam down like a rubber stamp */
.gx.is-in .gx-tile {
  animation: gx-stamp 0.9s cubic-bezier(0.3, 1.5, 0.5, 1) both;
  animation-delay: calc(var(--d, 0) * 200ms + 400ms);
}
@keyframes gx-stamp {
  from { opacity: 0; transform: translateY(calc(var(--lift) - 30px)) rotate(calc(var(--tilt) - 12deg)) scale(1.25); }
  to { opacity: 1; transform: translateY(var(--lift)) rotate(var(--tilt)) scale(1); }
}

/* ---------- Heading ---------- */
.gx .gx-head {
  text-align: center;
  margin-bottom: 40px;
}
.gx .gx-kicker {
  display: inline-block;
  margin: 0 0 4px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  color: var(--gx-sage);
  transform: rotate(-3deg);
}
.gx .gx-title {
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(2.5rem, 5.4vw, 4.1rem);
  line-height: 1.05;
  letter-spacing: -0.4px;
  color: var(--gx-ink);
}
.gx .gx-mark {
  position: relative;
  display: inline-block;
  font-style: italic;
  font-weight: 500;
  color: var(--gx-deep);
}
.gx .gx-circle {
  position: absolute;
  left: -14px;
  right: -16px;
  top: -18px;
  bottom: -14px;
  width: calc(100% + 30px);
  height: calc(100% + 32px);
  overflow: visible;
  pointer-events: none;
}
.gx .gx-circle path {
  fill: none;
  stroke: var(--gx-sage);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  vector-effect: non-scaling-stroke;
  filter: url(#gx-ink-wobble);
}
.gx.is-in .gx-circle path {
  animation: gx-draw 1.4s cubic-bezier(0.4, 0, 0.2, 1) 0.6s forwards;
}
@keyframes gx-draw { to { stroke-dashoffset: 0; } }

.gx .gx-sub {
  display: block;
  max-width: 520px;
  margin: 26px auto 0;
  font-family: "Dancing Script", cursive;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--gx-deep);
  transform: rotate(-1deg);
}

/* ---------- Route (desktop) ---------- */
.gx .gx-route {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  margin-bottom: -6px;
}
.gx .gx-route-line {
  fill: none;
  stroke: var(--gx-sage);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 6 9;
  opacity: 0.8;
}
.gx.is-in .gx-route-line {
  animation: gx-dash 2.2s linear 0.4s both;
}
@keyframes gx-dash {
  from { stroke-dashoffset: 400; }
  to { stroke-dashoffset: 0; }
}
.gx .gx-traveler {
  fill: var(--gx-deep);
}
.gx .gx-traveler-halo {
  fill: var(--gx-gold);
  opacity: 0.45;
}

/* ---------- Tile row ---------- */
.gx .gx-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;
  padding-bottom: 110px;
}

/* ---------- Stamp tile ---------- */
.gx .gx-tile {
  --lift: 0px;
  --tilt: 0deg;
  position: relative;
  flex: 0 1 340px;
  min-width: 0;
  box-sizing: border-box;
  padding: 26px 26px 30px;
  text-align: center;
  border-radius: 6px;
  transform: translateY(var(--lift)) rotate(var(--tilt));
  transition: transform 0.6s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.6s ease;
  box-shadow: 0 22px 30px -22px rgba(42, 37, 33, 0.5);
}

/* perforated stamp frame, drawn with a dashed inner border */
.gx .gx-tile::before {
  content: "";
  position: absolute;
  inset: 10px;
  border: 1.5px dashed currentColor;
  border-radius: 4px;
  opacity: 0.35;
  pointer-events: none;
}

/* themes */
.gx .gx-tile--sage {
  background: var(--gx-sage);
  color: var(--gx-paper);
}
.gx .gx-tile--paper {
  background: var(--gx-paper);
  color: var(--gx-ink);
}
.gx .gx-tile--espresso {
  background: var(--gx-ink);
  color: var(--gx-cream);
}

/* postmark stamp ring */
.gx .gx-ring-stamp {
  position: relative;
  display: block;
  width: 132px;
  height: 132px;
  margin: 0 auto 6px;
}
.gx .gx-ring-text {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: gx-spin-text 24s linear infinite;
}
.gx .gx-tile:hover .gx-ring-text { animation-duration: 6s; }
.gx .gx-ring-text text {
  font-family: "Montserrat", sans-serif;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 3.2px;
  fill: currentColor;
}
.gx .gx-tile--espresso .gx-ring-text text { fill: var(--gx-gold); }
@keyframes gx-spin-text { to { transform: rotate(360deg); } }

.gx .gx-icon {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 66px;
  height: 66px;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: rgba(255, 252, 244, 0.14);
  border: 1.5px solid currentColor;
}
.gx .gx-icon svg {
  width: 36px;
  height: 36px;
  overflow: visible;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.gx .gx-icon .gx-solid { fill: currentColor; stroke: none; }
.gx .gx-draw { stroke-dasharray: 1; stroke-dashoffset: 1; }
.gx.is-in .gx-draw {
  animation: gx-draw 1.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--d, 0) * 200ms + 900ms);
}

.gx .gx-no {
  position: absolute;
  top: 18px;
  right: 22px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 22px;
  line-height: 1;
  opacity: 0.6;
}

.gx .gx-card-title {
  margin: 0 0 10px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 30px;
  line-height: 1.1;
  color: inherit;
}
.gx .gx-card-text {
  margin: 0 0 18px;
  font-size: 15px;
  line-height: 1.7;
  opacity: 0.85;
}
.gx .gx-note {
  display: inline-block;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 25px;
  line-height: 1.1;
  color: var(--gx-gold);
  transform: rotate(-2deg);
}
.gx .gx-tile--paper .gx-note { color: var(--gx-deep); }
.gx .gx-note::before { content: "✦ "; font-size: 14px; }

/* hover: the tile straightens and the stamp wobbles */
@media (hover: hover) {
  .gx .gx-tile:hover {
    --tilt: 0deg;
    box-shadow: 0 36px 40px -22px rgba(42, 37, 33, 0.6);
  }
  .gx .gx-tile:hover .gx-icon { transform: translate(-50%, -50%) rotate(-10deg) scale(1.12); }
  .gx .gx-tile:hover .gx-no { transform: rotate(6deg) scale(1.2); opacity: 1; }
  .gx .gx-tile:hover .gx-icon svg { animation: gx-wiggle 0.8s ease-in-out; }
}
@keyframes gx-wiggle {
  0%, 100% { transform: rotate(0deg); }
  30% { transform: rotate(-8deg); }
  60% { transform: rotate(6deg); }
}

/* ---------- Mobile: route hidden, tiles stacked ---------- */
@media (max-width: 860px) {
  .gx { padding: 90px 0 100px; }
  .gx .gx-head { margin-bottom: 52px; }
  .gx .gx-kicker { font-size: 32px; }
  .gx .gx-sub { font-size: 21px; }
  .gx .gx-route { display: none; }
  .gx .gx-row {
    flex-direction: column;
    align-items: center;
    gap: 52px;
    padding-bottom: 0;
  }
  .gx .gx-tile {
    flex: 0 0 auto;
    width: 100%;
    max-width: 400px;
    transform: rotate(var(--tilt));
  }
  .gx.is-in .gx-tile { animation-delay: calc(var(--d, 0) * 160ms + 200ms); }
}

@media (max-width: 420px) {
  .gx .gx-wrap { padding: 0 16px; }
  .gx .gx-tile { padding: 22px 20px 26px; }
  .gx .gx-ring-stamp { width: 116px; height: 116px; }
  .gx .gx-icon { width: 58px; height: 58px; }
  .gx .gx-icon svg { width: 32px; height: 32px; }
  .gx .gx-card-title { font-size: 26px; }
  .gx .gx-note { font-size: 22px; }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .gx, .gx *, .gx *::before, .gx *::after {
    animation: none !important;
    transition: none !important;
  }
  .gx .gx-rise,
  .gx .gx-tile { opacity: 1 !important; }
  .gx .gx-circle path,
  .gx .gx-draw { stroke-dashoffset: 0 !important; }
  .gx .gx-route-line { stroke-dashoffset: 0 !important; }
}
`;

/* ---------- Icons (inline SVG) ---------- */
function FeatureIcon({ type }) {
  if (type === "leaf") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path className="gx-draw" pathLength="1" d="M12 52 C 10 28 28 12 54 10 C 56 36 40 54 12 52 Z" />
        <path className="gx-draw" pathLength="1" d="M12 52 L40 24" />
      </svg>
    );
  }
  if (type === "wifi") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path className="gx-draw" pathLength="1" d="M8 24 Q32 0 56 24" />
        <path className="gx-draw" pathLength="1" d="M17 35 Q32 20 47 35" />
        <path className="gx-draw" pathLength="1" d="M26 45 Q32 38 38 45" />
        <circle className="gx-solid" cx="32" cy="52" r="3.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path className="gx-draw" pathLength="1" d="M24 48 V14 L52 8 V42" />
      <path className="gx-draw" pathLength="1" d="M24 26 L52 20" />
      <circle className="gx-solid" cx="15" cy="48" r="7" />
      <circle className="gx-solid" cx="45" cy="42" r="7" />
    </svg>
  );
}

// Route the coffee bean travels along (viewBox 1200 x 130)
const ROUTE_PATH =
  "M30 34 C 110 4, 170 6, 260 30 S 430 96, 520 62 S 690 6, 780 34 S 930 98, 1010 70 S 1120 10, 1170 30";

export default function WhyChooseUs() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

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
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`gx${seen ? " is-in" : ""}`} aria-labelledby="gx-title">
      <style>{css}</style>

      {/* Ink-wobble filter for the hand-drawn circle */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="gx-ink-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="8" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="gx-bg" aria-hidden="true">
        <span className="gx-ring gx-ring-a" />
        <span className="gx-ring gx-ring-b" />
      </div>

      <div className="gx-wrap">
        <header className="gx-head">
          <span className="gx-kicker gx-rise" style={{ "--d": 0 }}>
            {KICKER}
          </span>

          <h2 id="gx-title" className="gx-title gx-rise" style={{ "--d": 1 }}>
            {HEADING_A}{" "}
            <span className="gx-mark">
              {HEADING_MARK}
            </span>{" "}
            {HEADING_B}
          </h2>

          <p className="gx-sub gx-rise" style={{ "--d": 2 }}>
            {SUB}
          </p>
        </header>

        {/* Desktop route: a dotted line with a coffee bean travelling along it */}
        <svg className="gx-route" viewBox="0 0 1200 130" aria-hidden="true">
          <path id="gx-route-path" className="gx-route-line" d={ROUTE_PATH} />
          <g>
            <circle className="gx-traveler-halo" r="16">
              <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                <mpath href="#gx-route-path" />
              </animateMotion>
            </circle>
            <ellipse className="gx-traveler" rx="7" ry="9">
              <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                <mpath href="#gx-route-path" />
              </animateMotion>
            </ellipse>
          </g>
        </svg>

        <div className="gx-row">
          {FEATURES.map((f, i) => (
            <article
              key={f.no}
              className={`gx-tile gx-tile--${f.theme}`}
              style={{ "--lift": f.lift, "--tilt": f.tilt, "--d": i }}
            >
              <span className="gx-no" aria-hidden="true">
                {f.no}
              </span>

              <div className="gx-ring-stamp" aria-hidden="true">
                <svg className="gx-ring-text" viewBox="0 0 132 132">
                  <defs>
                    <path
                      id={`gx-circ-${i}`}
                      d="M66 66 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0"
                    />
                  </defs>
                  <text>
                    <textPath href={`#gx-circ-${i}`}>{f.ring}  ·  {f.ring}  ·</textPath>
                  </text>
                </svg>

                <div className="gx-icon">
                  <FeatureIcon type={f.icon} />
                </div>
              </div>

              <h3 className="gx-card-title">{f.title}</h3>
              <p className="gx-card-text">{f.text}</p>
              <span className="gx-note">{f.note}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}