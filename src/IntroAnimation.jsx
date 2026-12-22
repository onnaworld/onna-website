import { useEffect, useRef, useState } from "react";

// Every size below is expressed relative to viewport width via `scale`
// instead of as a fixed px value — fixed px looks reasonable on whatever
// screen it was tuned on, then reads as tiny on a large/high-res monitor
// and oversized on a small one. `scale` is computed once at mount from the
// actual window width, clamped so it never gets absurdly small or large.
const BASE_WIDTH = 1500; // the viewport width these ratios were tuned against
const MIN_SCALE = 0.8;
const MAX_SCALE = 2.6;
const computeScale = () => {
  if (typeof window === "undefined") return 1;
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, window.innerWidth / BASE_WIDTH));
};

const BOUNCE_MS = 220;
const PUSH_UP_MS = 500;
// Browsers throttle/pause requestAnimationFrame while a tab is backgrounded
// (switching apps, switching browser tabs). Without a cap, the next frame's
// `dt` can be seconds long, producing one giant jump in x with no dots
// filled in along the way — a visible gap in the trail. Clamping dt means a
// backgrounded tab just pauses the animation instead of jumping it forward.
const MAX_DT = 40; // ms

function IntroAnimation({ onSettled }) {
  const [, setTick] = useState(0);
  const [scale] = useState(computeScale);
  // rolling (across the middle) -> bounce (squash at the end) ->
  // pushUp (slides up to the top-right corner, growing as it goes) ->
  // settled (O rests, enlarged, permanently in the corner)
  const [phase, setPhase] = useState("rolling");

  const SIZE = 140 * scale; // O diameter while rolling, px
  const FINAL_SIZE = 190 * scale; // O diameter once settled in the corner, px
  const FINAL_RIGHT = 70 * scale; // final right-edge margin, px
  const START_X = -SIZE;
  const SPEED = 760 * scale; // px per second — constant roll speed (wider screens just take longer)
  const TOP = 110 * scale; // final resting distance from the top of the page, px
  const DOT_SPACING = 20 * scale; // px between trail dots, measured along the path
  const DOT_SIZE = 42 * scale; // trailing dot graphic
  const TRAIL_GAP = 20 * scale; // px of clear space kept directly behind the O
  const EDGE_MARGIN = 24 * scale; // px gap kept from the right edge before bouncing

  const xRef = useRef(START_X);
  const sizeRef = useRef(SIZE);
  const rotationRef = useRef(0);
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
          phaseRef.current = "pushUp";
          // Target the final corner position/size now — the push-up
          // transition animates left/top/width/height/rotation together
          // from here to there.
          xRef.current = window.innerWidth - FINAL_RIGHT - FINAL_SIZE;
          sizeRef.current = FINAL_SIZE;
          rotationRef.current = 0;
          setPhase("pushUp");
          setTimeout(() => {
            phaseRef.current = "settled";
            setPhase("settled");
            onSettled?.();
          }, PUSH_UP_MS);
        }, BOUNCE_MS);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onSettled]);

  // Dot positions are derived from distance travelled, not pushed
  // incrementally frame-by-frame — every dot sits on a fixed DOT_SPACING
  // grid from the start, so spacing is exact regardless of frame timing.
  const frontX = xRef.current + SIZE / 2;
  const travelled = frontX - (START_X + SIZE / 2);
  const dotCount = Math.max(0, Math.floor((travelled - TRAIL_GAP) / DOT_SPACING) + 1);
  const dots = Array.from({ length: dotCount }, (_, i) => START_X + SIZE / 2 + i * DOT_SPACING);

  // The O travels across the vertical middle of the page, then — once it
  // hits the end — grows and slides up to its final resting spot near the
  // top-right corner, where it stays for good.
  const rollingCenterY = window.innerHeight / 2;
  const centerY = phase === "rolling" || phase === "bounce" ? rollingCenterY : TOP + FINAL_SIZE / 2;
  const showDots = phase === "rolling" || phase === "bounce";
  const currentSize = phase === "pushUp" || phase === "settled" ? sizeRef.current : SIZE;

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
      {showDots &&
        dots.map((dx, i) => (
          <img
            key={i}
            src="/dot-small.svg"
            alt=""
            style={{
              position: "absolute",
              left: dx - DOT_SIZE / 2,
              top: rollingCenterY + SIZE / 2 - DOT_SIZE / 2 - 5,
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
          top: centerY - currentSize / 2,
          width: currentSize,
          height: currentSize,
          transform: `rotate(${rotationRef.current}deg) scale(${phase === "bounce" ? "0.72,1.18" : "1,1"})`,
          transformOrigin: "center",
          transition:
            phase === "bounce"
              ? `transform ${BOUNCE_MS}ms ease`
              : phase === "pushUp"
              ? `left ${PUSH_UP_MS}ms ease, top ${PUSH_UP_MS}ms ease, width ${PUSH_UP_MS}ms ease, height ${PUSH_UP_MS}ms ease, transform ${PUSH_UP_MS}ms ease`
              : "none",
        }}
      />
    </div>
  );
}

export default IntroAnimation;
