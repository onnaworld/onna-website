import { useEffect, useRef, useState } from "react";

const SIZE = 48;
const SPEED = 140; // px per second
const TOP = 24; // px from top of page
const DOT_INTERVAL = 50; // ms between dropped dots
const DOT_LIFETIME = 1400; // ms a dot takes to fully fade

function RollingO() {
  const [, setTick] = useState(0);
  const xRef = useRef(-SIZE);
  const rotationRef = useRef(0);
  const dotsRef = useRef([]);
  const lastDotAtRef = useRef(0);
  const lastFrameRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const step = (now) => {
      if (lastFrameRef.current == null) lastFrameRef.current = now;
      const dt = now - lastFrameRef.current;
      lastFrameRef.current = now;

      const width = window.innerWidth;
      let x = xRef.current + (SPEED * dt) / 1000;
      if (x > width + SIZE) x = -SIZE;
      xRef.current = x;

      const degPerPx = 180 / (Math.PI * (SIZE / 2));
      rotationRef.current = (rotationRef.current + (SPEED * dt) / 1000 * degPerPx) % 360;

      if (now - lastDotAtRef.current >= DOT_INTERVAL) {
        lastDotAtRef.current = now;
        dotsRef.current.push({ id: now, x: x + SIZE / 2, createdAt: now });
      }
      dotsRef.current = dotsRef.current.filter((d) => now - d.createdAt < DOT_LIFETIME);

      setTick((t) => t + 1);
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const now = performance.now();

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: `0 0 auto 0`,
        height: TOP * 2 + SIZE,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {dotsRef.current.map((d) => {
        const age = now - d.createdAt;
        const progress = age / DOT_LIFETIME;
        const opacity = Math.max(0, 1 - progress);
        const scale = 1 - progress * 0.5;
        return (
          <div
            key={d.id}
            style={{
              position: "absolute",
              left: d.x - 3,
              top: TOP + SIZE / 2 - 3,
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#000",
              opacity,
              transform: `scale(${scale})`,
            }}
          />
        );
      })}
      <img
        src="/onna-mark.png"
        alt=""
        style={{
          position: "absolute",
          left: xRef.current,
          top: TOP,
          width: SIZE,
          height: SIZE,
          transform: `rotate(${rotationRef.current}deg)`,
        }}
      />
    </div>
  );
}

export default RollingO;
