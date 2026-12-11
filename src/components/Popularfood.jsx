import { useEffect, useRef, useState } from "react";

/* ---------- Yahan apne hisaab se badlo ----------
   Images public/product/ folder se apne aap detect hoti hain.

   `keys`: image ki file ke naam me ye shabd ho to wahi image us card me lagegi
           (jaise burger.webp, cheese-burger.png dono "burger" se match honge).
   `img` : agar kisi card ki image khud set karni ho to yahan likho,
           jaise img: "/product/mera-photo.webp"  (warna null rehne do).
   Kuch match na mile to folder ki images order me lag jaati hain.
------------------------------------------------ */
const products = [
  {
    id: 1,
    name: "Cheese Burger",
    desc: "Juicy patty, melted cheese",
    price: 199,
    keys: ["burger"],
    img: "/product/Cheese-Burger.webp",
  },
  {
    id: 2,
    name: "Chicken Pizza",
    desc: "Loaded with chicken, cheese",
    price: 299,
    keys: ["pizza"],
    img: "/product/Chicken-Pizza.webp",
  },
  {
    id: 3,
    name: "Grilled Chicken",
    desc: "Smoky, tender and juicy",
    price: 349,
    keys: ["grill", "grilled"],
    img: "/product/Grilled-Chicken.webp",
  },
  {
    id: 4,
    name: "Chicken Leg Piece",
    desc: "Crispy, spicy, golden fried",
    price: 149,
    keys: ["leg", "wing", "fried"],
    img: "/product/Chicken-Leg-Piece.webp",
  },
];

/* Each card is "pinned" at a slightly different angle, like pasted photos */
const TILTS = ["-2deg", "1.6deg", "-1deg", "2.2deg"];

/* ---------- Images ka auto-detect (vite.config.js se aata hai) ---------- */
/* global __PRODUCT_IMAGES__ */
const imageFiles = typeof __PRODUCT_IMAGES__ !== "undefined" ? __PRODUCT_IMAGES__ : [];

function getImage(product, index) {
  if (product.img) return product.img;
  const match = imageFiles.find((f) =>
    product.keys.some((k) => f.toLowerCase().includes(k))
  );
  const file = match || imageFiles[index];
  return file ? `/product/${encodeURIComponent(file)}` : null;
}

/* ---------- Hand-drawn doodles (inline SVG) ---------- */
const Steam = ({ className }) => (
  <svg className={`gh-doodle ${className || ""}`} viewBox="0 0 40 60" aria-hidden="true">
    <path d="M10 56 C 4 44, 18 36, 10 24 S 4 10, 14 4" />
    <path d="M24 58 C 18 46, 32 38, 24 26 S 18 12, 28 6" />
  </svg>
);

const Leaf = ({ className }) => (
  <svg className={`gh-doodle ${className || ""}`} viewBox="0 0 60 40" aria-hidden="true">
    <path d="M4 34 C 16 6, 40 4, 56 10 C 46 30, 24 38, 4 34 Z" />
    <path d="M6 33 C 22 22, 36 16, 50 12" />
  </svg>
);

