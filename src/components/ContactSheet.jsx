import { useState } from "react";
import { motion } from "framer-motion";

// Archival contact-sheet strips: a fixed-height row per project, every
// frame hard-locked to 16:9 (object-fit: cover, zero border-radius) —
// one uniform grid template for every strip, stills or motion alike.
// A frame's own native aspect ratio (stored on project.frames for a
// future /work/[slug] case-study page's diptych/triptych spreads) is
// never used for this page's layout. Monospace frame numbers
// flush-left above each tile; a quiet medium tag (STILLS / MOTION /
// STILLS + MOTION) flush-left and the project title flush-right under
// the row. One tile per row gets a clean, thin hairline border — no
// texture — on a fixed non-repeating column stagger; clicking any
// tile moves it there, and hovering any tile previews that same
// treatment while dimming its siblings.
//
// Projects not currently fronted with real frames live in the
// text-only Archive list below instead of taking up a strip.

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const MONO = "\"JetBrains Mono\", \"IBM Plex Mono\", \"SF Mono\", Menlo, Consolas, monospace";
const LANDSCAPE = 3 / 2;
const PORTRAIT = 3 / 4;
// Every contact-sheet tile's enforced display aspect, keyed by a
// frame's own orientation — independent of its stored native aspect
// (kept on frame.aspect for a future case-study page's spreads).
const ORIENTATION_ASPECT = { landscape: 16 / 9, portrait: 4 / 5 };

// Shared left-rail geometry: every row (strip, Selected Covers,
// Archive) uses the same left rail + fluid right track so all three
// tiers' content aligns on one vertical line. This MUST be a single
// fixed width, not max-content — each Strip/CoversShelf/ArchiveTable
// is its own independent CSS Grid, so a content-based rail sizes
// itself per-row off that row's own title length, stealing a
// different amount of width from each row's 1fr frame-grid track and
// visibly misaligning the frames from row to row. 280px comfortably
// fits the longest title ("06. VOGUE ARABIA, YASMIN MANSOUR", "10.
// COLUMBIA, RAMADAN ACTIVATION") on one line at 11px mono.
const RAIL_TEMPLATE = "280px 1fr";
const RAIL_GAP = 32;

