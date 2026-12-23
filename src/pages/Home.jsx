import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FONT } from "../font";

// Unica77 is missing a proper glyph for ":" (renders as a stray dot) —
// same bug as elsewhere on the site, so the clocks need the system
// font stack instead.
const SYSTEM_FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

function useClock(timeZone) {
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

// Rolling O over a slightly off-white background, starting off the
// left edge at the vertical middle of the page. At the right margin
// it bounces, then rises and stays parked in the top-right corner
// (trail dots are an opener-only flourish, gone once it settles).
// Once settled, a full-bleed looping showreel reveals behind
// everything, with Work/Information/Careers under the O, the bio +
// clocks anchored bottom-left/bottom-right over the video, and the
// usual footer. Plays once per browser session, same as every other
// route — navigating back here later renders already-settled.

const SIZE = 140;
const MARGIN = 80;
const SPEED = 1500; // px/s during the roll
const DOT_SPACING = 20;
const DOT_SIZE = 42;
const TRAIL_GAP = 70;
const BOUNCE_MS = 220;
const RISE_MS = 550; // bounce -> rises to the corner, upright
const HEADINGS_TOP = MARGIN + SIZE + 56;
const MAX_DT = 40;
const SEEN_KEY = "onna-intro-seen"; // sessionStorage — one play per browser session

const BIO = (
  <>
    ONNA is a creative production company based in <strong>Dubai</strong> and <strong>New York</strong>, working
    across fashion, luxury, hospitality, and culture. The studio produces campaigns, films, photography, and branded
    content designed to translate across international markets.
  </>
);

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Information", to: "/information" },
  { label: "Careers", to: "/careers" },
];

function RollSettleIntro({ onSettled }) {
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
      style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 50 }}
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
        alt=""
        style={{
          position: "absolute",
          left: xRef.current,
          top,
          width: SIZE,
          height: SIZE,
          // Only once it's parked over the video — during the opener it's
          // still against the plain off-white background, where this
          // would make it disappear (a pure-black shape blended with
          // "difference" is a no-op) or vanish into white (inverted).
          // invert(1) first turns the black ring white, so blended with
          // "difference" against the video it reads as a true color
          // inversion of whatever's behind it, not just a passthrough.
          filter: phase === "settled" ? "invert(1)" : "none",
          mixBlendMode: phase === "settled" ? "difference" : "normal",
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

function Home() {
  const [revealed, setRevealed] = useState(false);
  const dxb = useClock("Asia/Dubai");
  const nyc = useClock("America/New_York");

  return (
    <div style={{ minHeight: "100vh", background: "#FAF9F6" }}>
      <RollSettleIntro onSettled={() => setRevealed(true)} />

      {revealed && (
        <div style={{ position: "fixed", inset: 0, zIndex: 10, opacity: 0, animation: "homeIn 600ms ease forwards" }}>
          <video
            src="/onna-showreel.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* White text needs this to stay legible over bright footage. */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0.4) 100%)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: HEADINGS_TOP,
              right: MARGIN,
              display: "flex",
              gap: 36,
              fontFamily: FONT,
              zIndex: 40,
            }}
          >
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="home-nav-link home-hover-link"
                style={{ letterSpacing: "0.04em", color: "#fff", textDecoration: "none", whiteSpace: "nowrap" }}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Bottom-left stack: bio sits directly above the copyright line. */}
          <div
            style={{
              position: "absolute",
              bottom: MARGIN,
              left: MARGIN,
              maxWidth: 1960,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 36,
            }}
          >
            <p
              className="home-bio"
              style={{
                margin: 0,
                fontFamily: FONT,
                lineHeight: 1.35,
                color: "#fff",
                textAlign: "left",
              }}
            >
              {BIO}
            </p>

            <div className="home-nav-link" style={{ fontFamily: FONT, color: "#fff", mixBlendMode: "difference" }}>
              <span style={{ fontFamily: "\"Helvetica Neue\", Helvetica, Arial, sans-serif" }}>&copy;</span> 2027 ONNA.
              All rights reserved
            </div>
          </div>

          {/* Bottom-right stack: clocks sit directly above Privacy Policy. */}
          <div
            style={{
              position: "absolute",
              bottom: MARGIN,
              right: MARGIN,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", gap: 48, fontFamily: SYSTEM_FONT }}>
              <span className="home-bio" style={{ color: "#fff" }}>
                DXB {dxb}
              </span>
              <span className="home-bio" style={{ color: "#fff" }}>
                NYC {nyc}
              </span>
            </div>

            <Link
              to="/privacy"
              className="home-nav-link home-link"
              style={{ fontFamily: FONT, color: "#fff", mixBlendMode: "difference" }}
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @keyframes homeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default Home;
