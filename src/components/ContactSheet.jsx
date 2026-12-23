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
  {
    title: "Bvlgari × Vogue Arabia",
    aspects: [PORTRAIT, PORTRAIT, PORTRAIT, PORTRAIT, PORTRAIT, PORTRAIT], // 6 real stills, all native 3:4
    media: [
      "/work/bvlgari/1.jpg",
      "/work/bvlgari/2.jpg",
      "/work/bvlgari/3.jpg",
      "/work/bvlgari/4.jpg",
      "/work/bvlgari/5.jpg",
      "/work/bvlgari/6.jpg",
    ],
  },
  {
    title: "Oysho, New York",
    aspects: [1762 / 1280, 964 / 1398, 1760 / 1282, 960 / 700, 958 / 702], // real stills' exact native ratios
    media: ["/work/oysho/1.png", "/work/oysho/2.png", "/work/oysho/3.png", "/work/oysho/4.png", "/work/oysho/5.png"],
  },
  {
    title: "Nike, Vomero Launch",
    aspects: [1049 / 1400, LANDSCAPE, LANDSCAPE, 1120 / 1400, 1120 / 1400], // real stills' exact native ratios
    media: ["/work/nike/1.jpg", "/work/nike/2.gif", "/work/nike/3.gif", "/work/nike/4.jpg", "/work/nike/5.jpg"],
  },
  {
    title: "Aman, Amansamar",
    aspects: [LANDSCAPE, LANDSCAPE, LANDSCAPE, LANDSCAPE, 1096 / 1400], // last frame is the real portrait still
    media: ["/work/aman/1.gif", "/work/aman/2.gif", "/work/aman/3.gif", "/work/aman/4.gif", "/work/aman/5.jpg"],
  },
  {
    title: "Vogue Arabia, Yasmin Mansoor",
    aspects: [1400 / 942, 1400 / 934, 908 / 1400, 933 / 1400, 933 / 1400], // real stills' exact native ratios
    media: [
      "/work/yasmin-mansoor/1.jpg",
      "/work/yasmin-mansoor/2.jpg",
      "/work/yasmin-mansoor/3.jpg",
      "/work/yasmin-mansoor/4.jpg",
      "/work/yasmin-mansoor/5.jpg",
    ],
  },
  {
    title: "Columbia, Ramadan",
    aspects: [LANDSCAPE, LANDSCAPE, LANDSCAPE, LANDSCAPE, LANDSCAPE], // matches the real clips' native 16:9 closely enough
    media: [
      "/work/columbia/1.gif",
      "/work/columbia/2.gif",
      "/work/columbia/3.gif",
      "/work/columbia/4.gif",
      "/work/columbia/5.gif",
    ],
  },
  {
    title: "Cipriani, Mr. C Residences",
    aspects: [LANDSCAPE, 933 / 1400, 933 / 1400, 1400 / 933, 933 / 1400], // real stills' exact native ratios
    media: [
      "/work/cipriani/1.gif",
      "/work/cipriani/2.jpg",
      "/work/cipriani/3.jpg",
      "/work/cipriani/4.jpg",
      "/work/cipriani/5.jpg",
    ],
  },
  {
    title: "Mastercard × SailGP, Luís Figo",
    aspects: [LANDSCAPE, LANDSCAPE, LANDSCAPE, LANDSCAPE, LANDSCAPE], // matches the real clips' native 16:9 closely enough
    media: [
      "/work/mastercard/1.gif",
      "/work/mastercard/2.gif",
      "/work/mastercard/3.gif",
      "/work/mastercard/4.gif",
      "/work/mastercard/5.gif",
    ],
  },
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

// Justified-row sizing: flex-grow set to each frame's own aspect
// ratio, flex-basis 0, so width is distributed purely by that ratio.
// Because each frame also fixes height = width / aspect (via the CSS
// aspectRatio prop), the aspect cancels out of the math and every
// frame in the row lands on the exact same height automatically —
// landscape frames end up wider, portrait frames narrower, and the
// row sums to exactly 100% with a flush right edge, no explicit
// row height needed.
function Frame({ number, aspect, marked, media, onClick }) {
  return (
    <div style={{ flexGrow: aspect, flexShrink: 0, flexBasis: 0, minWidth: 0 }}>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 11,
          lineHeight: 1.2,
          letterSpacing: "0.03em",
          color: "#111",
          marginBottom: 4,
          whiteSpace: "nowrap",
        }}
      >
        {number}
      </div>

      <div
        onClick={onClick}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: aspect,
          cursor: 'url("/onna-cursor.png") 8 8, pointer',
          boxSizing: "border-box",
          border: marked ? "1.5px solid #111111" : "1.5px solid transparent",
          overflow: "hidden",
        }}
      >
        {media ? (
          <img
            src={media}
            alt=""
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
    </div>
  );
}

function Strip({ index, project }) {
  const [marked, setMarked] = useState(MARK_PATTERN[index % MARK_PATTERN.length]);
  const aspects = useMemo(() => project.aspects ?? defaultAspects(index), [project.aspects, index]);

  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", gap: 12, width: "100%" }}>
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
          marginTop: 6,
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
