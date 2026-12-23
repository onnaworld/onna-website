import { useMemo, useState } from "react";

// Archival contact-sheet strips: each project is a compact, content-
// sized row (not stretched to fill the page) of 5 frames at mixed
// aspect ratios (mostly 16:10/3:2 landscape, one 3:4/4:5 portrait per
// row, varied by position) all locked to the same height with
// width:auto, centered on the page. Monospace frame numbers flush-left
// above each tile; project title flush-right under the row, aligned to
// the row's own (content) width. One tile per row gets a randomized,
// tight china-marker border hugging its exact perimeter — never the
// same column twice in a row; clicking any tile moves it there.
//
// No real project stills exist yet — swap the placeholder gradient in
// Frame for a real <img src=... style={{objectFit:"cover"}}> once
// assets are ready.

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const MONO = "\"JetBrains Mono\", \"IBM Plex Mono\", \"SF Mono\", Menlo, Consolas, monospace";
const TILE_HEIGHT = "clamp(180px, 16vw, 210px)";

// Public, released work only — prestige order, renumbered 01-12.
export const PROJECTS = [
  "One&Only, Moonlight Basin",
  "Bvlgari × Vogue Arabia",
  "Oysho, New York",
  "Nike, Vomero Launch",
  "Aman, Amansamar",
  "Vogue Arabia, Yasmin Mansoor",
  "Columbia, Ramadan",
  "Cipriani, Mr. C Residences",
  "Mastercard × SailGP, Luís Figo",
  "JA Resort, Maldives & Dubai",
  "Jumeirah, Al Bahar Villas",
  "The Cliffs",
];

// One portrait tile per row of 5, position rotating row to row so it
// doesn't land in the same spot every time.
const LANDSCAPE = "3 / 2";
const PORTRAIT = "3 / 4";
function aspectsForRow(rowIndex) {
  const portraitAt = rowIndex % 5;
  return Array.from({ length: 5 }, (_, i) => (i === portraitAt ? PORTRAIT : LANDSCAPE));
}

function pickMarked(prevCol) {
  let col;
  do {
    col = Math.floor(Math.random() * 5);
  } while (col === prevCol);
  return col;
}

function jitter(base, amt) {
  return base + (Math.random() - 0.5) * amt * 2;
}

// Tight, crisp china-marker frame: straight-edged rect (not a wavy
// hand-drawn path), run through a subtle high-frequency/low-amplitude
// feTurbulence for grain, with 2-3 stacked semi-transparent strokes at
// slightly different widths/opacity so the corners read a touch darker
// where they overlap — hugs the frame's exact perimeter instead of
// floating outside it.
function MarkerFrame({ aspect }) {
  const mark = useMemo(() => {
    const [aw, ah] = aspect.split("/").map(Number);
    const vbW = Math.round((100 * aw) / ah);
    return {
      vbW,
      seed: Math.floor(Math.random() * 1000),
    };
  }, [aspect]);

  const vbW = mark.vbW;

  return (
    <svg
      viewBox={`0 0 ${vbW} 100`}
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: -2, width: "calc(100% + 4px)", height: "calc(100% + 4px)", pointerEvents: "none" }}
    >
      <defs>
        <filter id={`marker-${mark.seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.7 0.8" numOctaves={2} seed={mark.seed} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <rect
        x="2"
        y="2"
        width={vbW - 4}
        height="96"
        fill="none"
        stroke="rgba(15,15,15,0.5)"
        strokeWidth="10"
        style={{ mixBlendMode: "multiply" }}
        filter={`url(#marker-${mark.seed})`}
      />
      <rect
        x="2.5"
        y="2.5"
        width={vbW - 5}
        height="95"
        fill="none"
        stroke="rgba(15,15,15,0.65)"
        strokeWidth="7"
        style={{ mixBlendMode: "multiply" }}
        filter={`url(#marker-${mark.seed})`}
      />
      <rect
        x="3"
        y="3"
        width={vbW - 6}
        height="94"
        fill="none"
        stroke="rgba(15,15,15,0.82)"
        strokeWidth="4"
        style={{ mixBlendMode: "multiply" }}
        filter={`url(#marker-${mark.seed})`}
      />
    </svg>
  );
}

function Frame({ number, aspect, marked, onClick }) {
  return (
    <div style={{ flexShrink: 0 }}>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 13,
          letterSpacing: "0.03em",
          color: "#111",
          marginBottom: 8,
          whiteSpace: "nowrap",
        }}
      >
        {number}
      </div>

      <div onClick={onClick} style={{ position: "relative", height: TILE_HEIGHT, aspectRatio: aspect, cursor: "pointer" }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "linear-gradient(145deg, #ededeb, #d8d6d2)",
          }}
        />
        {marked && <MarkerFrame aspect={aspect} />}
      </div>
    </div>
  );
}

function Strip({ index }) {
  const [marked, setMarked] = useState(() => pickMarked((index * 2) % 5));
  const aspects = useMemo(() => aspectsForRow(index), [index]);

  return (
    <div style={{ width: "fit-content", margin: "0 auto 64px" }}>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
        {aspects.map((aspect, i) => (
          <Frame
            key={i}
            number={`${String(index + 1).padStart(2, "0")}.${i + 1}`}
            aspect={aspect}
            marked={marked === i}
            onClick={() => setMarked(i)}
          />
        ))}
      </div>

      <div
        style={{
          textAlign: "right",
          marginTop: 10,
          fontFamily: MONO,
          fontSize: 13,
          letterSpacing: "0.04em",
          color: "#111",
          textTransform: "uppercase",
        }}
      >
        {String(index + 1).padStart(2, "0")}. {PROJECTS[index].toUpperCase()}
      </div>
    </div>
  );
}

function ContactSheet() {
  return (
    <div style={{ fontFamily: FONT, width: "100%" }}>
      {PROJECTS.map((_, i) => (
        <Strip key={PROJECTS[i]} index={i} />
      ))}
    </div>
  );
}

export default ContactSheet;
