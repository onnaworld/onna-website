import { useEffect, useRef, useState } from "react";

const SIZE = 22; // O diameter, px
const SPEED = 160; // px per second
const TOP = 20; // px from top of page
const DOT_SPACING = 8; // px between trail dots
const DOT_SIZE = 7; // tiny trailing O graphic
const TRAIL_GAP = 20; // px of clear space kept directly behind the O
const EDGE_MARGIN = 24; // px gap kept from the right edge before bouncing
const BOUNCE_MS = 220;
const WORDMARK_WIDTH = 72;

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

  const frontX = xRef.current + SIZE / 2;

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
      {dotsRef.current
        .filter((d) => frontX - d.x > TRAIL_GAP)
        .map((d) => (
          <img
            key={d.id}
            src="/onna-mark.png"
            alt=""
            style={{
              position: "absolute",
              left: d.x - DOT_SIZE / 2,
              top: TOP + SIZE / 2 - DOT_SIZE / 2,
              width: DOT_SIZE,
              height: DOT_SIZE,
              opacity: phase === "reveal" ? 0 : 1,
              transition: "opacity 0.4s ease",
            }}
          />
        ))}

      {phase !== "reveal" && (
        <img
          src="/onna-mark.png"
          alt=""
          style={{
            position: "absolute",
            left: xRef.current,
            top: TOP,
            width: SIZE,
            height: SIZE,
            transform: `rotate(${rotationRef.current}deg) scale(${phase === "bounce" ? "0.72,1.18" : "1,1"})`,
            transformOrigin: "center",
            transition: phase === "bounce" ? `transform ${BOUNCE_MS}ms ease` : "none",
          }}
        />
      )}

      {phase === "reveal" && (
        <img
          src="/onna-wordmark.png"
          alt="ONNA"
          style={{
            position: "absolute",
            right: EDGE_MARGIN,
            top: TOP + SIZE / 2,
            width: WORDMARK_WIDTH,
            transform: "translateY(-50%) scale(1)",
            opacity: 1,
            animation: "onna-reveal 0.5s ease",
          }}
        />
      )}
    </div>
  );
}

export default IntroAnimation;
