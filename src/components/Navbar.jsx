import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { cafe } from "../data/info.js";
// Same file you import <OrderProvider> from in main.jsx (keep the exact same path + spelling)
import { useOrder } from "../pages/Ordernow.jsx";

/* ---------- Navigation items (add `children` to create a dropdown) ---------- */
const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Food Menu", to: "/menu" },
  // {
  //   label: "Pages",
  //   children: [
  //     { label: "Gallery", to: "/gallery" },
  //     { label: "Book a Table", to: "/booking" },
  //   ],
  // },
  { label: "Contact", to: "/contact" },
];

/* ---------- Icons (inline SVG) ---------- */
const ChevronIcon = () => (
  <svg className="gh-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const PinIcon = () => (
  <svg className="gh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const ClockIcon = () => (
  <svg className="gh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="gh-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="gh-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.6 8.6 0 0 1-2.72 1.04 4.29 4.29 0 0 0-7.32 3.91A12.16 12.16 0 0 1 3.15 4.79a4.29 4.29 0 0 0 1.33 5.72 4.27 4.27 0 0 1-1.94-.54v.05a4.29 4.29 0 0 0 3.44 4.2 4.3 4.3 0 0 1-1.94.07 4.29 4.29 0 0 0 4 2.98A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.57 1.93c7.88 0 12.2-6.53 12.2-12.2l-.01-.56A8.7 8.7 0 0 0 22.46 6z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="gh-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2zM8.34 18.34H5.67V9.75h2.67v8.59zM7 8.56a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zm11.34 9.78h-2.67v-4.18c0-1-.02-2.28-1.39-2.28s-1.6 1.09-1.6 2.2v4.26h-2.67V9.75h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.38c2.7 0 3.2 1.78 3.2 4.09v4.71z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="gh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const SearchIcon = () => (
  <svg className="gh-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <line x1="20" y1="20" x2="16" y2="16" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* Hand-drawn logo mark: arch window with a cup and steam, inked with a wobble filter */
const LogoMark = () => (
  <svg className="gh-logo-mark" viewBox="0 0 60 60" aria-hidden="true">
    <g filter="url(#gh-ink-wobble)">
      <path className="gh-mark-arch" d="M8 56 V28 C8 13 18 4 30 4 C42 4 52 13 52 28 V56 Z" />
      <path className="gh-mark-window" d="M16 16 H29 V36 H16 Z M29 26 H40" />
      <path className="gh-mark-cup" d="M22 38 H40 V46 C40 50 37 52 33 52 H29 C25 52 22 50 22 46 Z" />
      <path className="gh-mark-handle" d="M40 40 C45 39 46 45 40 46" />
    </g>
    <path className="gh-mark-steam" d="M29 34 C27 30 31 28 29 24" />
  </svg>
);

/* ---------- Order button (shared by desktop and mobile menu) ---------- */
function OrderButton({ className, count, onClick }) {
  return (
    <button type="button" className={className} onClick={onClick} aria-haspopup="dialog">
      <span className="gh-order-label">Order Now</span>
      <span className="gh-order-arrow">
        <ArrowIcon />
      </span>
      {count > 0 && (
        <span key={count} className="gh-order-count" aria-label={`${count} items in your order`}>
          {count}
        </span>
      )}
    </button>
  );
}

/* ---------- Component ---------- */
export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile menu
  const [openDropdown, setOpenDropdown] = useState(null); // mobile dropdown label
  const [scrolled, setScrolled] = useState(false);
  const { openOrder, count } = useOrder();

  // Switch to the solid paper header after the user scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => {
    setOpen(false);
    setOpenDropdown(null);
  };

  // Order Now: close the mobile menu, then open the order popup (no page change)
  const handleOrder = () => {
    close();
    openOrder();
  };

  const headerClass = ["gh-nav", scrolled && "is-scrolled", open && "is-open"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <style>{css}</style>

      {/* Shared SVG filter: gives lines and shapes a slightly uneven, hand-inked edge */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="gh-ink-wobble" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <header className={headerClass}>
        {/* ===== Top info strip (fades away on scroll) ===== */}
        <div className="gh-topbar">
          <div className="gh-wrap gh-topbar-inner">
            <div className="gh-topbar-left">
              <span className="gh-topbar-item gh-topbar-address">
                <PinIcon />
                {cafe.address}
              </span>
              <span className="gh-topbar-item">
                <ClockIcon />
                {cafe.timings[0].time}
              </span>
            </div>

            <div className="gh-topbar-right">
              <span className="gh-follow">Follow us</span>
              <div className="gh-social">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><TwitterIcon /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Main navigation ===== */}
        <nav className="gh-main" aria-label="Main navigation">
          <div className="gh-wrap gh-main-inner">
            {/* Logo */}
            <Link to="/" className="gh-logo" onClick={close}>
              <LogoMark />
              <span className="gh-logo-text">
                <span className="gh-logo-name">{cafe.name}</span>
                <span className="gh-logo-sub">Speciality Coffee</span>
              </span>
            </Link>

            {/* Links (desktop row, mobile slide-down panel) */}
            <ul className={`gh-links${open ? " open" : ""}`}>
              {navItems.map((item, i) =>
                item.children ? (
                  <li
                    key={item.label}
                    className={`gh-has-dd${openDropdown === item.label ? " open" : ""}`}
                    style={{ "--i": i }}
                  >
                    <button
                      type="button"
                      className="gh-link"
                      aria-expanded={openDropdown === item.label}
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    >
                      {item.label}
                      <ChevronIcon />
                    </button>
                    <ul className="gh-dd">
                      {item.children.map((c) => (
                        <li key={c.to}>
                          <NavLink to={c.to} onClick={close}>
                            {c.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label} style={{ "--i": i }}>
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      onClick={close}
                      className={({ isActive }) => `gh-link${isActive ? " active" : ""}`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              )}

              <li className="gh-links-order" style={{ "--i": navItems.length }}>
                <OrderButton className="gh-order gh-order-mobile" count={count} onClick={handleOrder} />
              </li>
            </ul>

            {/* Right side */}
            <div className="gh-right">
              <Link to="/menu" className="gh-search" aria-label="Search menu" onClick={close}>
                <SearchIcon />
              </Link>

              <OrderButton className="gh-order gh-order-desktop" count={count} onClick={handleOrder} />

              <button
                type="button"
                className="gh-burger"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}

/* ---------- Navbar CSS (Garden House Cafe, hand-made style) ---------- */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600&display=swap");

.gh-nav {
  --gh-sage: #7e9477;
  --gh-sage-soft: #b9c9b0;
  --gh-deep: #4d5f47;
  --gh-ink: #2a2521;
  --gh-cream: #f6f1e4;
  --gh-paper: #fffcf4;

  position: sticky;
  top: 0;
  z-index: 100;
  color: var(--gh-ink);
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
  background-color: transparent;
  transition: background-color 0.45s ease, box-shadow 0.45s ease,
    backdrop-filter 0.45s ease, -webkit-backdrop-filter 0.45s ease;
  animation: gh-nav-in 0.9s cubic-bezier(0.22, 0.7, 0.3, 1) both;
}

/* faint paper grain, visible once the header turns solid */
.gh-nav::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  background-image: radial-gradient(rgba(77, 95, 71, 0.07) 1px, transparent 1px);
  background-size: 3px 3px;
  transition: opacity 0.45s ease;
}

/* hand-drawn wavy line under the header, drawn in after scroll */
.gh-nav::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -8px;
  height: 9px;
  pointer-events: none;
  opacity: 0;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 9' preserveAspectRatio='none'><path d='M0 5 Q 40 2 80 5 T 160 4 T 240 5 T 320 3 T 400 5' stroke='%237e9477' stroke-width='2' fill='none' stroke-linecap='round'/></svg>") no-repeat center / 100% 100%;
  transition: opacity 0.45s ease;
}

.gh-nav.is-scrolled,
.gh-nav.is-open {
  background-color: rgba(246, 241, 228, 0.95);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  box-shadow: 0 14px 28px -22px rgba(42, 37, 33, 0.55);
}

.gh-nav.is-scrolled::before { opacity: 1; }
.gh-nav.is-scrolled::after { opacity: 1; }

.gh-nav.is-open {
  background-color: var(--gh-cream);
}

.gh-wrap {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
  box-sizing: border-box;
}

/* ---------- Top info strip ---------- */
.gh-topbar {
  max-height: 60px;
  overflow: hidden;
  border-bottom: 1px dashed rgba(77, 95, 71, 0.3);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.4px;
  color: var(--gh-deep);
  transition: max-height 0.45s ease, opacity 0.35s ease, border-color 0.35s ease;
}

.gh-nav.is-scrolled .gh-topbar {
  max-height: 0;
  opacity: 0;
  border-color: transparent;
}

.gh-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 40px;
}

.gh-topbar-left,
.gh-topbar-right {
  display: flex;
  align-items: center;
  gap: 22px;
}

.gh-topbar-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gh-ico {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.gh-follow {
  font-family: "Dancing Script", cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--gh-sage);
  transform: rotate(-3deg);
  display: inline-block;
}

.gh-social {
  display: flex;
  align-items: center;
  gap: 14px;
}

.gh-social a {
  display: flex;
  color: var(--gh-deep);
  transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1), color 0.3s;
}

.gh-social a:hover {
  transform: translateY(-3px) rotate(-8deg);
  color: var(--gh-sage);
}

/* ---------- Main row ---------- */
.gh-main {
  position: relative;
}

.gh-main-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: 92px;
  transition: height 0.45s ease;
}

