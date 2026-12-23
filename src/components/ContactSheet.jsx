import { useMemo, useState } from "react";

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

// A hand-drawn china-marker stroke: a jittery, non-closing quadrilateral
// (real grease-pencil frames overshoot their own corners) run through
// feTurbulence/feDisplacementMap twice at different scales, with a
// slight random rotation on the whole mark — two overlapping passes at
// different weights/opacity so it reads like uneven hand pressure
// rather than a clean vector rectangle.
function jitter(base, amt) {
  return base + (Math.random() - 0.5) * amt * 2;
}

// viewBox matches the 3:2 tile aspect (150x100) — a square viewBox
// stretched with preserveAspectRatio="none" distorted stroke width
// direction-dependently, which is what was fading/thinning the
// vertical edges out.
function markerPath() {
  const tl = [jitter(9, 4.5), jitter(5, 3)];
  const tr = [jitter(141, 4.5), jitter(9, 3)];
  const br = [jitter(139, 4.5), jitter(94, 3)];
  const bl = [jitter(8, 4.5), jitter(91, 3)];
  const overshoot = [tl[0] + jitter(6, 4), tl[1] - jitter(5, 3)];
  return `M ${tl[0]},${tl[1]} L ${tr[0]},${tr[1]} L ${br[0]},${br[1]} L ${bl[0]},${bl[1]} L ${overshoot[0]},${overshoot[1]}`;
}

function Frame({ number, marked, onClick }) {
  const mark = useMemo(() => {
    if (!marked) return null;
    return {
      pathA: markerPath(),
      pathB: markerPath(),
      rotate: jitter(0, 1.5),
      seedA: Math.floor(Math.random() * 100),
      seedB: Math.floor(Math.random() * 100),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [marked]);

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
        {mark && (
          <svg
            viewBox="0 0 150 100"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              inset: -12,
              width: "calc(100% + 24px)",
              height: "calc(100% + 24px)",
              pointerEvents: "none",
              transform: `rotate(${mark.rotate}deg)`,
            }}
          >
            <defs>
              <filter id={`chinaMarkerA-${mark.seedA}`}>
                <feTurbulence type="fractalNoise" baseFrequency="0.02 0.09" numOctaves="2" seed={mark.seedA} result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <filter id={`chinaMarkerB-${mark.seedB}`}>
                <feTurbulence type="fractalNoise" baseFrequency="0.04 0.14" numOctaves="2" seed={mark.seedB} result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <path
              d={mark.pathA}
              fill="none"
              stroke="#000"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
              style={{ mixBlendMode: "multiply" }}
              filter={`url(#chinaMarkerA-${mark.seedA})`}
            />
            <path
              d={mark.pathB}
              fill="none"
              stroke="#000"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
              style={{ mixBlendMode: "multiply" }}
              filter={`url(#chinaMarkerB-${mark.seedB})`}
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
    <div style={{ fontFamily: FONT, width: "100%" }}>
      {PROJECTS.map((title, i) => (
        <Strip key={title} index={i} title={title} />
      ))}
    </div>
  );
}

export default ContactSheet;
