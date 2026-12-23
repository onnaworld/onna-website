import { useState } from "react";

// Archival contact-sheet strips — a true 5-column grid per project,
// every tile the exact same width and height (no per-frame aspect
// variance, which was making each row a different total width and
// causing them to bleed out of alignment with each other). The whole
// sheet is centered on the page. Frame number above each tile,
// project title below the strip. One tile per row gets a randomized
// SVG "china-marker" border, never the same column twice in a row;
// clicking any tile moves it there.
//
// No real project stills exist yet — swap the placeholder gradient in
// Frame for a real <img src=... style={{objectFit:"cover"}}> once
// assets are ready (the fixed tile size means any source aspect ratio
// will crop to fit, same as the reference).

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const MONO = "\"SF Mono\", \"Menlo\", \"Consolas\", monospace";
const SHEET_MAX_WIDTH = 1400;
const TILE_ASPECT = "3 / 2";

// Public, released work only — prestige order, renumbered 01-12.
export const PROJECTS = [
  "One&Only, Moonlight Basin",
  "Bvlgari × Vogue Arabia, Advertorial",
  "Nike Vomero Launch",
  "Amansamar, Saudi Arabia",
  "Vogue Arabia, March & April",
  "Oysho",
  "Mastercard × SailGP, Luís Figo",
  "JA Resort, Global Campaign (Maldives & Dubai)",
  "Columbia, Ramadan Activation",
  "Cipriani, Mr. C Residence",
  "Jumeirah, Al Bahar Villas",
  "The Cliffs",
];

function pickMarked(prevCol) {
  let col;
  do {
    col = Math.floor(Math.random() * 5);
  } while (col === prevCol);
  return col;
}

function Frame({ number, marked, onClick }) {
  return (
    <div style={{ minWidth: 0 }}>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 13,
          color: "#111",
          marginBottom: 6,
          whiteSpace: "nowrap",
        }}
      >
        {number}
      </div>

      <div onClick={onClick} style={{ position: "relative", aspectRatio: TILE_ASPECT, cursor: "pointer" }}>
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
    </div>
  );
}

function Strip({ index, title }) {
  const [marked, setMarked] = useState(() => pickMarked((index * 2) % 5));

  return (
    <div style={{ marginBottom: 64 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", columnGap: 12 }}>
        {Array.from({ length: 5 }, (_, i) => (
          <Frame
            key={i}
            number={`${String(index + 1).padStart(2, "0")}.${i + 1}`}
            marked={marked === i}
            onClick={() => setMarked(i)}
          />
        ))}
      </div>

      <div style={{ textAlign: "right", marginTop: 12, fontFamily: FONT, fontSize: "clamp(15px, 1.2vw, 19px)", color: "#111" }}>
        {String(index + 1).padStart(2, "0")}. {title.toUpperCase()}
      </div>
    </div>
  );
}

function ContactSheet() {
  return (
    <div style={{ fontFamily: FONT, maxWidth: SHEET_MAX_WIDTH, margin: "0 auto" }}>
      {PROJECTS.map((title, i) => (
        <Strip key={title} index={i} title={title} />
      ))}
    </div>
  );
}

export default ContactSheet;