.gh-nav.is-scrolled .gh-main-inner {
  height: 76px;
}

/* ---------- Logo ---------- */
.gh-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  color: var(--gh-ink);
  text-decoration: none;
}

.gh-logo-mark {
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  transform: rotate(-3deg);
  transition: transform 0.6s cubic-bezier(0.3, 1.4, 0.5, 1);
}

.gh-logo:hover .gh-logo-mark {
  transform: rotate(4deg) scale(1.06);
}

.gh-mark-arch {
  fill: var(--gh-sage);
}

.gh-mark-window {
  fill: none;
  stroke: var(--gh-paper);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.gh-mark-cup {
  fill: var(--gh-paper);
}

.gh-mark-handle {
  fill: none;
  stroke: var(--gh-paper);
  stroke-width: 2.6;
  stroke-linecap: round;
}

.gh-mark-steam {
  fill: none;
  stroke: var(--gh-deep);
  stroke-width: 2;
  stroke-linecap: round;
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: gh-steam 3.2s ease-in-out infinite;
}

@keyframes gh-steam {
  0%, 100% { transform: translateY(0); opacity: 0.35; }
  50% { transform: translateY(-4px); opacity: 1; }
}

.gh-logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.gh-logo-name {
  font-family: "Dancing Script", cursive;
  font-weight: 700;
  font-size: 32px;
  line-height: 1;
  white-space: nowrap;
  color: var(--gh-ink);
}

.gh-logo-sub {
  margin-top: 4px;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.4px;
  color: var(--gh-deep);
}

/* ---------- Links ---------- */
.gh-links {
  display: flex;
  align-items: center;
  gap: 34px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.gh-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 0;
  background: none;
  border: 0;
  color: var(--gh-ink);
  font-family: "Montserrat", sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.3s ease, transform 0.4s cubic-bezier(0.3, 1.5, 0.5, 1);
}

/* hand-drawn underline: a slightly tilted, uneven ink stroke */
.gh-link::after {
  content: "";
  position: absolute;
  left: -4px;
  right: -4px;
  bottom: 1px;
  height: 7px;
  pointer-events: none;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 7' preserveAspectRatio='none'><path d='M2 4 Q 30 1 60 4 T 118 3' stroke='%237e9477' stroke-width='2.6' fill='none' stroke-linecap='round'/></svg>") no-repeat center / 100% 100%;
  transform: scaleX(0) rotate(-1deg);
  transform-origin: left center;
  transition: transform 0.55s cubic-bezier(0.3, 1, 0.4, 1);
}

.gh-link:hover {
  color: var(--gh-deep);
  transform: translateY(-1px) rotate(-1deg);
}

.gh-link:hover::after,
.gh-link.active::after {
  transform: scaleX(1) rotate(-1deg);
}

.gh-link.active {
  color: var(--gh-deep);
}

.gh-links-order {
  display: none;
}

.gh-chev {
  width: 13px;
  height: 13px;
  transition: transform 0.3s ease;
}

/* ---------- Dropdown (hand-cut paper card) ---------- */
.gh-has-dd {
  position: relative;
}

.gh-dd {
  position: absolute;
  top: 100%;
  left: -18px;
  min-width: 220px;
  display: none;
  list-style: none;
  margin: 10px 0 0;
  padding: 8px 0;
  background: var(--gh-paper);
  color: var(--gh-ink);
  border: 1px solid rgba(77, 95, 71, 0.18);
  border-radius: 16px 20px 14px 18px / 14px 16px 18px 14px;
  box-shadow: 4px 5px 0 rgba(77, 95, 71, 0.18), 0 18px 30px -18px rgba(42, 37, 33, 0.45);
  animation: gh-dd-in 0.35s cubic-bezier(0.22, 0.7, 0.3, 1);
}

.gh-dd a {
  display: block;
  padding: 11px 22px;
  color: var(--gh-ink);
  font-family: "Cormorant Garamond", serif;
  font-size: 18px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.25s ease, color 0.25s ease, padding-left 0.3s ease;
}

.gh-dd a:hover,
.gh-dd a.active {
  background: var(--gh-sage);
  color: var(--gh-paper);
  padding-left: 28px;
}

@keyframes gh-dd-in {
  from { opacity: 0; transform: translateY(8px) rotate(-0.8deg); }
  to { opacity: 1; transform: translateY(0) rotate(0); }
}

/* ---------- Right side ---------- */
.gh-right {
  display: flex;
  align-items: center;
  gap: 22px;
}

.gh-search {
  display: flex;
  padding: 6px;
  color: var(--gh-ink);
  transition: color 0.3s ease, transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);
}