// Each project is shaped for the filter/index/covers UI that's coming
// later: slug (stable id), category (for the ALL/HOSPITALITY/FASHION &
// EDITORIAL/COMMERCIAL/COVERS filter bar), location, year, featured
// (for a future "Selected Covers" shelf), and frames — a flat array of
// { src, aspect }. Projects with no frames yet (real assets pending)
// still render as placeholder tiles; frames: [] is the one honest way
// to say "not shot yet" rather than faking a count.
export const PROJECTS = [
  {
    slug: "moonlight-basin",
    title: "One&Only, Moonlight Basin",
    category: "Hospitality",
    location: "Montana, USA",
    year: null,
    featured: true,
    frames: [
      { src: "/work/one-only/1.gif", aspect: LANDSCAPE },
      { src: "/work/one-only/2.gif", aspect: LANDSCAPE },
      { src: "/work/one-only/3.gif", aspect: LANDSCAPE },
      { src: "/work/one-only/4.gif", aspect: LANDSCAPE },
      { src: "/work/one-only/5.gif", aspect: LANDSCAPE },
    ],
  },
  {
    slug: "aman-saudi",
    title: "Aman, Saudi Arabia",
    category: "Hospitality",
    location: "Saudi Arabia",
    year: null,
    featured: true,
    frames: [
      { src: "/work/aman/1.gif", aspect: LANDSCAPE },
      { src: "/work/aman/2.gif", aspect: LANDSCAPE },
      { src: "/work/aman/3.gif", aspect: LANDSCAPE },
      { src: "/work/aman/4.gif", aspect: LANDSCAPE },
      { src: "/work/aman/5.jpg", aspect: 1096 / 1400 },
    ],
  },
  {
    slug: "cipriani-mr-c",
    title: "Cipriani, Mr. C Residence",
    category: "Hospitality",
    location: "New York",
    year: null,
    featured: true,
    frames: [
      { src: "/work/cipriani/1.gif", aspect: LANDSCAPE },
      { src: "/work/cipriani/2.jpg", aspect: 933 / 1400 },
      { src: "/work/cipriani/3.jpg", aspect: 933 / 1400 },
      { src: "/work/cipriani/4.jpg", aspect: 1400 / 933 },
      { src: "/work/cipriani/5.jpg", aspect: 933 / 1400 },
    ],
  },
  {
    slug: "aman-new-york",
    title: "Aman, New York",
    category: "Hospitality",
    location: "New York",
    year: null,
    featured: false,
    frames: [], // real frames pending
  },
  {
    slug: "oysho-new-york",
    title: "Oysho, New York",
    category: "Fashion & Editorial",
    location: "New York",
    year: null,
    featured: true,
    frames: [
      { src: "/work/oysho/1.png", aspect: 1762 / 1280 },
      { src: "/work/oysho/2.png", aspect: 964 / 1398 },
      { src: "/work/oysho/3.png", aspect: 1760 / 1282 },
      { src: "/work/oysho/4.png", aspect: 960 / 700 },
      { src: "/work/oysho/5.png", aspect: 958 / 702 },
    ],
  },
  {
    slug: "yasmin-mansour",
    title: "Vogue Arabia, Yasmin Mansour",
    category: "Fashion & Editorial",
    location: null,
    year: null,
    featured: true,
    frames: [
      { src: "/work/yasmin-mansoor/1.jpg", aspect: 1400 / 942 },
      { src: "/work/yasmin-mansoor/2.jpg", aspect: 1400 / 934 },
      { src: "/work/yasmin-mansoor/3.jpg", aspect: 908 / 1400 },
      { src: "/work/yasmin-mansoor/4.jpg", aspect: 933 / 1400 },
      { src: "/work/yasmin-mansoor/5.jpg", aspect: 933 / 1400 },
    ],
  },
  {
    slug: "janu-dubai",
    title: "Janu, Dubai",
    category: "Hospitality",
    location: "Dubai",
    year: null,
    featured: false,
    frames: [], // real frames pending
  },
  {
    slug: "nike",
    title: "Nike, Vomero 18",
    category: "Commercial",
    location: null,
    year: null,
    featured: true,
    frames: [
      { src: "/work/nike/1.jpg", aspect: 1049 / 1400 },
      { src: "/work/nike/2.gif", aspect: LANDSCAPE },
      { src: "/work/nike/3.gif", aspect: LANDSCAPE },
      { src: "/work/nike/4.jpg", aspect: 1120 / 1400 },
      { src: "/work/nike/5.jpg", aspect: 1120 / 1400 },
    ],
  },
  {
    slug: "hh-sunrise-valley",
    title: "H&H, Sunrise Valley",
    category: "Hospitality",
    location: "Sunrise Valley",
    year: null,
    featured: false,
    frames: [], // real frames pending
  },
  {
    slug: "columbia",
    title: "Columbia, Ramadan Activation",
    category: "Commercial",
    location: null,
    year: null,
    featured: true,
    frames: [
      { src: "/work/columbia/1.gif", aspect: LANDSCAPE },
      { src: "/work/columbia/2.gif", aspect: LANDSCAPE },
      { src: "/work/columbia/3.gif", aspect: LANDSCAPE },
      { src: "/work/columbia/4.gif", aspect: LANDSCAPE },
      { src: "/work/columbia/5.gif", aspect: LANDSCAPE },
    ],
  },
];

