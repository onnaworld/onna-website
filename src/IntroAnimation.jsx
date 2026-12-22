import { useEffect, useRef, useState } from "react";

const SIZE = 44; // O diameter, px
const START_X = -SIZE;
// The roll covers the full width of the browser window in a FIXED total
// duration, rather than at a fixed px/s speed — a constant speed takes
// proportionally longer to finish on a wider screen (a 2600px-wide monitor
// took over 15s), which read as "it doesn't reach the end" to anyone who
// didn't wait that long. A fixed duration means it always finishes at the
// same pace no matter how wide the window is.
const ROLL_MS = 8000;
const TOP = 30; // px from top of page
const DOT_SPACING = 10; // px between trail dots, measured along the path
const DOT_SIZE = 16; // trailing dot graphic
const TRAIL_GAP = 14; // px of clear space kept directly behind the O
const EDGE_MARGIN = 24; // px gap kept from the right edge before bouncing
const BOUNCE_MS = 220;
const WORDMARK_WIDTH = 72;
// Browsers throttle/pause requestAnimationFrame while a tab is backgrounded
// (switching apps, switching browser tabs). Without a cap, the next frame's
// `dt` can be seconds long, producing one giant jump in x with no dots
// filled in along the way — a visible gap in the trail. Clamping dt means a
// backgrounded tab just pauses the animation instead of jumping it forward.
const MAX_DT = 40; // ms

function IntroAnimation() {
  const [, setTick] = useState(0);
  const [phase, setPhase] = useState("rolling"); // rolling -> bounce -> reveal
  const xRef = useRef(START_X);
  const rotationRef = useRef(0);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef(null);
  const rafRef = useRef(null);
  const phaseRef = useRef("rolling");

  useEffect(() => {
    // Read the current window width every frame rather than once at mount —
    // a width captured only on mount goes stale if the window is resized
    // (or hasn't settled to its final size yet) before the O reaches it,
    // making the bounce happen short of — or past — the actual right edge.
    const step = (now) => {
      if (phaseRef.current !== "rolling") return;
      if (lastFrameRef.current == null) lastFrameRef.current = now;
      const dt = Math.min(now - lastFrameRef.current, MAX_DT);
      lastFrameRef.current = now;

      elapsedRef.current += dt;
      const progress = Math.min(1, elapsedRef.current / ROLL_MS);

      const endX = window.innerWidth - SIZE - EDGE_MARGIN;
      const prevX = xRef.current;
      const x = START_X + progress * (endX - START_X);
      xRef.current = x;

      const travel = x - prevX;
      const degPerPx = 180 / (Math.PI * (SIZE / 2));
      rotationRef.current = (rotationRef.current + travel * degPerPx) % 360;

      setTick((t) => t + 1);

      if (progress >= 1) {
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

  // Dot positions are derived from distance travelled, not pushed
  // incrementally frame-by-frame — every dot sits on a fixed DOT_SPACING
  // grid from the start, so spacing is exact regardless of frame timing.
  const frontX = xRef.current + SIZE / 2;
  const travelled = frontX - (START_X + SIZE / 2);
  const dotCount = Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1);
  const dots = Array.from({ length: dotCount }, (_, i) => START_X + SIZE / 2 + i * DOT_SPACING);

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
      {phase !== "reveal" &&
        dots.map((dx, i) => (
          <img
            key={i}
            src="/dot-small.svg"
            alt=""
            style={{
              position: "absolute",
              left: dx - DOT_SIZE / 2,
              top: TOP + SIZE - DOT_SIZE / 2 - 5,
              width: DOT_SIZE,
              height: DOT_SIZE,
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
            transform: "translateY(-50%)",
          }}
        />
      )}
    </div>
  );
}

export default IntroAnimation;
