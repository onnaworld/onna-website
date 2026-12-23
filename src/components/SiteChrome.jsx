import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FONT } from "../font";

// The real homepage's chrome (rolling O, Work/Information/Careers,
// footer), shared so every route is pixel-identical — no separate
// "ONNA" wordmark anywhere (the home page doesn't show one either),
// no permanent dotted line, same O placement/size, same margins.

// Computed once at module load (not reactive to resize, same tradeoff
// RollSettleIntro already makes below) so every exported constant
// that depends on viewport size is consistent across the whole app
// from first paint — the chrome would otherwise be laid out for a
// desktop screen even on a 375px phone.
const IS_MOBILE = typeof window !== "undefined" && window.innerWidth < 640;

// Desktop's nav/footer stay pinned to the viewport on purpose (no
// fade/blur behind them any more, by explicit request — they're meant
// to sit over whatever scrolls underneath in that big empty margin).
// On mobile there is no such margin: the viewport is short relative
// to the content, so a truly fixed header/footer would overlap body
// copy and images on nearly every scroll position, not just at an
// edge case. Scrolling them away with the page instead is the
// standard mobile pattern and needs no blur to solve the same
// problem differently.
const CHROME_POSITION = IS_MOBILE ? "absolute" : "fixed";

export const MARGIN = IS_MOBILE ? 20 : 80;
const FOOTER_BOTTOM = IS_MOBILE ? 16 : 32; // the footer sits much closer to the edge than the header's MARGIN
const SIZE = IS_MOBILE ? 72 : 140;
const SPEED = 1500; // px/s during the roll
const DOT_SPACING = IS_MOBILE ? 12 : 20;
const DOT_SIZE = IS_MOBILE ? 24 : 42;
const TRAIL_GAP = IS_MOBILE ? 40 : 70;
const BOUNCE_MS = 220;
const RISE_MS = 550; // bounce -> rises to the corner, upright
export const HEADINGS_TOP = MARGIN + SIZE + (IS_MOBILE ? 28 : 56);
export const CONTENT_TOP = IS_MOBILE ? 200 : 420; // where page body content starts on subpages, clearing the header
const MAX_DT = 40;
const SEEN_KEY = "onna-intro-seen"; // sessionStorage — one play per browser session, site-wide

// Unica77 is missing a proper glyph for ":" (renders as a stray dot) —
// the clocks need the system stack instead.
export const SYSTEM_FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Information", to: "/information" },
  { label: "Careers", to: "/careers" },
];

export function useClock(timeZone) {
  const [time, setTime] = useState(() => formatTime(timeZone));
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(timeZone)), 30000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

function formatTime(timeZone) {
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", hour12: true }).format(new Date());
  } catch {
    return "";
  }
}

