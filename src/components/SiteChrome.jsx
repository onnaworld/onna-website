import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

// The real homepage's chrome (rolling O, Work/Information/Careers,
// footer), shared so every route is pixel-identical — no separate
// "ONNA" wordmark anywhere (the home page doesn't show one either),
// no permanent dotted line, same O placement/size, same margins.
//
// One breakpoint, reactive, shared by both CSS and JS. Previously the
// mobile/desktop switch here was computed ONCE at module load from
// window.innerWidth < 640, while ContactSheet's CSS media queries
// used max-width:767px — two different thresholds that never agreed,
// and a value that was frozen at first paint rather than responding
// to an actual resize (a window dragged from iMac-width down to
// laptop-width, or a device rotated, kept the chrome laid out for
// whatever size the page happened to load at). useChromeMetrics below
// is the single source of truth every page reads from, and it updates
// live via matchMedia.
export const BREAKPOINT = 767;

function computeMetrics(isMobile) {
  const MARGIN = isMobile ? 16 : 48;
  const SIZE = isMobile ? 36 : 52; // the O mark — slick and thin, not a hero-sized logo
  const HEADER_BAR = isMobile ? 64 : 88;
  // Mobile footer stacks copyright / clocks+Privacy onto two lines
  // instead of squeezing everything into one row — needs the extra
  // height.
  const FOOTER_BAR = isMobile ? 78 : 68;
  const oTop = (HEADER_BAR - SIZE) / 2 - (isMobile ? 10 : 14); // nudged up slightly so the nav line sits under it within the same bar, both roughly centered as a pair
  return {
    isMobile,
    // Always fixed: the bar itself now has a real background (solid
    // on every page but Home, which stays transparent) so it actually
    // masks whatever scrolls underneath instead of raw text floating
    // over content with nothing behind it.
    position: "fixed",
    MARGIN,
    SIZE,
    HEADER_BAR,
    FOOTER_BAR,
    oTop,
    DOT_SPACING: isMobile ? 10 : 16,
    DOT_SIZE: isMobile ? 20 : 32,
    TRAIL_GAP: isMobile ? 32 : 56,
    HEADINGS_TOP: oTop + SIZE + (isMobile ? 6 : 8), // nav sits just under the O within the thin bar
    CONTENT_TOP: isMobile ? HEADER_BAR + 20 : HEADER_BAR + 30, // where page body content starts on subpages, clearing the thin header bar
    navGap: isMobile ? 14 : 28,
    clockGap: isMobile ? 10 : 20,
    // Subpage body content (Information/Careers/Privacy/Work) gets a
    // touch more side breathing room than the fixed header/footer
    // bar's own MARGIN — Home is exempt, it doesn't use this at all.
    CONTENT_MARGIN: isMobile ? 24 : 64,
    // Desktop: narrow enough that the statement wraps to two lines,
    // not one, on an otherwise very wide screen. Mobile needs the
    // opposite treatment — the viewport itself is already narrow, so
    // the same vw fraction would wrap it into a dozen tiny lines.
    bioMaxWidth: isMobile ? "82vw" : "38vw",
  };
}