// Real magazine cover tear-sheets for the Selected Covers shelf (Tier
// 2) — distinct from the contact-sheet strips above, which are
// production stills/clips, not finished cover artwork.
const COVERS = [
  { slug: "vogue-arabia-march-en", title: "Vogue Arabia, March 2025", src: "/work/covers/vogue-arabia-march-en.jpg" },
  { slug: "vogue-arabia-march-ar", title: "Vogue Arabia, March 2025 — Arabic", src: "/work/covers/vogue-arabia-march-ar.jpg" },
  { slug: "vogue-arabia-april-en", title: "Vogue Arabia, April 2025", src: "/work/covers/vogue-arabia-april-en.jpg" },
  { slug: "vogue-arabia-april-ar", title: "Vogue Arabia, April 2025 — Arabic", src: "/work/covers/vogue-arabia-april-ar.jpg" },
];

// Secondary credits — no strip of their own, listed in the tabular
// Full Archive index instead (Tier 3) rather than a placeholder row.
const ARCHIVE = [
  { title: "Bvlgari × Vogue Arabia", category: "Fashion & Editorial", location: "Dubai", year: null },
  { title: "J.Crew", category: "Fashion & Editorial", location: "Leeds, England", year: null },
  { title: "JA Resort Global Campaign", category: "Hospitality", location: "Maldives & Dubai", year: null },
  { title: "The Cliffs", category: "Hospitality", location: "Dubai", year: null },
  { title: "Jumeirah, Al Bahar Villas", category: "Hospitality", location: "Dubai", year: null },
  { title: "Mastercard × SailGP, Luís Figo", category: "Commercial", location: "Abu Dhabi", year: null },
];

// A project with no real frames yet (frames: []) still renders 5
// placeholder tiles so the strip holds its place in the sequence.
const PLACEHOLDER_FRAMES = Array.from({ length: 5 }, () => ({ src: null, orientation: "landscape" }));

// Fixed, non-repeating stagger (0-indexed columns 2,0,3,1,4 — i.e.
// frames .3, .1, .4, .2, .5 — then repeats), so it reads as
// deliberately hand-curated rather than random/jittery.
const MARK_PATTERN = [2, 0, 3, 1, 4];

