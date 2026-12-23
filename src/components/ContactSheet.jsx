import { useMemo, useState } from "react";

// Archival contact-sheet strips: a fixed-height row per project. Rows
// with no portrait frame render as 5 equal-width landscape tiles
// (object-fit: cover, a plain uniform grid in effect); rows with one
// portrait frame keep the landscape tiles equal-width via flex:1 1 0
// and let the portrait tile size itself by its own aspect ratio
// instead of being cropped to match. Monospace frame numbers
// flush-left above each tile; project title flush-right under the
// row. One tile per row gets a clean, thin hairline border — no
// texture — on a fixed non-repeating column stagger; clicking any
// tile moves it there.
//
// Real footage so far: "One&Only, Moonlight Basin" (5 clips, all
// native 16:9) and "Oysho, New York" (5 stills, one portrait). Every
// other project is still a placeholder gradient until real assets
// come in.

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const MONO = "\"JetBrains Mono\", \"IBM Plex Mono\", \"SF Mono\", Menlo, Consolas, monospace";
const STRIP_HEIGHT = "clamp(190px, 16vw, 250px)";
const LANDSCAPE = 3 / 2;
const PORTRAIT = 3 / 4;

// A touch more life in real photos/footage without overcooking it.
const VIBRANT_FILTER = "saturate(1.22) contrast(1.05)";

// Public, released work only — prestige order, renumbered 01-12.
export const PROJECTS = [
  {
    title: "One&Only, Moonlight Basin",
    aspects: [LANDSCAPE, LANDSCAPE, LANDSCAPE, LANDSCAPE, LANDSCAPE], // matches the real clips' native 16:9 closely enough
    media: [
      "/work/one-only/1.gif",
      "/work/one-only/2.gif",
      "/work/one-only/3.gif",
      "/work/one-only/4.gif",
      "/work/one-only/5.gif",
    ],
  },
  { title: "Bvlgari × Vogue Arabia" },
  {
    title: "Oysho, New York",
    aspects: [1762 / 1280, 964 / 1398, 1760 / 1282, 960 / 700, 958 / 702], // real stills' exact native ratios
    media: ["/work/oysho/1.png", "/work/oysho/2.png", "/work/oysho/3.png", "/work/oysho/4.png", "/work/oysho/5.png"],
  },
  { title: "Nike, Vomero Launch" },
  {
    title: "Aman, Amansamar",
    aspects: [LANDSCAPE, LANDSCAPE, LANDSCAPE, LANDSCAPE, 1096 / 1400], // last frame is the real portrait still
    media: ["/work/aman/1.gif", "/work/aman/2.gif", "/work/aman/3.gif", "/work/aman/4.gif", "/work/aman/5.jpg"],
  },
  { title: "Vogue Arabia, Yasmin Mansoor" },
  { title: "Columbia, Ramadan" },
  { title: "Cipriani, Mr. C Residences" },
  { title: "Mastercard × SailGP, Luís Figo" },
  { title: "JA Resort, Maldives & Dubai" },
  { title: "Jumeirah, Al Bahar Villas" },
  { title: "The Cliffs" },
];

// One portrait tile per row (unless a project specifies its own real
// aspects), position rotating row to row so it doesn't land in the
// same spot every time.
function defaultAspects(rowIndex) {
  const portraitAt = rowIndex % 5;
  return Array.from({ length: 5 }, (_, i) => (i === portraitAt ? PORTRAIT : LANDSCAPE));
}

// Fixed, non-repeating stagger (0-indexed columns 2,0,3,1,4 — i.e.
// frames .3, .1, .4, .2, .5 — then repeats), so it reads as
// deliberately hand-curated rather than random/jittery.
const MARK_PATTERN = [2, 0, 3, 1, 4];

// Hand-ruled single-stroke frame: each edge is its own slightly bowed
// line that overshoots past the corner, the way a marker line drawn
// against a straightedge doesn't quite stop clean. non-scaling-stroke
// keeps the line weight even though the viewBox is stretched to a
// non-square tile.
function MarkerBorder() {
  const stroke = { fill: "none", stroke: "rgba(20,20,20,0.82)", strokeWidth: 1.3, strokeLinecap: "round", vectorEffect: "non-scaling-stroke" };
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: -4, width: "calc(100% + 8px)", height: "calc(100% + 8px)", pointerEvents: "none" }}
    >
      <path d="M -3 3.5 Q 50 1.5 103 2.5" {...stroke} />
      <path d="M 97.5 -3 Q 99.5 50 98.5 103" {...stroke} />
      <path d="M 103 96.5 Q 50 98.5 -3 97.5" {...stroke} />
      <path d="M 2.5 103 Q 0.5 50 1.5 -3" {...stroke} />
    </svg>
  );
}

function Frame({ number, aspect, marked, media, onClick }) {
  return (
    <div style={{ flex: "0 0 auto", height: "100%" }}>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 11,
          lineHeight: 1.2,
          letterSpacing: "0.03em",
          color: "#111",
          marginBottom: 6,
          whiteSpace: "nowrap",
        }}
      >
        {number}
      </div>

      <div
        onClick={onClick}
        style={{
          position: "relative",
          height: `calc(${STRIP_HEIGHT} - 1.2em - 6px)`,
          aspectRatio: aspect,
          cursor: "pointer",
        }}
      >
        <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
          {media ? (
            <img
              src={media}
              alt=""
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover", filter: VIBRANT_FILTER }}
            />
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
        {marked && <MarkerBorder />}
      </div>
    </div>
  );
}

function Strip({ index, project }) {
  const [marked, setMarked] = useState(MARK_PATTERN[index % MARK_PATTERN.length]);
  const aspects = useMemo(() => project.aspects ?? defaultAspects(index), [project.aspects, index]);

  return (
    <div style={{ marginBottom: 56 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-end", height: STRIP_HEIGHT }}>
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
          marginTop: 8,
          fontFamily: MONO,
          fontSize: 11,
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
