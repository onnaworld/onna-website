import { useEffect, useRef, useState } from "react";
import { FONT } from "../font";

// Experimental alternative to Home.jsx, kept at /home-test for
// comparison rather than replacing the live homepage. Same rolling O
// as the real site (off the left edge, across the vertical middle,
// trailing dots) but instead of bouncing and settling into a header,
// it bounces then rolls straight up and off the top of the page,
// revealing a full-bleed looping showreel with the bio overlaid in
// white on top.

const SIZE = 140;
const MARGIN = 80;
const SPEED = 1500; // px/s during the roll
const DOT_SPACING = 20;
const DOT_SIZE = 42;
const TRAIL_GAP = 70;
const BOUNCE_MS = 220;
const EXIT_MS = 650; // bounce -> rolls up and off the top
const MAX_DT = 40;

const BIO = (
  <>
    ONNA is a creative production company based in <strong>Dubai</strong> and <strong>New York</strong>. Working
    across fashion, luxury, hospitality, and culture, the studio produces campaigns, films, photography, and branded
    content designed to translate across international markets.
  </>
);

function RollExitIntro({ onExited }) {
  const [, setTick] = useState(0);
  const [phase, setPhase] = useState("rolling"); // rolling -> bounce -> exiting -> gone

  const startRef = useRef(null);
  const xRef = useRef(0);
  const rotationRef = useRef(0);
  const lastFrameRef = useRef(null);
  const rafRef = useRef(null);
  const phaseRef = useRef("rolling");

  if (startRef.current == null) {
    const h = typeof window !== "undefined" ? window.innerHeight : 800;
    startRef.current = { x: -SIZE, y: h / 2 };
    xRef.current = startRef.current.x;
  }

  useEffect(() => {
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
          phaseRef.current = "exiting";
          setPhase("exiting");
          setTimeout(() => {
            phaseRef.current = "gone";
            setPhase("gone");
            onExited?.();
          }, EXIT_MS);
        }, BOUNCE_MS);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;

  const exiting = phase === "exiting";
  const top = exiting ? -SIZE * 2 : startRef.current.y - SIZE / 2;
  const opacity = exiting ? 0 : 1;
  const scale = phase === "bounce" ? "0.72,1.18" : "1,1";

  const frontX = xRef.current + SIZE / 2;
  const travelled = frontX - (startRef.current.x + SIZE / 2);
  const dotCount = exiting ? 0 : Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1);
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
            top: startRef.current.y - DOT_SIZE / 2,
            width: DOT_SIZE,
            height: DOT_SIZE,
            opacity,
            transition: exiting ? `opacity ${EXIT_MS}ms ease` : "none",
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
          opacity,
          transform: `rotate(${rotationRef.current}deg) scale(${scale})`,
          transformOrigin: "center",
          transition:
            phase === "bounce"
              ? `transform ${BOUNCE_MS}ms ease`
              : exiting
              ? `top ${EXIT_MS}ms cubic-bezier(.4,0,1,1), opacity ${EXIT_MS}ms ease`
              : "none",
        }}
      />
    </div>
  );
}

function HomeTest() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#FAF9F6" }}>
      <RollExitIntro onExited={() => setRevealed(true)} />

      {revealed && (
        <div style={{ position: "fixed", inset: 0, zIndex: 10 }}>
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
              background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 40%)",
              pointerEvents: "none",
            }}
          />

          <p
            className="home-bio"
            style={{
              position: "absolute",
              top: MARGIN,
              left: MARGIN,
              right: MARGIN,
              margin: 0,
              fontFamily: FONT,
              lineHeight: 1.35,
              color: "#fff",
              opacity: 0,
              animation: "homeTestBioIn 600ms ease 150ms forwards",
            }}
          >
            {BIO}
          </p>
        </div>
      )}

      <style>{`
        @keyframes homeTestBioIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default HomeTest;
