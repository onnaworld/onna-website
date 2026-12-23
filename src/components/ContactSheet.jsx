import { useState } from "react";

// Archival contact-sheet strips — 5 placeholder frames per project,
// locked to the same height with width:auto so mixed aspect ratios
// (16:9 landscape, 4:5/3:4 portrait) sit flush without cropping, a
// monospace frame number above each, and the project title
// bottom-right under the 5th frame. One frame per row gets a
// randomized SVG "china-marker" border, never the same column twice
// in a row; clicking any frame moves it there.
//
// No real project stills exist yet — swap the placeholder gradient in
// Frame for a real <img src=...> once assets are ready.

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const MONO = "\"SF Mono\", \"Menlo\", \"Consolas\", monospace";
const FRAME_H = "clamp(160px, 18vw, 240px)";

// Public, released work only — prestige order, renumbered 01-12.
export const PROJECTS = [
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

function ContactSheet() {
  return (
    <div style={{ fontFamily: FONT }}>
      {PROJECTS.map((p, i) => (
        <Strip key={p.title} index={i} project={p} />
      ))}
    </div>
  );
}

export default ContactSheet;
