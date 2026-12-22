import { useEffect, useRef, useState } from "react";

const SIZE = 140; // O diameter while rolling, px — confirmed right size, don't scale this by viewport
const START_X = -SIZE;
const SPEED = 1500; // px per second — constant roll speed (wider screens just take longer)
// Landing page only: the O rolls near the top of the page (not the
// vertical middle) so its dotted trail reads as a permanent horizontal
// rule across the top, with the header sitting underneath it. There is
// no corner-settle on this page anymore — the O itself fades out at the
// end and only the trail remains.
const ROLL_CENTER_Y = 100;
const DOT_SPACING = 20; // px between trail dots, measured along the path
const DOT_SIZE = 42; // trailing dot graphic
const TRAIL_GAP = 20; // px of clear space kept directly behind the O
const EDGE_MARGIN = 24; // px gap kept from the right edge before bouncing
const BOUNCE_MS = 220;
const FADE_MS = 350; // O fades out in place instead of sliding to a corner
// Browsers throttle/pause requestAnimationFrame while a tab is backgrounded
// (switching apps, switching browser tabs). Without a cap, the next frame's
// `dt` can be seconds long, producing one giant jump in x with no dots
// filled in along the way — a visible gap in the trail. Clamping dt means a
// backgrounded tab just pauses the animation instead of jumping it forward.
const MAX_DT = 40; // ms

function IntroAnimation({ onSettled }) {
  const [, setTick] = useState(0);
  // rolling (across the top) -> bounce (squash at the end) ->
  // fadeOut (O fades away in place, dots remain) -> settled (trail only)
  const [phase, setPhase] = useState("rolling");

  const xRef = useRef(START_X);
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
          phaseRef.current = "fadeOut";
          setPhase("fadeOut");
          setTimeout(() => {
            phaseRef.current = "settled";
            setPhase("settled");
            onSettled?.();
          }, FADE_MS);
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

  // The O travels across the top of the page and fades out in place once
  // it reaches the right edge — the dotted trail stays behind permanently
  // as a horizontal rule, with the header appearing underneath it.
  const centerY = ROLL_CENTER_Y;
  const oOpacity = phase === "fadeOut" || phase === "settled" ? 0 : 1;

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
            top: centerY + SIZE / 2 - DOT_SIZE / 2 - 5,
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
          top: centerY - SIZE / 2,
          width: SIZE,
          height: SIZE,
          opacity: oOpacity,
          transform: `rotate(${rotationRef.current}deg) scale(${phase === "bounce" ? "0.72,1.18" : "1,1"})`,
          transformOrigin: "center",
          transition:
            phase === "bounce"
              ? `transform ${BOUNCE_MS}ms ease`
              : phase === "fadeOut"
              ? `opacity ${FADE_MS}ms ease`
              : "none",
        }}
      />
    </div>
  );
}

export default IntroAnimation;