const Spark = ({ className }) => (
  <svg className={`gh-doodle ${className || ""}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
  </svg>
);

/* ---------- CSS (Garden House Cafe, handmade menu-card style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap");

.gh {
  --gh-sage: #7e9477;
  --gh-sage-soft: #b9c9b0;
  --gh-deep: #4d5f47;
  --gh-ink: #2a2521;
  --gh-cream: #f6f1e4;
  --gh-paper: #fffcf4;
  --gh-tape: rgba(230, 205, 140, 0.8);

  position: relative;
  overflow: hidden;
  padding: 110px 0 124px;
  background-color: var(--gh-cream);
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 37px,
    rgba(77, 95, 71, 0.06) 38px
  );
  color: var(--gh-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* paper grain + warm light patches */
.gh::before {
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
.gh::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 12% 8%, rgba(255, 255, 255, 0.75), transparent 45%),
    radial-gradient(ellipse at 90% 92%, rgba(126, 148, 119, 0.18), transparent 50%);
}

/* loose hand-drawn rings and coffee stain */
.gh .gh-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.gh .gh-ring {
  position: absolute;
  border-radius: 46% 54% 51% 49% / 50% 46% 54% 50%;
  border: 2px solid rgba(77, 95, 71, 0.09);
}
.gh .gh-ring-a { width: 340px; height: 320px; left: -120px; top: 40px; transform: rotate(-12deg); }
.gh .gh-ring-b {
  width: 240px; height: 250px; right: -80px; bottom: 60px;
  border-width: 9px; border-color: rgba(120, 90, 50, 0.07); transform: rotate(18deg);
}
.gh .gh-stain {
  position: absolute;
  top: 18%;
  right: 4%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 14px solid rgba(120, 90, 50, 0.05);
  filter: blur(1px);
}

/* SVG doodles (pen-stroke look) */
.gh .gh-doodle {
  position: absolute;
  fill: none;
  stroke: var(--gh-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.55;
  pointer-events: none;
  z-index: 1;
}
.gh .gh-steam { width: 26px; height: 40px; left: 5%; top: 44%; animation: gh-wisp 5s ease-in-out infinite; }
.gh .gh-steam-2 { left: auto; right: 6%; top: 60%; animation-delay: 1.6s; }
.gh .gh-leaf { width: 46px; height: 32px; right: 9%; top: 7%; transform: rotate(-18deg); animation: gh-sway 7s ease-in-out infinite; }
.gh .gh-spark { width: 16px; height: 16px; left: 9%; top: 14%; stroke-width: 1.4; animation: gh-twinkle 3.2s ease-in-out infinite; }
.gh .gh-spark-2 { left: auto; right: 14%; top: 82%; width: 12px; height: 12px; animation-delay: 1.4s; }

@keyframes gh-wisp {
  0%, 100% { transform: translateY(0) rotate(-2deg); opacity: 0.35; }
  50% { transform: translateY(-10px) rotate(3deg); opacity: 0.7; }
}
@keyframes gh-sway {
  0%, 100% { transform: rotate(-18deg); }
  50% { transform: rotate(-8deg) translateY(-4px); }
}
@keyframes gh-twinkle {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.3); opacity: 0.9; }
}

.gh .gh-wrap {
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  width: 100%;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ---------- reveal: uneven, like a hand placing things ---------- */
.gh:not(.is-in) .gh-rise,
.gh:not(.is-in) .gh-card { opacity: 0; }

.gh.is-in .gh-rise {
  animation: gh-rise 1s cubic-bezier(0.22, 0.7, 0.3, 1) backwards;
  animation-delay: calc(var(--d, 0) * 150ms);
}
@keyframes gh-rise {
  from { opacity: 0; transform: translateY(18px) rotate(-0.8deg); filter: blur(2px); }
  to { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
}

.gh.is-in .gh-card {
  animation: gh-drop 1.1s cubic-bezier(0.22, 0.9, 0.3, 1.1) backwards;
  animation-delay: calc(var(--d, 0) * 140ms + 260ms);
}
@keyframes gh-drop {
  from { opacity: 0; transform: translateY(-36px) rotate(calc(var(--tilt) - 7deg)); }
  to { opacity: 1; transform: translateY(0) rotate(var(--tilt)); }
}

/* ---------- heading ---------- */
.gh .gh-head {
  position: relative;
  text-align: center;
  margin-bottom: 84px;
}
.gh .gh-kicker {
  display: inline-block;
  margin: 0 0 4px;
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  color: var(--gh-sage);
  transform: rotate(-3deg);
}
.gh .gh-title {
  position: relative;
  display: inline-block;
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: clamp(2.2rem, 5.2vw, 4rem);
  line-height: 1.05;
  letter-spacing: -0.4px;
  color: var(--gh-ink);
}
.gh .gh-title em {
  font-style: italic;
  font-weight: 500;
  color: var(--gh-deep);
}
.gh .gh-title::after {
  content: "";
  position: absolute;
  left: -4%;
  right: -2%;
  bottom: -0.12em;
  height: 10px;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 10' preserveAspectRatio='none'><path d='M2 6 Q 75 1 150 5 T 298 4' stroke='%237e9477' stroke-width='3' fill='none' stroke-linecap='round'/></svg>") no-repeat center / 100% 100%;
  opacity: 0.85;
}
.gh .gh-sub {
  display: block;
  margin-top: 22px;
  font-family: "Dancing Script", cursive;
  font-size: 22px;
  font-weight: 600;
  color: var(--gh-deep);
  transform: rotate(-1.5deg);
}

/* ---------- grid ---------- */
.gh .gh-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 60px 32px;
}

/* ---------- card: paper polaroid with tape ---------- */
.gh .gh-card {
  --tilt: -1.5deg;
  position: relative;
  box-sizing: border-box;
  min-width: 0;
  padding: 12px 12px 22px;
  background: var(--gh-paper);
  border-radius: 4px 6px 5px 4px;
  text-align: center;
  transform: rotate(var(--tilt));
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.9) inset,
    0 2px 3px rgba(42, 37, 33, 0.12),
    0 20px 26px -18px rgba(42, 37, 33, 0.4);
  transition: transform 0.6s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.6s ease;
}

@media (hover: hover) {
  .gh .gh-card:hover {
    transform: rotate(0deg) translateY(-8px);
    box-shadow:
      0 2px 3px rgba(42, 37, 33, 0.12),
      0 34px 40px -22px rgba(42, 37, 33, 0.5);
  }
  .gh .gh-card:hover .gh-photo img { transform: scale(1.07) rotate(-0.8deg); }
  .gh .gh-card:hover .gh-price { color: var(--gh-ink); }
}

/* washi tape pieces holding the card to the wall */
.gh .gh-tape {
  position: absolute;
  z-index: 3;
  width: 78px;
  height: 24px;
  background: var(--gh-tape);
  box-shadow: 0 1px 2px rgba(42, 37, 33, 0.15);
  clip-path: polygon(4% 0, 97% 6%, 100% 92%, 3% 100%);
}
.gh .gh-tape-l { left: -18px; top: 14px; transform: rotate(-38deg); }
.gh .gh-tape-r { right: -20px; top: -6px; transform: rotate(34deg); background: rgba(126, 148, 119, 0.7); }

/* photo area */
.gh .gh-photo {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 2px 3px 2px 4px;
  background: linear-gradient(160deg, #ebefe2, #d6e0cc);
}
.gh .gh-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 50% 40%, transparent 55%, rgba(42, 37, 33, 0.2) 100%),
    linear-gradient(to bottom, transparent 75%, rgba(42, 37, 33, 0.12));
}
.gh .gh-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1s cubic-bezier(0.3, 1, 0.4, 1);
}
.gh .gh-img-empty {
  display: block;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 45%, #f1f4ec 0, #d6e0cc 100%);
}

/* hand-stamped number */
.gh .gh-no {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1.5px solid var(--gh-deep);
  border-radius: 46% 54% 50% 50% / 52% 46% 54% 48%;
  background: rgba(255, 252, 244, 0.92);
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-weight: 700;
  font-size: 16px;
  line-height: 1;
  color: var(--gh-deep);
  transform: rotate(-8deg);
}

/* caption written in the white bottom strip of the polaroid */
.gh .gh-caption {
  padding: 18px 6px 0;
}
.gh .gh-name {
  margin: 0 0 4px;
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 25px;
  line-height: 1.15;
  color: var(--gh-ink);
}
.gh .gh-desc {
  margin: 0 0 10px;
  font-family: "Dancing Script", cursive;
  font-weight: 600;
  font-size: 22px;
  line-height: 1.2;
  color: var(--gh-deep);
  text-wrap: balance;
}

/* price: hand-circled, the loop draws itself in on reveal */
.gh .gh-price {
  position: relative;
  display: inline-block;
  padding: 7px 18px 8px;
  font-family: "Montserrat", sans-serif;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.6px;
  color: var(--gh-deep);
  transition: color 0.4s ease;
}
.gh .gh-loop {
  position: absolute;
  left: -14px;
  top: -8px;
  width: calc(100% + 28px);
  height: calc(100% + 16px);
  overflow: visible;
  pointer-events: none;
}
.gh .gh-loop path {
  fill: none;
  stroke: var(--gh-sage);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  vector-effect: non-scaling-stroke;
}
.gh:not(.is-in) .gh-loop path { stroke-dashoffset: 1; }
.gh.is-in .gh-loop path {
  animation: gh-draw 1.3s cubic-bezier(0.4, 0, 0.2, 1) backwards;
  animation-delay: calc(var(--d, 0) * 140ms + 900ms);
}
@keyframes gh-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

/* ---------- tablet: 2 columns ---------- */
@media (max-width: 991px) {
  .gh .gh-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 56px 28px; }
  .gh .gh-doodle { display: none; }
}

/* ---------- mobile: 2 columns, tight ---------- */
@media (max-width: 600px) {
  .gh { padding: 72px 0 80px; }
  .gh .gh-wrap { padding: 0 14px; }
  .gh .gh-head { margin-bottom: 52px; }
  .gh .gh-kicker { font-size: 30px; }
  .gh .gh-title { font-size: 2.1rem; }
  .gh .gh-sub { font-size: 19px; margin-top: 16px; }
  .gh .gh-grid { gap: 40px 14px; }
  .gh .gh-card { padding: 8px 8px 16px; }
  .gh .gh-tape { width: 50px; height: 18px; }
  .gh .gh-tape-l { left: -12px; top: 10px; }
  .gh .gh-tape-r { right: -12px; top: -4px; }
  .gh .gh-no { width: 32px; height: 32px; font-size: 13px; top: 8px; left: 8px; }
  .gh .gh-caption { padding: 12px 2px 0; }
  .gh .gh-name { font-size: 18px; margin-bottom: 2px; }
  .gh .gh-desc { font-size: 17px; margin-bottom: 6px; }
  .gh .gh-price { font-size: 13px; padding: 5px 12px 6px; }
  .gh .gh-loop { left: -10px; width: calc(100% + 20px); top: -6px; height: calc(100% + 12px); }
}

/* ---------- small phones ---------- */
@media (max-width: 360px) {
  .gh .gh-wrap { padding: 0 10px; }
  .gh .gh-grid { gap: 34px 10px; }
  .gh .gh-name { font-size: 16px; }
  .gh .gh-desc { font-size: 15px; }
  .gh .gh-price { font-size: 12px; padding: 4px 10px 5px; }
}

/* ---------- reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .gh *, .gh *::before, .gh *::after {
    animation: none !important;
    transition: none !important;
  }
  .gh .gh-rise, .gh .gh-card { opacity: 1 !important; }
  .gh .gh-loop path { stroke-dashoffset: 0 !important; }
}
`;

export default function GardenHousePopularFood() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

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
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`gh${seen ? " is-in" : ""}`} aria-labelledby="gh-title">
      <style>{css}</style>

      {/* Ink-wobble filter for the hand-drawn circles */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="gh-menu-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="gh-bg" aria-hidden="true">
        <span className="gh-ring gh-ring-a" />
        <span className="gh-ring gh-ring-b" />
        <span className="gh-stain" />
      </div>

      <Steam className="gh-steam" />
      <Steam className="gh-steam-2" />
      <Leaf className="gh-leaf" />
      <Spark className="gh-spark" />
      <Spark className="gh-spark gh-spark-2" />

      <div className="gh-wrap">
        <div className="gh-head">
          <span className="gh-kicker gh-rise" style={{ "--d": 0 }}>
            fresh from our kitchen
          </span>
          <h2 id="gh-title" className="gh-title gh-rise" style={{ "--d": 1 }}>
            Popular <em>Food</em> Items
          </h2>
          <span className="gh-sub gh-rise" style={{ "--d": 2 }}>
            speciality coffee &amp; bites, made to order
          </span>
        </div>

        <div className="gh-grid">
          {products.map((p, i) => {
            const src = getImage(p, i);
            return (
              <article
                className="gh-card"
                key={p.id}
                style={{ "--tilt": TILTS[i % TILTS.length], "--d": i }}
              >
                <span className="gh-tape gh-tape-l" aria-hidden="true" />
                <span className="gh-tape gh-tape-r" aria-hidden="true" />

                <div className="gh-photo">
                  <span className="gh-no" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {src ? (
                    <img
                      src={src}
                      alt={p.name}
                      loading="lazy"
                      onError={(e) => {
                        console.warn("Product image load nahi hui:", src);
                        e.currentTarget.style.visibility = "hidden";
                      }}
                    />
                  ) : (
                    <span className="gh-img-empty" aria-hidden="true" />
                  )}
                </div>

                <div className="gh-caption">
                  <h3 className="gh-name">{p.name}</h3>
                  <p className="gh-desc">{p.desc}</p>
                  <span className="gh-price">
                    <svg className="gh-loop" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                      <path
                        pathLength="1"
                        filter="url(#gh-menu-wobble)"
                        d="M50 3 C 82 2, 98 10, 97 21 C 96 33, 70 38, 46 37 C 20 36, 3 30, 4 19 C 5 8, 26 3, 56 4"
                      />
                    </svg>
                    AED {p.price}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}