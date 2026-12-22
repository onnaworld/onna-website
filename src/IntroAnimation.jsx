import { useEffect, useRef, useState } from "react";

const SIZE = 140; // O diameter while rolling, px — confirmed right size, don't scale this by viewport
const SPEED = 1500; // px per second — constant roll speed once the actual rolling begins
// Landing page only, three-stage intro:
//  1. O starts centered in the viewport, then slides straight up onto
//     the top rule line.
//  2. The moment it lands on that line, the header (ONNA + nav) fades
//     in, and the O keeps rolling left-to-right across the top,
//     trailing dots, toward the right edge.
//  3. A beat later the bio + showreel fade in — this does NOT wait for
//     the O to finish its roll, so it reads as a quick three-step
//     reveal regardless of how long the O takes to cross a wide screen.
// At the right edge it bounces and stays parked there, visible, instead
// of fading away.
const ROLL_CENTER_Y = 100; // the top rule line's vertical center, px
const DOT_SPACING = 20; // px between trail dots, measured along the path
const DOT_SIZE = 42; // trailing dot graphic
const TRAIL_GAP = 20; // px of clear space kept directly behind the O
const EDGE_MARGIN = 24; // px gap kept from the right edge before bouncing
const PAUSE_MS = 350; // beat where the O sits centered before rising
const RISE_MS = 650; // center -> top-line slide
const HEADER_TO_BIO_MS = 450; // header reveal -> bio/showreel reveal
const BOUNCE_MS = 220;
const MAX_DT = 40; // ms, see rolling-phase comment below

function IntroAnimation({ onHeaderReveal, onBioReveal }) {
  const [, setTick] = useState(0);
  // center -> rising (slides up to the line) -> rolling (left-to-right,
  // trailing dots) -> bounce (squash at the right edge) -> settled
  // (stays visible, parked)
  const [phase, setPhase] = useState("center");

  const startRef = useRef(null); // { left, top } while centered/rising
  const xRef = useRef(0); // current left, px — meaningful once rolling
  const rollStartXRef = useRef(0); // x where the actual left-to-right roll began
  const rotationRef = useRef(0);
  const lastFrameRef = useRef(null);
  const rafRef = useRef(null);
  const phaseRef = useRef("center");

  if (startRef.current == null) {
    const w = typeof window !== "undefined" ? window.innerWidth : 1200;
    const h = typeof window !== "undefined" ? window.innerHeight : 800;
    startRef.current = { left: w / 2 - SIZE / 2, top: h / 2 - SIZE / 2 };
    xRef.current = startRef.current.left;
  }

  useEffect(() => {
    const t1 = setTimeout(() => {
      phaseRef.current = "rising";
      setPhase("rising");
    }, PAUSE_MS);

    const t2 = setTimeout(() => {
      // Landed on the line — header fades in now, and the actual
      // left-to-right roll starts from here.
      rollStartXRef.current = xRef.current;
      lastFrameRef.current = null;
      phaseRef.current = "rolling";
      setPhase("rolling");
      onHeaderReveal?.();

      setTimeout(() => onBioReveal?.(), HEADER_TO_BIO_MS);
    }, PAUSE_MS + RISE_MS);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== "rolling") return;
    const step = (now) => {
      if (phaseRef.current !== "rolling") return;
      if (lastFrameRef.current == null) lastFrameRef.current = now;
      const dt = Math.min(now - lastFrameRef.current, MAX_DT);
      lastFrameRef.current = now;

      const endX = window.innerWidth - SIZE - EDGE_MARGIN;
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
          phaseRef.current = "settled";
          setPhase("settled");
        }, BOUNCE_MS);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase]);

  // Dot positions are derived from distance travelled since rolling
  // started, not pushed incrementally frame-by-frame — every dot sits
  // on a fixed DOT_SPACING grid, so spacing is exact regardless of
  // frame timing.
  const rolling = phase === "rolling" || phase === "bounce" || phase === "settled";
  const travelled = rolling ? xRef.current - rollStartXRef.current : 0;
  const dotCount = Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1);
  const dots = Array.from({ length: dotCount }, (_, i) => rollStartXRef.current + i * DOT_SPACING);

  const left = phase === "center" ? startRef.current.left : xRef.current;
  const top = phase === "center" || phase === "rising" ? startRef.current.top : ROLL_CENTER_Y - SIZE / 2;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {dots.map((dx, i) => (
        <img
          key={i}
          src="/dot-small.svg"
          alt=""
          style={{
            position: "absolute",
            left: dx - DOT_SIZE / 2,
            top: ROLL_CENTER_Y + SIZE / 2 - DOT_SIZE / 2 - 5,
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
          left,
          top: phase === "rising" ? ROLL_CENTER_Y - SIZE / 2 : top,
          width: SIZE,
          height: SIZE,
          transform: `rotate(${rotationRef.current}deg) scale(${phase === "bounce" ? "0.72,1.18" : "1,1"})`,
          transformOrigin: "center",
          transition:
            phase === "rising"
              ? `top ${RISE_MS}ms cubic-bezier(.3,.7,.2,1)`
              : phase === "bounce"
              ? `transform ${BOUNCE_MS}ms ease`
              : "none",
        }}
      />
    </div>
  );
}

export default IntroAnimation;
