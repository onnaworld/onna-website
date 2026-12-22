import { useEffect, useRef, useState } from "react";

const SIZE = 140; // O diameter while rolling, px — confirmed right size, don't scale this by viewport
export const PAGE_PAD = 48; // unified page frame margin — left/right/top/bottom everywhere
const ROLL_LINE_Y = 200; // the roll/trail line's vertical center, px — sits below the header row
const SPEED = 1500; // px per second — constant roll speed (wider screens just take longer)
const DOT_SPACING = 20; // px between trail dots, measured along the path
const DOT_SIZE = 42; // trailing dot graphic
const TRAIL_GAP = 20; // px of clear space kept directly behind the O
const BOUNCE_MS = 220;
const RISE_MS = 550; // bounce -> slides up to the top, rotation resets upright
const MAX_DT = 40; // ms — see comment in the rolling step below

// Animation order: O starts halfway across the page and rolls right
// along a line below the header -> bounces at the (page-padding) right
// edge -> slides straight up to the top, landing upright (no leftover
// tilt from the roll) -> THEN the header (ONNA + nav) fades in above
// that settled position and the dotted trail below it, then the bio,
// then the showreel.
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
    startXRef.current = w / 2 - SIZE / 2;
    xRef.current = startXRef.current;
  }

  useEffect(() => {
    const step = (now) => {
      if (phaseRef.current !== "rolling") return;
      if (lastFrameRef.current == null) lastFrameRef.current = now;
      const dt = Math.min(now - lastFrameRef.current, MAX_DT);
      lastFrameRef.current = now;

      const endX = window.innerWidth - PAGE_PAD - SIZE;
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
  const top = risenOrSettled ? PAGE_PAD : ROLL_LINE_Y - SIZE / 2;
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
            top: ROLL_LINE_Y + SIZE / 2 - DOT_SIZE / 2 - 5,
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
