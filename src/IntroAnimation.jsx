import { useEffect, useRef, useState } from "react";

const SIZE = 140; // O diameter while rolling, px — confirmed right size, don't scale this by viewport
export const MARGIN = 80; // unified page frame margin — left/right/top/bottom everywhere
// Order, top to bottom: dotted trail + settled O (row 0) -> ONNA logo
// and Work/Information/Careers sharing one row underneath it (row 1),
// adjacent to each other.
export const ROW1_TOP = 108; // top offset for the dotted trail + settled O
export const LOGO_TOP = 208; // ONNA logo — shares a row with the headings, below the trail
export const LOGO_LEFT = MARGIN + 24; // nudged in a touch further than the base margin
export const HEADINGS_TOP = LOGO_TOP; // same row as the logo, adjacent to it
export const HEADINGS_RIGHT = MARGIN + 96; // headings sit further in from the edge than the logo/O
const SPEED = 1500; // px per second — constant roll speed (wider screens just take longer)
const DOT_SPACING = 20; // px between trail dots, measured along the path
const DOT_SIZE = 42; // trailing dot graphic
const TRAIL_GAP = 70; // px of clear space kept directly behind the O
const BOUNCE_MS = 220;
const RISE_MS = 550; // bounce -> slides up to row 1, rotation resets upright
const MAX_DT = 40; // ms — see comment in the rolling step below

// The O starts off the left edge at the vertical middle of the page
// and rolls right to the margin, trailing dots behind it. At the
// margin it bounces, then the WHOLE trail — O and dots together —
// rises up to row 1 and stays there for good (the dots don't vanish
// or get swapped for a separate static line; they move with the O).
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

  const frontX = xRef.current + SIZE / 2;
  const travelled = frontX - (startRef.current.x + SIZE / 2);
  const dotCount = Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1);
  // Clipped to MARGIN so the trail never renders past the page's left
  // inset, same as everything else.
  const dots = Array.from({ length: dotCount }, (_, i) => startRef.current.x + SIZE / 2 + i * DOT_SPACING).filter(
    (dx) => dx - DOT_SIZE / 2 >= MARGIN
  );

  const risenOrSettled = phase === "rising" || phase === "settled";
  const top = risenOrSettled ? ROW1_TOP : startRef.current.y - SIZE / 2;
  const dotTop = risenOrSettled ? ROW1_TOP + SIZE / 2 - DOT_SIZE / 2 : startRef.current.y - DOT_SIZE / 2;
  const rotation = risenOrSettled ? 0 : rotationRef.current;
  const scale = phase === "bounce" ? "0.72,1.18" : "1,1";
  const riseTransition = `top ${RISE_MS}ms cubic-bezier(.3,.7,.2,1)`;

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
            top: dotTop,
            width: DOT_SIZE,
            height: DOT_SIZE,
            transition: phase === "rising" ? riseTransition : "none",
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
              ? `${riseTransition}, transform ${RISE_MS}ms cubic-bezier(.3,.7,.2,1)`
              : "none",
        }}
      />
    </div>
  );
}

export default IntroAnimation;
