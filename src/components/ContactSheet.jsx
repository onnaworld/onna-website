import { useMemo, useState } from "react";

// Archival contact-sheet strips: each project is a row of 5 frames at
// mixed aspect ratios (mostly 16:9/3:2 landscape, one 3:4/4:5 portrait
// per row, position rotating row to row) all locked to the same
// height with width:auto, left-aligned within the page's full
// editorial width (same side margins as the rest of the site) rather
// than shrink-wrapped to a narrow centered block. Monospace frame
// numbers flush-left above each tile; project title flush-right under
// the row. One tile per row gets a clean, thin hairline border — no
// texture — on a fixed non-repeating column stagger; clicking any tile
// moves it there.
//
// Only "One&Only, Moonlight Basin" has real footage so far (5 clips,
// all native 16:9) — every other project is still a placeholder
// gradient until real assets come in.

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const MONO = "\"JetBrains Mono\", \"IBM Plex Mono\", \"SF Mono\", Menlo, Consolas, monospace";
const TILE_HEIGHT = "clamp(200px, 17vw, 260px)";
const LANDSCAPE = "3 / 2";
const PORTRAIT = "3 / 4";

// Public, released work only — prestige order, renumbered 01-12.
export const PROJECTS = [
  {
    title: "One&Only, Moonlight Basin",
    aspects: ["16/9", "16/9", "16/9", "16/9", "16/9"], // matches the real clips' native aspect
    media: [
      "/work/one-only/1.gif",
      "/work/one-only/2.gif",
      "/work/one-only/3.gif",
      "/work/one-only/4.gif",
      "/work/one-only/5.gif",
    ],
  },
  { title: "Bvlgari × Vogue Arabia" },
  { title: "Oysho, New York" },
  { title: "Nike, Vomero Launch" },
  { title: "Aman, Amansamar" },
  { title: "Vogue Arabia, Yasmin Mansoor" },
  { title: "Columbia, Ramadan" },
  { title: "Cipriani, Mr. C Residences" },
  { title: "Mastercard × SailGP, Luís Figo" },
  { title: "JA Resort, Maldives & Dubai" },
  { title: "Jumeirah, Al Bahar Villas" },
  { title: "The Cliffs" },
];

// One portrait tile per row (unless a project specifies its own
// aspects, like Moonlight Basin's real all-landscape footage), position
// rotating row to row so it doesn't land in the same spot every time.
function defaultAspects(rowIndex) {
  const portraitAt = rowIndex % 5;
  return Array.from({ length: 5 }, (_, i) => (i === portraitAt ? PORTRAIT : LANDSCAPE));
}

// Fixed, non-repeating stagger (0-indexed columns 2,0,3,1,4 — i.e.
// frames .3, .1, .4, .2, .5 — then repeats), so it reads as
// deliberately hand-curated rather than random/jittery.
const MARK_PATTERN = [2, 0, 3, 1, 4];

function Frame({ number, aspect, marked, media, onClick }) {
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

      <div
        onClick={onClick}
        style={{
          position: "relative",
          height: TILE_HEIGHT,
          aspectRatio: aspect,
          cursor: "pointer",
          border: marked ? "1px solid rgba(17,17,17,0.9)" : "1px solid transparent",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {media ? (
          <img src={media} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(145deg, #ededeb, #d8d6d2)",
            }}
          />
        )}
      </div>
    </div>
  );
}

function Strip({ index, project }) {
  const [marked, setMarked] = useState(MARK_PATTERN[index % MARK_PATTERN.length]);
  const aspects = useMemo(() => project.aspects ?? defaultAspects(index), [project.aspects, index]);

  return (
    <div style={{ width: "fit-content", marginBottom: 80 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
        {aspects.map((aspect, i) => (
          <Frame
            key={i}
            number={`${String(index + 1).padStart(2, "0")}.${i + 1}`}
            aspect={aspect}
            marked={marked === i}
            media={project.media?.[i]}
            onClick={() => setMarked(i)}
          />
        ))}
      </div>

      <div
        style={{
          textAlign: "right",
          marginTop: 12,
          fontFamily: MONO,
          fontSize: 13,
          letterSpacing: "0.04em",
          color: "#111",
          textTransform: "uppercase",
        }}
      >
        {String(index + 1).padStart(2, "0")}. {project.title.toUpperCase()}
      </div>
    </div>
  );
}

function ContactSheet() {
  return (
    <div style={{ fontFamily: FONT, width: "100%" }}>
      {PROJECTS.map((project, i) => (
        <Strip key={project.title} index={i} project={project} />
      ))}
    </div>
  );
}

export default ContactSheet;
