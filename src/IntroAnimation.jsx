import { useEffect, useRef, useState } from "react";

const SIZE = 22; // O diameter, px
const STROKE = 4.5;
const SPEED = 160; // px per second
const TOP = 20; // px from top of page
const DOT_SPACING = 16; // px between trail dots
const DOT_SIZE = 5;
const EDGE_MARGIN = 24; // px gap kept from the right edge before bouncing
const BOUNCE_MS = 220;
const WORDMARK_WIDTH = 150;

function IntroAnimation() {
  const [, setTick] = useState(0);
  const [phase, setPhase] = useState("rolling"); // rolling -> bounce -> reveal
  const xRef = useRef(-SIZE);
  const rotationRef = useRef(0);
  const dotsRef = useRef([]);
  const distSinceDotRef = useRef(0);
  const lastFrameRef = useRef(null);
  const rafRef = useRef(null);
  const phaseRef = useRef("rolling");

  useEffect(() => {
    const endX = window.innerWidth - SIZE - EDGE_MARGIN;

    const step = (now) => {
      if (phaseRef.current !== "rolling") return;
      if (lastFrameRef.current == null) lastFrameRef.current = now;
      const dt = now - lastFrameRef.current;
      lastFrameRef.current = now;

      const travel = (SPEED * dt) / 1000;
      let x = xRef.current + travel;
      if (x >= endX) x = endX;
      xRef.current = x;

      const degPerPx = 180 / (Math.PI * (SIZE / 2));
      rotationRef.current = (rotationRef.current + travel * degPerPx) % 360;

      distSinceDotRef.current += travel;
      while (distSinceDotRef.current >= DOT_SPACING) {
        distSinceDotRef.current -= DOT_SPACING;
        dotsRef.current.push({ id: dotsRef.current.length, x: x + SIZE / 2 });
      }

      setTick((t) => t + 1);

      if (x >= endX) {
        phaseRef.current = "bounce";
        setPhase("bounce");
        setTimeout(() => {
          phaseRef.current = "reveal";
          setPhase("reveal");
        }, BOUNCE_MS);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: "0 0 auto 0",
        height: TOP * 2 + SIZE,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {dotsRef.current.map((d) => (
        <div
          key={d.id}
          style={{
            position: "absolute",
            left: d.x - DOT_SIZE / 2,
            top: TOP + SIZE / 2 - DOT_SIZE / 2,
            width: DOT_SIZE,
            height: DOT_SIZE,
            borderRadius: "50%",
            background: "#000",
            opacity: phase === "reveal" ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        />
      ))}

      {phase !== "reveal" && (
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          style={{
            position: "absolute",
            left: xRef.current,
            top: TOP,
            transform: `rotate(${rotationRef.current}deg) scale(${phase === "bounce" ? "0.72,1.18" : "1,1"})`,
            transformOrigin: "center",
            transition: phase === "bounce" ? `transform ${BOUNCE_MS}ms ease` : "none",
          }}
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={SIZE / 2 - STROKE / 2}
            fill="none"
            stroke="#000"
            strokeWidth={STROKE}
          />
        </svg>
      )}

      {phase === "reveal" && (
        <img
          src="/onna-wordmark.png"
          alt="ONNA"
          style={{
            position: "absolute",
            left: "50%",
            top: TOP + SIZE / 2,
            width: WORDMARK_WIDTH,
            transform: "translate(-50%, -50%) scale(1)",
            opacity: 1,
            animation: "onna-reveal 0.5s ease",
          }}
        />
      )}
    </div>
  );
}

export default IntroAnimation;