.gh-search:hover {
  color: var(--gh-deep);
  transform: rotate(-12deg) scale(1.08);
}

.gh-search-ico {
  width: 24px;
  height: 24px;
}

/* ---------- Order button (hand-cut sticker with offset shadow) ---------- */
.gh-order {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 50px;
  padding: 0 8px 0 22px;
  border: 1.5px solid var(--gh-ink);
  border-radius: 40px 46px 36px 44px / 40px 36px 44px 40px;
  background: var(--gh-sage);
  color: var(--gh-paper);
  font-family: "Montserrat", sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 4px 5px 0 var(--gh-ink);
  transition: background 0.3s ease, transform 0.35s cubic-bezier(0.3, 1, 0.4, 1), box-shadow 0.35s ease;
  -webkit-tap-highlight-color: transparent;
}

.gh-order:hover {
  background: var(--gh-deep);
  transform: translate(-1px, -2px) rotate(-1.5deg);
  box-shadow: 6px 8px 0 var(--gh-ink);
}

.gh-order:active {
  transform: translate(2px, 3px);
  box-shadow: 1px 1px 0 var(--gh-ink);
}

.gh-order:focus-visible {
  outline: 2px solid var(--gh-sage);
  outline-offset: 4px;
}

.gh-order-arrow {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--gh-paper);
  color: var(--gh-deep);
  border: 1.5px solid var(--gh-ink);
  transition: transform 0.35s ease;
}