function RollSettleIntro({ onSettled, invert }) {
  const navigate = useNavigate();
  const [, setTick] = useState(0);
  const alreadySeenRef = useRef(
    typeof window !== "undefined" && window.sessionStorage?.getItem(SEEN_KEY) === "1"
  );
  const [phase, setPhase] = useState(alreadySeenRef.current ? "settled" : "rolling"); // rolling -> bounce -> rising -> settled

  const startRef = useRef(null);
  const xRef = useRef(0);
  const rotationRef = useRef(0);
  const lastFrameRef = useRef(null);
  const rafRef = useRef(null);
  const phaseRef = useRef(phase);

  if (startRef.current == null) {
    const w = typeof window !== "undefined" ? window.innerWidth : 1200;
    const h = typeof window !== "undefined" ? window.innerHeight : 800;
    startRef.current = { x: -SIZE, y: h / 2 };
    xRef.current = alreadySeenRef.current ? w - MARGIN - SIZE : startRef.current.x;
  }

  useEffect(() => {
    if (alreadySeenRef.current) {
      onSettled?.();
      return;
    }
    const step = (now) => {
      if (phaseRef.current !== "rolling") return;
      if (lastFrameRef.current == null) lastFrameRef.current = now;
      const dt = Math.min(now - lastFrameRef.current, MAX_DT);
      lastFrameRef.current = now;

      const endX = window.innerWidth - MARGIN - SIZE;
      const travel = (SPEED * dt) / 1000;
      let x = xRef.current + travel;
      if (x >= endX) x = endX;
      xRef.current = x;

      const degPerPx = 180 / (Math.PI * (SIZE / 2));
      rotationRef.current = (rotationRef.current + travel * degPerPx) % 360;

      setTick((t) => t + 1);

      if (x >= endX) {
        phaseRef.current = "bounce";
        setPhase("bounce");
        setTimeout(() => {
          phaseRef.current = "rising";
          setPhase("rising");
          setTimeout(() => {
            phaseRef.current = "settled";
            setPhase("settled");
            window.sessionStorage?.setItem(SEEN_KEY, "1");
            onSettled?.();
          }, RISE_MS);
        }, BOUNCE_MS);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const risenOrSettled = phase === "rising" || phase === "settled";
  const top = risenOrSettled ? MARGIN : startRef.current.y - SIZE / 2;
  const dotTop = startRef.current.y - DOT_SIZE / 2;
  const rotation = risenOrSettled ? 0 : rotationRef.current;
  const scale = phase === "bounce" ? "0.72,1.18" : "1,1";
  const riseTransition = `top ${RISE_MS}ms cubic-bezier(.3,.7,.2,1)`;

  // Dots are an opener-only flourish — they don't rise with the O, just
  // disappear once it starts settling into the corner.
  const showDots = phase === "rolling" || phase === "bounce";
  const frontX = xRef.current + SIZE / 2;
  const travelled = frontX - (startRef.current.x + SIZE / 2);
  const dotCount = showDots ? Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1) : 0;
  const dots = Array.from({ length: dotCount }, (_, i) => startRef.current.x + SIZE / 2 + i * DOT_SPACING);

  return (
    <div
      aria-hidden="true"
      style={{ position: CHROME_POSITION, inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 50 }}
    >
      {dots.map((dx, i) => (
        <img
          key={i}
          src="/dot-small.svg"
          alt=""
          style={{
            position: "absolute",
            left: dx - DOT_SIZE / 2,
            top: dotTop,
            width: DOT_SIZE,
            height: DOT_SIZE,
          }}
        />
      ))}

      <img
        src="/onna-mark.png"
        alt="Back to home"
        onClick={phase === "settled" ? () => navigate("/") : undefined}
        style={{
          position: "absolute",
          left: xRef.current,
          top,
          width: SIZE,
          height: SIZE,
          pointerEvents: phase === "settled" ? "auto" : "none",
          cursor: phase === "settled" ? "pointer" : "default",
          // Only on the homepage, once it's parked in the corner —
          // invert(1) first turns the black ring white, so blended with
          // "difference" it reads as a true color inversion of the video
          // behind it. Every other route just keeps it plain black.
          filter: invert && phase === "settled" ? "invert(1)" : "none",
          mixBlendMode: invert && phase === "settled" ? "difference" : "normal",
          transform: `rotate(${rotation}deg) scale(${scale})`,
          transformOrigin: "center",
          transition:
            phase === "bounce"
              ? `transform ${BOUNCE_MS}ms ease`
              : phase === "rising"
              ? `${riseTransition}, transform ${RISE_MS}ms cubic-bezier(.3,.7,.2,1)`
              : "none",
        }}
      />
    </div>
  );
}

// textColor/blend let Home (over video) use white+difference while
// subpages (over a plain white background) use plain black text.
function SiteChrome({ onReady, leftExtra, textColor = "#111", blend = "normal", invertO = false }) {
  const { pathname } = useLocation();
  const [showChrome, setShowChrome] = useState(false);
  const dxb = useClock("Asia/Dubai");
  const nyc = useClock("America/New_York");

  const handleSettled = () => {
    setShowChrome(true);
    onReady?.();
  };

  return (
    <>
      <RollSettleIntro onSettled={handleSettled} invert={invertO} />

      {/* A single clean hairline above the footer — no blur/fade wash. */}
      <div
        aria-hidden="true"
        style={{
          position: CHROME_POSITION,
          bottom: FOOTER_BOTTOM + 48,
          left: MARGIN,
          right: MARGIN,
          borderTop: "1px solid rgba(0,0,0,0.1)",
          opacity: showChrome ? 1 : 0,
          transition: "opacity 450ms ease",
          zIndex: 40,
        }}
      />

      <div
        style={{
          position: CHROME_POSITION,
          top: HEADINGS_TOP,
          right: MARGIN,
          display: "flex",
          gap: IS_MOBILE ? 16 : 36,
          fontFamily: FONT,
          opacity: showChrome ? 1 : 0,
          transition: "opacity 450ms ease",
          zIndex: 50,
        }}
      >
        {NAV_LINKS.map(({ label, to }) => (
          <Link
            key={label}
            to={to}
            className="home-nav-link home-hover-link"
            style={{
              letterSpacing: "0.04em",
              color: pathname === to ? "#A3A3A3" : textColor,
              textDecoration: "none",
              whiteSpace: "nowrap",
              mixBlendMode: blend,
            }}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Bottom-left: page-specific content (e.g. the homepage bio) sits
          directly above the copyright line. */}
      <div
        style={{
          position: CHROME_POSITION,
          bottom: FOOTER_BOTTOM,
          left: MARGIN,
          maxWidth: IS_MOBILE ? "58vw" : 1960,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 12,
          opacity: showChrome ? 1 : 0,
          transition: "opacity 450ms ease",
          zIndex: 50,
        }}
      >
        {leftExtra}
        <div className="home-copyright" style={{ fontFamily: FONT, color: textColor, mixBlendMode: blend }}>
          <span style={{ fontFamily: "\"Helvetica Neue\", Helvetica, Arial, sans-serif" }}>&copy;</span> 2027 ONNA. All
          rights reserved
        </div>
      </div>

      {/* Bottom-right: clocks sit directly above Privacy Policy. */}
      <div
        style={{
          position: CHROME_POSITION,
          bottom: FOOTER_BOTTOM,
          right: MARGIN,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 8,
          opacity: showChrome ? 1 : 0,
          transition: "opacity 450ms ease",
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", gap: IS_MOBILE ? 12 : 24, fontFamily: SYSTEM_FONT }}>
          <span className="home-clock" style={{ color: textColor, mixBlendMode: blend }}>
            DXB {dxb}
          </span>
          <span className="home-clock" style={{ color: textColor, mixBlendMode: blend }}>
            NYC {nyc}
          </span>
        </div>

        <Link
          to="/privacy"
          className="home-nav-link home-link"
          style={{ fontFamily: FONT, color: textColor, mixBlendMode: blend }}
        >
          Privacy Policy
        </Link>
      </div>
    </>
  );
}

export default SiteChrome;
