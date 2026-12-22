import { useEffect, useRef, useState } from "react";

const SIZE = 140; // O diameter while rolling, px — confirmed right size, don't scale this by viewport
export const MARGIN = 64; // unified page frame margin — left/right/top/bottom everywhere
export const ROW1_TOP = 72; // top offset for the row holding ONNA (left) and the settled O (right)
export const DOTS_Y = 200; // the dotted roll line's vertical center — sits below row 1
export const HEADINGS_TOP = 280; // top offset for the Work/Information/Careers row, below the dots
const SPEED = 1500; // px per second — constant roll speed (wider screens just take longer)
const ROLL_START_FRACTION = 0.6; // roll starts partway across the page, not dead-center
const DOT_SPACING = 20; // px between trail dots, measured along the path
const DOT_SIZE = 42; // trailing dot graphic
const TRAIL_GAP = 20; // px of clear space kept directly behind the O
const BOUNCE_MS = 220;
const RISE_MS = 550; // bounce -> slides up to row 1, rotation resets upright
const MAX_DT = 40; // ms — see comment in the rolling step below

// Vertical model: ONNA logo sits in row 1 (above the dotted line). The O
// rolls along the dotted line itself — same height as the dots, not
// above them — starting partway across the page, then at the right
// margin it bounces and slides UP into row 1 next to where ONNA sits,
// landing upright. The Work/Information/Careers row sits below the
// dotted line, not in row 1. All of this (and the fade-in chain after
// onSettled) uses the same MARGIN on every edge.
function IntroAnimation({ onSettled }) {
  const [, setTick] = useState(0);
  const [phase, setPhase] = useState("rolling"); // rolling -> bounce -> rising -> settled

  const startXRef = useRef(null);
  const xRef = useRef(0);
  const rotationRef = useRef(0);
  const lastFrameRef = useRef(null);
  const rafRef = useRef(null);
  const phaseRef = useRef("rolling");

  if (startXRef.current == null) {
    const w = typeof window !== "undefined" ? window.innerWidth : 1200;
    startXRef.current = w * ROLL_START_FRACTION - SIZE / 2;
    xRef.current = startXRef.current;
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

  const frontX = xRef.current + SIZE / 2;
  const travelled = frontX - (startXRef.current + SIZE / 2);
  const dotCount = Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1);
  const dots = Array.from({ length: dotCount }, (_, i) => startXRef.current + SIZE / 2 + i * DOT_SPACING);

  const risenOrSettled = phase === "rising" || phase === "settled";
  const top = risenOrSettled ? ROW1_TOP : DOTS_Y - SIZE / 2;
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
            top: DOTS_Y - DOT_SIZE / 2,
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
