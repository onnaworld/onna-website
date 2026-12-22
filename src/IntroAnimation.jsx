import { useEffect, useRef, useState } from "react";

const CENTER_SIZE = 140; // O diameter while centered on first load, px
const DOCK_SIZE = 44; // O diameter once docked above the header, px
const DOCK_LEFT = 56; // matches the nav/page-container's left inset at desktop
const DOCK_TOP = 16;
const PAUSE_MS = 450; // beat where the O sits centered before moving
const MOVE_MS = 850; // travel from center to dock
const BOUNCE_MS = 180; // squash on landing
const ROLL_DEG = 540; // rotation applied over the move, for a "rolling" feel

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function IntroAnimation({ onSettled }) {
  const reducedRef = useRef(prefersReducedMotion());
  const reduced = reducedRef.current;
  const [phase, setPhase] = useState(reduced ? "docked" : "center");

  // Starting position is read once at mount — this is a one-shot intro,
  // not something that needs to track live window resizes.
  const centerRef = useRef(null);
  if (centerRef.current == null) {
    const w = typeof window !== "undefined" ? window.innerWidth : 1200;
    const h = typeof window !== "undefined" ? window.innerHeight : 800;
    centerRef.current = { left: w / 2 - CENTER_SIZE / 2, top: h / 2 - CENTER_SIZE / 2 };
  }

  useEffect(() => {
    if (reduced) {
      // Render already docked, no animation — call onSettled immediately
      // so the rest of the page (bio, nav) appears without waiting on a
      // motion sequence the user has asked not to see.
      onSettled?.();
      return;
    }
    const t1 = setTimeout(() => setPhase("moving"), PAUSE_MS);
    const t2 = setTimeout(() => setPhase("bounce"), PAUSE_MS + MOVE_MS);
    const t3 = setTimeout(() => {
      setPhase("docked");
      onSettled?.();
    }, PAUSE_MS + MOVE_MS + BOUNCE_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const docked = phase === "moving" || phase === "bounce" || phase === "docked";
  const size = docked ? DOCK_SIZE : CENTER_SIZE;
  const left = docked ? DOCK_LEFT : centerRef.current.left;
  const top = docked ? DOCK_TOP : centerRef.current.top;
  const rotation = docked && !reduced ? ROLL_DEG : 0;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <img
        src="/onna-mark.png"
        alt=""
        style={{
          position: "absolute",
          left,
          top,
          width: size,
          height: size,
          transform: `rotate(${rotation}deg) scale(${phase === "bounce" ? "0.8,1.15" : "1,1"})`,
          transformOrigin: "center",
          transition:
            phase === "moving"
              ? `left ${MOVE_MS}ms cubic-bezier(.3,.7,.2,1), top ${MOVE_MS}ms cubic-bezier(.3,.7,.2,1), width ${MOVE_MS}ms cubic-bezier(.3,.7,.2,1), height ${MOVE_MS}ms cubic-bezier(.3,.7,.2,1), transform ${MOVE_MS}ms cubic-bezier(.3,.7,.2,1)`
              : phase === "bounce"
              ? `transform ${BOUNCE_MS}ms ease`
              : "none",
        }}
      />
    </div>
  );
}

export default IntroAnimation;