// Each frame is hard-locked to its orientation's box — 16:9 by
// default, 4:5 for a project/frame explicitly marked portrait — equal
// grid columns divide the row evenly regardless, object-fit: cover
// crops whatever the source's native ratio actually is.
function Frame({ number, marked, hovered, dimmed, src, orientation = "landscape", onClick, onHoverStart, onHoverEnd }) {
  return (
    <div
      style={{
        minWidth: 0,
        opacity: dimmed ? 0.75 : 1,
        transition: "opacity 250ms ease",
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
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
          aspectRatio: ORIENTATION_ASPECT[orientation],
          cursor: 'url("/onna-cursor.png") 8 8, pointer',
          boxSizing: "border-box",
          border: marked || hovered ? "1.5px solid #111111" : "1.5px solid transparent",
          borderRadius: 0,
          overflow: "hidden",
        }}
      >
        {src ? (
          <img
            src={src}
            alt=""
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 8,
              boxSizing: "border-box",
              background: "linear-gradient(145deg, #ededeb, #d8d6d2)",
            }}
          >
            {orientation === "portrait" && (
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 9,
                  letterSpacing: "0.04em",
                  color: "#a3a3a3",
                  textAlign: "center",
                  textTransform: "uppercase",
                }}
              >
                Portrait Still — Placeholder
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Strip({ index, project }) {
  const [marked, setMarked] = useState(MARK_PATTERN[index % MARK_PATTERN.length]);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const frames = project.frames.length ? project.frames : PLACEHOLDER_FRAMES;

  return (
    <motion.div
      style={{ display: "grid", gridTemplateColumns: RAIL_TEMPLATE, columnGap: RAIL_GAP, marginBottom: 28 }}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Left rail: single-line index + title, never wraps. */}
      <div
        style={{
          fontFamily: MONO,
          fontSize: 11,
          letterSpacing: "0.04em",
          color: "#111",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        {String(index + 1).padStart(2, "0")}. {project.title.toUpperCase()}
      </div>

      {/* Right track: the 5-frame grid. */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 12 }}>
        {frames.map((frame, i) => (
          <Frame
            key={i}
            number={`${String(index + 1).padStart(2, "0")}.${i + 1}`}
            marked={marked === i}
            hovered={hoveredIndex === i}
            dimmed={hoveredIndex !== null && hoveredIndex !== i}
            src={frame.src}
            orientation={frame.orientation}
            onClick={() => setMarked(i)}
            onHoverStart={() => setHoveredIndex(i)}
            onHoverEnd={() => setHoveredIndex(null)}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Tier 2 — real magazine cover tear-sheets (COVERS, above), cropped to
// 4:5 (the same hard-locked-aspect contract as the strips above, just
// a different ratio), monospace caption underneath.
const COVER_ASPECT = 4 / 5;

function CoversShelf() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: RAIL_TEMPLATE, columnGap: RAIL_GAP, marginTop: 48 }}>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 11,
          letterSpacing: "0.04em",
          color: "#a3a3a3",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        Selected Covers
      </div>

      <div style={{ display: "grid", gridTemplateColumns: `repeat(${COVERS.length}, minmax(0, 1fr))`, gap: 12 }}>
        {COVERS.map((cover) => (
          <div key={cover.slug} style={{ minWidth: 0 }}>
            <div
              style={{
                width: "100%",
                aspectRatio: COVER_ASPECT,
                boxSizing: "border-box",
                borderRadius: 0,
                overflow: "hidden",
              }}
            >
              <img
                src={cover.src}
                alt=""
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: "0.03em",
                color: "#111",
                textTransform: "uppercase",
              }}
            >
              {cover.title}
            </div>
            {cover.creditLine && (
              <div
                style={{
                  marginTop: 2,
                  fontFamily: MONO,
                  fontSize: 10,
                  letterSpacing: "0.03em",
                  color: "#a3a3a3",
                  textTransform: "uppercase",
                }}
              >
                {cover.creditLine}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Tier 3 — the compact tabular index of every secondary credit not
// given its own strip or cover: index/title, discipline, location,
// year, one row each, no placeholder imagery at all.
function ArchiveTable() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: RAIL_TEMPLATE,
        columnGap: RAIL_GAP,
        marginTop: 56,
        paddingTop: 28,
        borderTop: "1px solid #eaeaea",
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 11,
          letterSpacing: "0.04em",
          color: "#a3a3a3",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        Archive
      </div>

      <div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.5fr 2fr 1fr 1fr",
            columnGap: 24,
            padding: "0 0 10px",
            borderBottom: "1px solid #eaeaea",
            fontFamily: MONO,
            fontSize: 10,
            letterSpacing: "0.04em",
            color: "#a3a3a3",
            textTransform: "uppercase",
          }}
        >
          <div>Index</div>
          <div>Title</div>
          <div>Discipline</div>
          <div>Location</div>
        </div>

        {ARCHIVE.map((item, i) => (
          <div
            key={item.title}
            style={{
              display: "grid",
              gridTemplateColumns: "0.5fr 2fr 1fr 1fr",
              columnGap: 24,
              alignItems: "baseline",
              padding: "10px 0",
              borderBottom: "1px solid #eaeaea",
              fontFamily: MONO,
              fontSize: 12,
              letterSpacing: "0.02em",
              color: "#737373",
            }}
          >
            <div style={{ color: "#111" }}>{String(i + 1).padStart(2, "0")}.</div>
            <div style={{ color: "#111" }}>{item.title.toUpperCase()}</div>
            <div>{item.category}</div>
            <div>{item.location ?? "—"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactSheet() {
  return (
    <div style={{ fontFamily: FONT, width: "100%" }}>
      {PROJECTS.map((project, i) => (
        <Strip key={project.slug} index={i} project={project} />
      ))}
      <CoversShelf />
      <ArchiveTable />
    </div>
  );
}

export default ContactSheet;