.gh-order:hover .gh-order-arrow {
  transform: translateX(3px) rotate(-8deg);
}

.gh-order-count {
  position: absolute;
  top: -10px;
  right: -10px;
  display: grid;
  place-items: center;
  min-width: 24px;
  height: 24px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--gh-paper);
  color: var(--gh-deep);
  border: 1.5px solid var(--gh-ink);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0;
  animation: gh-pop 0.45s cubic-bezier(0.3, 1.8, 0.5, 1);
}

@keyframes gh-pop {
  from { transform: scale(0.4) rotate(-12deg); opacity: 0.3; }
  to { transform: scale(1) rotate(0); opacity: 1; }
}

/* ---------- Burger (three hand-drawn strokes that become an X) ---------- */
.gh-burger {
  display: none;
  position: relative;
  width: 44px;
  height: 44px;
  padding: 0;
  background: none;
  border: 0;
  color: var(--gh-ink);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.gh-burger span {
  position: absolute;
  left: 10px;
  right: 10px;
  height: 2.2px;
  border-radius: 3px;
  background: currentColor;
  filter: url(#gh-ink-wobble);
  transition: transform 0.45s cubic-bezier(0.3, 1, 0.4, 1), opacity 0.3s ease, top 0.45s ease;
}

.gh-burger span:nth-child(1) { top: 14px; transform: rotate(-1.5deg); }
.gh-burger span:nth-child(2) { top: 21px; transform: rotate(1deg); }
.gh-burger span:nth-child(3) { top: 28px; transform: rotate(-0.8deg); }

.gh-nav.is-open .gh-burger span:nth-child(1) { top: 21px; transform: rotate(45deg); }
.gh-nav.is-open .gh-burger span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.gh-nav.is-open .gh-burger span:nth-child(3) { top: 21px; transform: rotate(-45deg); }

/* ---------- Desktop dropdown on hover ---------- */
@media (min-width: 992px) {
  .gh-has-dd:hover .gh-dd,
  .gh-has-dd:focus-within .gh-dd {
    display: block;
  }

  .gh-has-dd:hover .gh-chev,
  .gh-has-dd:focus-within .gh-chev {
    transform: rotate(180deg);
  }
}

/* ---------- Tablet / mobile: slide-down cream panel ---------- */
@media (max-width: 991px) {
  .gh-burger {
    display: block;
  }

  .gh-order-desktop {
    display: none;
  }

  .gh-links-order {
    display: block;
    margin-top: 22px;
    border-bottom: 0;
  }

  .gh-links {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 6px 28px 26px;
    background: var(--gh-cream);
    border-top: 1.5px dashed rgba(77, 95, 71, 0.3);
    box-shadow: 0 24px 30px -22px rgba(42, 37, 33, 0.55);
    max-height: calc(100vh - 110px);
    max-height: calc(100svh - 110px);
    overflow-y: auto;
  }

  .gh-links.open {
    display: flex;
    animation: gh-drop 0.5s cubic-bezier(0.22, 0.7, 0.3, 1);
  }

  .gh-links.open > li {
    animation: gh-link-in 0.55s cubic-bezier(0.22, 0.7, 0.3, 1) both;
    animation-delay: calc(var(--i, 0) * 70ms + 90ms);
  }

  .gh-links > li:not(.gh-links-order) {
    border-bottom: 1px dashed rgba(77, 95, 71, 0.22);
  }

  .gh-link {
    width: 100%;
    justify-content: space-between;
    padding: 16px 0;
    font-family: "Cormorant Garamond", serif;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 0;
    text-transform: none;
    color: var(--gh-ink);
  }

  .gh-link::after {
    display: none;
  }

  .gh-link:hover,
  .gh-link.active {
    color: var(--gh-deep);
    transform: none;
  }

  .gh-dd {
    position: static;
    min-width: 0;
    margin: 0;
    padding: 0 0 10px 12px;
    background: transparent;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    animation: none;
  }

  .gh-dd a {
    padding: 8px 0;
    font-size: 19px;
  }

  .gh-dd a:hover,
  .gh-dd a.active {
    background: transparent;
    color: var(--gh-deep);
    padding-left: 0;
  }

  .gh-has-dd.open .gh-dd {
    display: block;
  }

  .gh-has-dd.open .gh-chev {
    transform: rotate(180deg);
  }

  .gh-order-mobile {
    width: 100%;
    justify-content: space-between;
    padding-left: 22px;
  }

  .gh-order-mobile .gh-order-count {
    top: -8px;
    right: auto;
    left: 14px;
  }

  .gh-topbar-address {
    display: none;
  }
}

@keyframes gh-drop {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes gh-link-in {
  from { opacity: 0; transform: translateX(-14px) rotate(-0.4deg); }
  to { opacity: 1; transform: translateX(0) rotate(0); }
}

@keyframes gh-nav-in {
  from { opacity: 0; transform: translateY(-14px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- Small screens ---------- */
@media (max-width: 640px) {
  .gh-wrap {
    padding: 0 18px;
  }

  .gh-topbar-inner {
    min-height: 36px;
  }

  .gh-follow {
    display: none;
  }

  .gh-social {
    gap: 12px;
  }

  .gh-ico {
    width: 14px;
    height: 14px;
  }

  .gh-main-inner {
    height: 74px;
  }

  .gh-nav.is-scrolled .gh-main-inner {
    height: 66px;
  }

  .gh-logo-mark {
    width: 40px;
    height: 40px;
  }

  .gh-logo-name {
    font-size: 26px;
  }

  .gh-logo-sub {
    font-size: 12px;
  }

  .gh-right {
    gap: 12px;
  }
}

@media (max-width: 380px) {
  .gh-logo-name {
    font-size: 22px;
  }

  .gh-logo-sub {
    font-size: 11px;
  }

  .gh-topbar {
    font-size: 12px;
  }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .gh-nav,
  .gh-nav *,
  .gh-nav *::before,
  .gh-nav *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;