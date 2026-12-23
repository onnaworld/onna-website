import { useMemo, useState } from "react";
import SiteChrome, { MARGIN, CONTENT_TOP } from "../components/SiteChrome";

// Archival contact-sheet mockup. Same shell as the live homepage
// (SiteChrome: rolling O, nav, footer, clocks) — no extra nav
// elements, filter tags, or intro heading, pure white background.
//
// No real project stills exist yet, so each frame is a muted
// placeholder rectangle at the aspect ratio that frame would be shot
// in (mostly 16:9 landscape, a few 4:5/3:4 portrait, per the brief) —
// swap in real assets by replacing the `img` field with a URL.

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const MONO = "\"SF Mono\", \"Menlo\", \"Consolas\", monospace";

const FRAME_H = "clamp(160px, 18vw, 240px)";

// Public, released work only — prestige order, renumbered 01-12.
const PROJECTS = [
  { title: "One&Only, Moonlight Basin", aspects: ["16/9", "4/5", "16/9", "16/9", "3/4"] },
  { title: "Bvlgari × Vogue Arabia, Advertorial", aspects: ["3/4", "16/9", "16/9", "4/5", "16/9"] },
  { title: "Nike Vomero Launch", aspects: ["16/9", "16/9", "4/5", "16/9", "16/9"] },
  { title: "Amansamar, Saudi Arabia", aspects: ["16/9", "3/4", "16/9", "16/9", "4/5"] },
  { title: "Vogue Arabia, March & April", aspects: ["4/5", "16/9", "3/4", "16/9", "16/9"] },
  { title: "Oysho", aspects: ["16/9", "16/9", "16/9", "3/4", "4/5"] },
  { title: "Mastercard × SailGP, Luís Figo", aspects: ["16/9", "4/5", "16/9", "16/9", "3/4"] },
  { title: "JA Resort, Global Campaign (Maldives & Dubai)", aspects: ["3/4", "16/9", "16/9", "4/5", "16/9"] },
  { title: "Columbia, Ramadan Activation", aspects: ["16/9", "16/9", "4/5", "16/9", "3/4"] },
  { title: "Cipriani, Mr. C Residence", aspects: ["16/9", "3/4", "16/9", "16/9", "4/5"] },
  { title: "Jumeirah, Al Bahar Villas", aspects: ["4/5", "16/9", "16/9", "3/4", "16/9"] },
  { title: "The Cliffs", aspects: ["16/9", "16/9", "3/4", "16/9", "4/5"] },
];

function pickMarked(prevCol) {
  let col;
  do {
    col = Math.floor(Math.random() * 5);
  } while (col === prevCol);
  return col;
}

function Frame({ number, aspect, marked, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        position: "relative",
        height: FRAME_H,
        aspectRatio: aspect,
        flexShrink: 0,
        cursor: "pointer",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: "100%",
          marginBottom: 6,
          fontFamily: MONO,
          fontSize: 13,
          color: "#111",
          whiteSpace: "nowrap",
        }}
      >
        {number}
      </div>

      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #ededeb, #d8d6d2)",
        }}
      />
      {marked && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: -10,
            width: "calc(100% + 20px)",
            height: "calc(100% + 20px)",
            pointerEvents: "none",
          }}
        >
          <defs>
            <filter id="chinaMarker">
              <feTurbulence type="fractalNoise" baseFrequency="0.015 0.06" numOctaves="2" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <rect
            x="4"
            y="4"
            width="92"
            height="92"
            fill="none"
            stroke="#000"
            strokeWidth="7"
            opacity="0.82"
            filter="url(#chinaMarker)"
          />
        </svg>
      )}
    </div>
  );
}

function Strip({ index, project }) {
  const [marked, setMarked] = useState(() => pickMarked((index * 2) % 5));

  return (
    <div style={{ marginBottom: 88 }}>
      <div style={{ display: "flex", gap: 10, alignItems: "flex-end", marginTop: 26 }}>
        {project.aspects.map((aspect, i) => (
          <Frame
            key={i}
            number={`${String(index + 1).padStart(2, "0")}.${i + 1}`}
            aspect={aspect}
            marked={marked === i}
            onClick={() => setMarked(i)}
          />
        ))}
      </div>

      <div style={{ textAlign: "right", marginTop: 14, fontFamily: FONT, fontSize: "clamp(15px, 1.2vw, 19px)", color: "#111" }}>
        {String(index + 1).padStart(2, "0")}. {project.title.toUpperCase()}
      </div>
    </div>
  );
}

function Projects() {
  const [showContent, setShowContent] = useState(false);
  // Randomized once per mount, not on every render.
  const rows = useMemo(() => PROJECTS, []);

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: FONT }}>
      <SiteChrome onReady={() => setShowContent(true)} />

      <div
        style={{
          paddingTop: CONTENT_TOP,
          paddingBottom: MARGIN,
          paddingLeft: MARGIN,
          paddingRight: MARGIN,
          opacity: showContent ? 1 : 0,
          transform: showContent ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 450ms ease, transform 450ms ease",
        }}
      >
        {rows.map((p, i) => (
          <Strip key={p.title} index={i} project={p} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
