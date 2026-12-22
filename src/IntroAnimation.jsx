import { useEffect, useRef, useState } from "react";

const SIZE = 140; // O diameter while rolling, px — confirmed right size, don't scale this by viewport
const START_X = -SIZE;
const SPEED = 1500; // px per second — constant roll speed (wider screens just take longer)
const ROLL_CENTER_Y = 100; // the top rule line's vertical center, px
const DOT_SPACING = 20; // px between trail dots, measured along the path
const DOT_SIZE = 42; // trailing dot graphic
const TRAIL_GAP = 20; // px of clear space kept directly behind the O
const EDGE_MARGIN = 24; // px gap kept from the right edge before bouncing
const BOUNCE_MS = 220;
const MAX_DT = 40; // ms — see comment in the rolling step below

// Animation order: O rolls left-to-right across the top -> bounces and
// settles, staying visible, parked in the corner -> THEN the header
// (ONNA + nav) fades in -> then the bio -> then the showreel. Only the
// first beat (roll -> settle) lives here; the rest is a plain
// sequential fade chain the caller runs off onSettled.
function IntroAnimation({ onSettled }) {
  const [, setTick] = useState(0);
  const [phase, setPhase] = useState("rolling");

  const xRef = useRef(START_X);
  const rotationRef = useRef(0);
  const lastFrameRef = useRef(null);
  const rafRef = useRef(null);
  const phaseRef = useRef("rolling");

  useEffect(() => {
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
          onSettled?.();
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
  const travelled = frontX - (START_X + SIZE / 2);
  const dotCount = Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1);
  const dots = Array.from({ length: dotCount }, (_, i) => START_X + SIZE / 2 + i * DOT_SPACING);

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
          left: xRef.current,
          top: ROLL_CENTER_Y - SIZE / 2,
          width: SIZE,
          height: SIZE,
          transform: `rotate(${rotationRef.current}deg) scale(${phase === "bounce" ? "0.72,1.18" : "1,1"})`,
          transformOrigin: "center",
          transition: phase === "bounce" ? `transform ${BOUNCE_MS}ms ease` : "none",
        }}
      />
    </div>
  );
}

export default IntroAnimation;
