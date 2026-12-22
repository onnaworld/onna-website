import { useEffect, useRef, useState } from "react";

const SIZE = 140; // O diameter while rolling, px — confirmed right size, don't scale this by viewport
export const MARGIN = 80; // unified page frame margin — left/right/top/bottom everywhere
export const ROW1_TOP = 96; // top offset for the row holding ONNA (left) and the settled O (right)
export const LINE_Y = 206; // the PERMANENT static divider line's vertical center — below row 1
export const HEADINGS_TOP = 276; // top offset for the Work/Information/Careers row, below that line
export const HEADINGS_RIGHT = MARGIN + 96; // headings sit further in from the edge than the logo/O
const SPEED = 1500; // px per second — constant roll speed (wider screens just take longer)
const DOT_SPACING = 20; // px between trail dots, measured along the path
const DOT_SIZE = 42; // trailing dot graphic
const TRAIL_GAP = 70; // px of clear space kept directly behind the O
const BOUNCE_MS = 220;
const RISE_MS = 550; // bounce -> slides up to row 1, rotation resets upright
const MAX_DT = 40; // ms — see comment in the rolling step below

// Two separate things share the word "dotted line" here, worth keeping
// straight:
//  1. The ROLL TRAIL — ephemeral dots left behind by the O as it rolls,
//     only visible during the intro, starting off the left edge at the
//     vertical MIDDLE of the page (not near the header) and rolling
//     right to the margin, where it bounces then slides up to settle
//     next to ONNA in row 1, upright.
//  2. The PERMANENT divider line (LINE_Y, rendered by Home.jsx, not
//     here) that sits below row 1 and above the Work/Information/
//     Careers row for good, unrelated to the animation's path.
function IntroAnimation({ onSettled }) {
  const [, setTick] = useState(0);
  const [phase, setPhase] = useState("rolling"); // rolling -> bounce -> rising -> settled

  const startRef = useRef(null); // { x, y } — mid-height roll start, read once at mount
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
          phaseRef.current = "rising";
          setPhase("rising");
          setTimeout(() => {
            phaseRef.current = "settled";
            setPhase("settled");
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

  const showTrail = phase === "rolling" || phase === "bounce";
  const frontX = xRef.current + SIZE / 2;
  const travelled = frontX - (startRef.current.x + SIZE / 2);
  const dotCount = showTrail ? Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1) : 0;
  const dots = Array.from({ length: dotCount }, (_, i) => startRef.current.x + SIZE / 2 + i * DOT_SPACING);

  const risenOrSettled = phase === "rising" || phase === "settled";
  const top = risenOrSettled ? ROW1_TOP : startRef.current.y - SIZE / 2;
  const rotation = risenOrSettled ? 0 : rotationRef.current;
  const scale = phase === "bounce" ? "0.72,1.18" : "1,1";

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
            top: startRef.current.y - DOT_SIZE / 2,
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
          transform: `rotate(${rotation}deg) scale(${scale})`,
          transformOrigin: "center",
          transition:
            phase === "bounce"
              ? `transform ${BOUNCE_MS}ms ease`
              : phase === "rising"
              ? `top ${RISE_MS}ms cubic-bezier(.3,.7,.2,1), transform ${RISE_MS}ms cubic-bezier(.3,.7,.2,1)`
              : "none",
        }}
      />
    </div>
  );
}

export default IntroAnimation;