// Every page (SiteChrome itself included) calls this instead of
// importing static constants, so every one of them re-renders
// together, in sync, on the same live breakpoint, the instant the
// window crosses it — in Chrome, Safari, or anywhere else, at any
// size from a phone up through an iMac.
export function useChromeMetrics() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= BREAKPOINT
  );
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${BREAKPOINT}px)`);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    setIsMobile(mq.matches); // in case it changed between the initial state and this effect running
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return computeMetrics(isMobile);
}

const SPEED = 640; // px/s during the roll (slowed again from 780)
const BOUNCE_MS = 360;
const RISE_MS = 960; // bounce -> rises to the corner, upright
const MAX_DT = 40;
const SEEN_KEY = "onna-intro-seen"; // sessionStorage — one play per browser session, site-wide

// The whole fixed header/footer bar — nav links, copyright, clocks,
// Privacy Policy — uses this one system stack, not the Unica77 display
// font every other page already abandoned (missing glyphs for ":",
// "&", "@", "©"). Keeps the chrome's typeface consistent with itself
// and with the body copy on every page beneath it.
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

function RollSettleIntro({ onSettled, invert, metrics }) {
  const { MARGIN, SIZE, DOT_SPACING, DOT_SIZE, TRAIL_GAP, position, oTop } = metrics;
  const navigate = useNavigate();
  const [, setTick] = useState(0);
  const alreadySeenRef = useRef(
    typeof window !== "undefined" && window.sessionStorage?.getItem(SEEN_KEY) === "1"
  );
  const [hovered, setHovered] = useState(false); // corner O: small turn on hover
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
  const top = risenOrSettled ? oTop : startRef.current.y - SIZE / 2;
  const dotTop = startRef.current.y - DOT_SIZE / 2;
  // Settled in the corner: a slight turn while hovered, eased back on leave.
  const rotation = risenOrSettled ? (phase === "settled" && hovered ? -40 : 0) : rotationRef.current;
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
      style={{ position, inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 50 }}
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
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "absolute",
          left: xRef.current,
          top,
          width: SIZE,
          height: SIZE,
          pointerEvents: phase === "settled" ? "auto" : "none",
          cursor: phase === "settled" ? 'url("/onna-cursor.png") 8 8, pointer' : 'url("/onna-cursor.png") 8 8, default',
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
              : phase === "settled"
              ? "transform 450ms cubic-bezier(.3,.7,.2,1)"
              : "none",
        }}
      />
    </div>
  );
}

// textColor/blend let Home (over video) use white+difference while
// subpages (over a plain white background) use plain black text.
// barColor: the thin header/footer bar's own fill — transparent on
// Home (it has its own dark video + gradient doing this job), or
// matching whatever the page's background actually is everywhere
// else, so the bar genuinely hides scrolled content behind it instead
// of a blur/fade trying to approximate that.
function SiteChrome({ onReady, leftExtra, textColor = "#111", blend = "normal", invertO = false, barColor = "#FAF9F6" }) {
  const { pathname } = useLocation();
  const [showChrome, setShowChrome] = useState(false);
  const dxb = useClock("Asia/Dubai");
  const nyc = useClock("America/New_York");
  const metrics = useChromeMetrics();
  const { MARGIN, HEADER_BAR, FOOTER_BAR, HEADINGS_TOP, position, navGap, clockGap, bioMaxWidth, isMobile } = metrics;

  const handleSettled = () => {
    setShowChrome(true);
    onReady?.();
  };

  // Crisp, flat bar — no soft fade at the inner edge, a hard cutoff.
  const headerBarBg = barColor;
  const footerBarBg = barColor;

  return (
    <>
      <RollSettleIntro onSettled={handleSettled} invert={invertO} metrics={metrics} />

      {/* Thin header bar — rolls with scroll, hides content behind it. */}
      <div
        aria-hidden="true"
        style={{
          position,
          top: 0,
          left: 0,
          right: 0,
          height: HEADER_BAR,
          background: headerBarBg,
          pointerEvents: "none",
          zIndex: 40,
        }}
      />

      {/* Thin footer bar — same treatment, pinned to the bottom. */}
      <div
        aria-hidden="true"
        style={{
          position,
          bottom: 0,
          left: 0,
          right: 0,
          height: FOOTER_BAR,
          background: footerBarBg,
          pointerEvents: "none",
          zIndex: 40,
        }}
      />

      <div
        style={{
          position,
          top: HEADINGS_TOP,
          right: MARGIN,
          display: "flex",
          gap: navGap,
          fontFamily: SYSTEM_FONT,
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

      {/* Page-specific content (e.g. the homepage bio) sits above the
          footer bar — it's multi-line, too tall to live inside a thin
          bar, so only the single-line copyright/clocks/privacy go
          inside that. */}
      {leftExtra && (
        <div
          style={{
            position,
            bottom: FOOTER_BAR + 24,
            left: MARGIN,
            maxWidth: bioMaxWidth,
            opacity: showChrome ? 1 : 0,
            transition: "opacity 450ms ease",
            zIndex: 50,
          }}
        >
          {leftExtra}
        </div>
      )}

      {/* Inside the footer bar: on desktop, copyright left / clocks +
          Privacy Policy right, one row, vertically centered. On mobile
          there isn't room for all of that on one line without
          squeezing, so it stacks onto two: copyright above, clocks +
          Privacy Policy below — each row still its own flex line. */}
      <div
        style={{
          position,
          bottom: 0,
          left: 0,
          right: 0,
          height: FOOTER_BAR,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "flex-start" : "center",
          justifyContent: isMobile ? "center" : "space-between",
          gap: isMobile ? 6 : 0,
          paddingInline: MARGIN,
          opacity: showChrome ? 1 : 0,
          transition: "opacity 450ms ease",
          zIndex: 50,
        }}
      >
        <div className="home-copyright" style={{ fontFamily: SYSTEM_FONT, color: textColor, mixBlendMode: blend }}>
          &copy; {new Date().getFullYear()} ONNA. All rights reserved
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: clockGap * 1.4,
            ...(isMobile && { width: "100%", justifyContent: "space-between" }),
          }}
        >
          <div style={{ display: "flex", gap: clockGap, fontFamily: SYSTEM_FONT }}>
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
            style={{ fontFamily: SYSTEM_FONT, color: textColor, mixBlendMode: blend }}
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </>
  );
}

export default SiteChrome;
