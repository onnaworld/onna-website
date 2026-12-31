import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { hasCaseStudy } from "../caseStudyGallery";
import { useChromeMetrics } from "./SiteChrome";
import { FONT } from "../font";

// Every tile's image or motion clip. Motion frames are small looping
// MP4s (roughly 25x lighter than the GIFs they replaced) with a JPG
// first-frame poster beside each one (same path, .jpg).
// Two stages, so what's on screen always wins the bandwidth:
//  1. Within ~1200px of the viewport: the tiny JPG (still or poster)
//     loads and shows immediately, no fade, so a tile is never blank.
//  2. Actually on screen: only then is the clip itself fetched; it sits
//     on top of the poster and is revealed the instant it starts
//     playing. Off screen it pauses (saves battery/CPU).
const NEAR_MARGIN = "1200px 0px";
const VIEW_MARGIN = "100px 0px";
const FILL = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" };

// Cache-buster: bump whenever an existing /work file is replaced under
// the same name, so browsers holding the old copy fetch the new one.
const ASSET_VERSION = "10";
const bust = (url) => `${url}?v=${ASSET_VERSION}`;

function useInView(ref, rootMargin, once) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting);
        if (once) { if (hit) { setInView(true); io.disconnect(); } }
        else setInView(hit);
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);
  return inView;
}

export function Media({ src, alt = "" }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const isVideo = src.endsWith(".mp4");
  const near = useInView(boxRef, NEAR_MARGIN, true);
  const visible = useInView(boxRef, VIEW_MARGIN, false);
  const [mountVideo, setMountVideo] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Fetch the clip only once it's been on screen; keep it after that.
  useEffect(() => { if (isVideo && visible) setMountVideo(true); }, [isVideo, visible]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true; // iOS needs the property, not just the attribute
    if (visible) v.play().catch(() => {});
    else v.pause();
  }, [visible, mountVideo]);

  const still = bust(isVideo ? src.replace(/\.mp4$/, ".jpg") : src);

  return (
    <div ref={boxRef} style={{ position: "relative", width: "100%", height: "100%", background: "#efefed" }}>
      {near && <img src={still} alt={alt} decoding="async" style={FILL} />}
      {mountVideo && (
        <video
          ref={videoRef}
          src={bust(src)}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onPlaying={() => setPlaying(true)}
          style={{ ...FILL, opacity: playing ? 1 : 0, transition: "opacity 150ms linear" }}
        />
      )}
    </div>
  );
}

// Archival contact-sheet strips: a fixed-height row per project, every
// frame hard-locked to 3:2 (object-fit: cover, zero border-radius) —
// one uniform grid template for every strip, stills or motion alike.
// 3:2 (rather than 16:9) so a landscape tile sits closer in height to
// the portrait stills' 4:5 box without touching each column's width.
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

const MONO = "\"JetBrains Mono\", \"IBM Plex Mono\", \"SF Mono\", Menlo, Consolas, monospace";
const LANDSCAPE = 3 / 2;
const PORTRAIT = 3 / 4;
// Every contact-sheet tile's enforced display aspect, keyed by a
// frame's own orientation — independent of its stored native aspect
// (kept on frame.aspect for a future case-study page's spreads).
const ORIENTATION_ASPECT = { landscape: 3 / 2, portrait: 4 / 5 };

// Shared left-rail geometry lives in index.css (.ws-row): every row
// (strip, Selected Covers, Archive) uses the same fixed 280px left
// rail + fluid right track so all three tiers' content aligns on one
// vertical line — in CSS rather than inline so the single
// declaration can also carry a mobile override (stacked, full width)
// without each row needing its own per-render breakpoint logic. It
// must stay a single fixed width, not max-content: each
// Strip/ArchiveTable is its own independent CSS Grid, so
// a content-based rail would size itself per-row off that row's own
// title length, stealing a different amount of width from each row's
// 1fr frame-grid track and visibly misaligning the frames row to row.

// Each project is shaped for the filter/index/covers UI that's coming
// later: slug (stable id), category (for the ALL/HOSPITALITY/FASHION &
// EDITORIAL/COMMERCIAL/COVERS filter bar), location, year, featured
// (for a future "Selected Covers" shelf), and frames — a flat array of
// { src, aspect }. Projects with no frames yet (real assets pending)
// still render as placeholder tiles; frames: [] is the one honest way
// to say "not shot yet" rather than faking a count.
//
// Rule: whenever a project's frame set includes a logo/wordmark gif
// (e.g. Aman, One&Only, Columbia, Nike), that frame always goes first
// — it's the strip's thumbnail, not just one clip among five.
export const PROJECTS = [
  {
    slug: "moonlight-basin",
    title: "One&Only, Moonlight Basin",
    category: "Hospitality",
    location: "Montana, USA",
    year: null,
    featured: true,
    frames: [
      { src: "/work/one-only/1.mp4", aspect: LANDSCAPE },
      { src: "/work/one-only/2.mp4", aspect: LANDSCAPE },
      { src: "/work/one-only/3.mp4", aspect: LANDSCAPE },
      { src: "/work/one-only/4.mp4", aspect: LANDSCAPE },
      { src: "/work/one-only/5.mp4", aspect: LANDSCAPE },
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
      { src: "/work/aman/1.mp4", aspect: LANDSCAPE },
      { src: "/work/aman/2.mp4", aspect: LANDSCAPE },
      { src: "/work/aman/3.mp4", aspect: LANDSCAPE },
      { src: "/work/aman/4.mp4", aspect: LANDSCAPE },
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
      { src: "/work/cipriani/1.mp4", aspect: LANDSCAPE },
      { src: "/work/cipriani/2.mp4", aspect: LANDSCAPE },
      { src: "/work/cipriani/3.mp4", aspect: LANDSCAPE },
      { src: "/work/cipriani/4.mp4", aspect: LANDSCAPE },
      { src: "/work/cipriani/5.mp4", aspect: LANDSCAPE },
    ],
  },
  // Hidden for now (not deleted — re-add to bring it back; the rest
  // of the strips renumber automatically since numbering is just
  // array position):
  // {
  //   slug: "aman-new-york",
  //   title: "Aman Festive Campaign",
  //   category: "Hospitality",
  //   location: "New York",
  //   year: null,
  //   featured: true,
  //   frames: [
  //     { src: "/work/aman-new-york/1.mp4", aspect: LANDSCAPE },
  //     { src: "/work/aman-new-york/2.mp4", aspect: LANDSCAPE },
  //     { src: "/work/aman-new-york/3.mp4", aspect: LANDSCAPE },
  //     { src: "/work/aman-new-york/4.mp4", aspect: LANDSCAPE },
  //     { src: "/work/aman-new-york/5.mp4", aspect: LANDSCAPE },
  //   ],
  // },
  {
    slug: "nike",
    title: "Nike, Vomero 18",
    category: "Commercial",
    location: null,
    year: null,
    featured: true,
    frames: [
      { src: "/work/nike/1.mp4", aspect: LANDSCAPE },
      { src: "/work/nike/2.mp4", aspect: LANDSCAPE },
      { src: "/work/nike/3.mp4", aspect: LANDSCAPE },
      { src: "/work/nike/4.mp4", aspect: LANDSCAPE },
      { src: "/work/nike/5.mp4", aspect: LANDSCAPE },
    ],
  },
  {
    slug: "columbia",
    title: "Columbia, Ramadan Activation",
    category: "Commercial",
    location: null,
    year: null,
    featured: true,
    frames: [
      { src: "/work/columbia/1.mp4", aspect: LANDSCAPE },
      { src: "/work/columbia/2.mp4", aspect: LANDSCAPE },
      { src: "/work/columbia/3.mp4", aspect: LANDSCAPE },
      { src: "/work/columbia/4.mp4", aspect: LANDSCAPE },
      { src: "/work/columbia/5.mp4", aspect: LANDSCAPE },
    ],
  },
  {
    slug: "oysho-new-york",
    title: "Oysho, New York",
    category: "Fashion & Editorial",
    location: "New York",
    year: null,
    featured: true,
    // Street/beanie portrait, red jumper (cropped to just her, the
    // 401 Broadway half dropped), camel puffer on the rooftop, brown
    // tracksuit + yoga mat crossing, phone-call portrait.
    frames: [
      { src: "/work/oysho/1.jpg", aspect: 964 / 1398, orientation: "portrait" },
      { src: "/work/oysho/2.jpg", aspect: 882 / 1280, orientation: "portrait" },
      { src: "/work/oysho/3.jpg", aspect: 880 / 1280, orientation: "portrait" },
      { src: "/work/oysho/4.jpg", aspect: 882 / 1282, orientation: "portrait" },
      { src: "/work/oysho/5.jpg", aspect: 964 / 1398, orientation: "portrait" },
    ],
  },
  {
    slug: "vogue-covers",
    title: "Editorial Covers",
    category: "Fashion & Editorial",
    location: null,
    year: null,
    featured: true,
    // Real magazine cover tear-sheets, not production stills — still a
    // stills project, so 4:5 like the rest. Only 4 real covers exist
    // (no 5th), so it's a 4-tile strip, not padded to 5.
    frames: [
      { src: "/work/covers/vogue-arabia-march-en.jpg", aspect: 4 / 5, orientation: "portrait" },
      { src: "/work/covers/vogue-arabia-march-ar.jpg", aspect: 4 / 5, orientation: "portrait" },
      { src: "/work/covers/vogue-arabia-april-en.jpg", aspect: 4 / 5, orientation: "portrait" },
      { src: "/work/covers/vogue-arabia-april-ar.jpg", aspect: 4 / 5, orientation: "portrait" },
    ],
  },
  {
    slug: "yasmin-mansour",
    title: "Vogue Arabia, Yasmin Mansour",
    category: "Fashion & Editorial",
    location: null,
    year: null,
    featured: true,
    // A stills project — tiles render 4:5 (portrait). Leads with the
    // frames shot tall/vertical to begin with (3, 4, 5); the widest
    // frame (1, subject pushed to the far right of a very wide shot)
    // crops hardest in a centered 4:5 box, so it goes last.
    frames: [
      { src: "/work/yasmin-mansoor/3.jpg", aspect: 908 / 1400, orientation: "portrait" },
      { src: "/work/yasmin-mansoor/4.jpg", aspect: 933 / 1400, orientation: "portrait" },
      { src: "/work/yasmin-mansoor/5.jpg", aspect: 933 / 1400, orientation: "portrait" },
      // The wide shot (subject far right) spans the last two columns as
      // one landscape tile, same height as the 4:5 tiles, so she isn't
      // cropped out the way a single 4:5 box cut her off.
      { src: "/work/yasmin-mansoor/1.jpg", aspect: 1400 / 942, orientation: "portrait", span: 2 },
    ],
  },
];

// Secondary credits — no strip of their own, listed in the tabular
// Full Archive index instead (Tier 3). Most are text-only rows (no
// frames yet), but a credit with real frames gets a dropdown — same
// open/close interaction as Careers' role rows — to view its assets
// without promoting it to a full strip above.
const ARCHIVE = [
  {
    title: "Bvlgari × Vogue Arabia",
    category: "Fashion & Editorial",
    location: "Dubai",
    year: null,
    stills: true, // dropdown renders 4:5, capped at 5 images
    frames: [
      { src: "/work/bvlgari/1.jpg", aspect: LANDSCAPE },
      { src: "/work/bvlgari/2.jpg", aspect: LANDSCAPE },
      { src: "/work/bvlgari/3.jpg", aspect: LANDSCAPE },
      { src: "/work/bvlgari/4.jpg", aspect: LANDSCAPE },
      { src: "/work/bvlgari/5.jpg", aspect: LANDSCAPE },
    ],
  },
  {
    title: "J.Crew",
    category: "Fashion & Editorial",
    location: "Leeds, England",
    year: null,
    frames: [
      { src: "/work/j-crew/1.mp4", aspect: LANDSCAPE },
      { src: "/work/j-crew/2.mp4", aspect: LANDSCAPE },
      { src: "/work/j-crew/3.mp4", aspect: LANDSCAPE },
      { src: "/work/j-crew/4.mp4", aspect: LANDSCAPE },
      { src: "/work/j-crew/5.mp4", aspect: LANDSCAPE },
    ],
  },
  {
    title: "The Cliffs",
    category: "Hospitality",
    location: "Dubai",
    year: null,
    stills: true, // portrait stills, 4:5 like Bvlgari
    // Wide sunset toast (landscape) spans two columns in the middle.
    frames: [
      { src: "/work/the-cliffs/1.jpg", aspect: LANDSCAPE },
      { src: "/work/the-cliffs/2.jpg", aspect: LANDSCAPE },
      { src: "/work/the-cliffs/6.jpg", aspect: LANDSCAPE, span: 2 },
      { src: "/work/the-cliffs/3.jpg", aspect: LANDSCAPE },
      { src: "/work/the-cliffs/4.jpg", aspect: LANDSCAPE },
    ],
  },
  {
    title: "Jumeirah, Al Bahar Villas",
    category: "Hospitality",
    location: "Dubai",
    year: null,
    stills: true, // portrait stills, 4:5 like Bvlgari
    frames: [1, 2, 3, 4, 5].map((n) => ({ src: `/work/jumeirah/${n}.jpg`, aspect: LANDSCAPE })),
  },
  {
    title: "Mastercard × SailGP, Luís Figo",
    category: "Commercial",
    location: "Abu Dhabi",
    year: null,
    frames: [
      { src: "/work/mastercard/1.mp4", aspect: LANDSCAPE },
      { src: "/work/mastercard/2.mp4", aspect: LANDSCAPE },
      { src: "/work/mastercard/3.mp4", aspect: LANDSCAPE },
      { src: "/work/mastercard/4.mp4", aspect: LANDSCAPE },
      { src: "/work/mastercard/5.mp4", aspect: LANDSCAPE },
    ],
  },
  {
    title: "JA Resort Global Campaign",
    category: "Hospitality",
    location: "Maldives & Dubai",
    year: null,
    // Motion clips from the master edit, cut at 3:2 (logo end card
    // framed right so the JA mark stays in), with .jpg posters.
    frames: [1, 2, 3, 4, 5].map((n) => ({ src: `/work/ja-resorts/${n}.mp4`, aspect: LANDSCAPE })),
  },
];

// A project with no real frames yet (frames: []) still renders 5
// placeholder tiles so the strip holds its place in the sequence.
const PLACEHOLDER_FRAMES = Array.from({ length: 5 }, () => ({ src: null, orientation: "landscape" }));

// Fixed, non-repeating stagger (0-indexed columns 2,0,3,1,4 — i.e.
// frames .3, .1, .4, .2, .5 — then repeats), so it reads as
// deliberately hand-curated rather than random/jittery.
const MARK_PATTERN = [2, 0, 3, 1, 4];

// Each frame is hard-locked to its orientation's box — 3:2 by
// default, 4:5 for a project/frame explicitly marked portrait — equal
// grid columns divide the row evenly regardless, object-fit: cover
// crops whatever the source's native ratio actually is.
export function Frame({ number, alt, marked, hovered, dimmed, src, orientation = "landscape", span = 1, onClick, onHoverStart, onHoverEnd }) {
  // A spanning tile (span > 1) takes several grid columns and simply
  // stretches to the row height its 4:5/3:2 neighbours set.
  const wide = span > 1;
  return (
    <div
      className={`ws-frame-tile${wide ? " ws-frame-wide" : ""}`}
      style={{
        minWidth: 0,
        ...(wide && { gridColumn: `span ${span}`, display: "flex", flexDirection: "column" }),
        opacity: dimmed ? 0.75 : 1,
        transition: "opacity 250ms ease",
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
      {number && (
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
      )}

      <div
        onClick={onClick}
        style={{
          position: "relative",
          width: "100%",
          ...(wide ? { flex: 1, minHeight: 0 } : { aspectRatio: ORIENTATION_ASPECT[orientation] }),
          cursor: 'url("/onna-cursor.png") 8 8, pointer',
          boxSizing: "border-box",
          border: marked || hovered ? "1.5px solid #111111" : "1.5px solid transparent",
          borderRadius: 0,
          overflow: "hidden",
        }}
      >
        {src ? (
          <Media src={src} alt={alt} />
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
                Portrait Still | Placeholder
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
  const { isMobile } = useChromeMetrics();
  const allFrames = project.frames.length ? project.frames : PLACEHOLDER_FRAMES;
  // No horizontal scrolling on mobile: fit to width instead, taking
  // frames in order until 3 columns are filled (a wide span-2 frame
  // counts as 2), so each tile stays a legible size and a diptych
  // keeps its full width instead of being cropped to one column.
  const frames = isMobile
    ? allFrames.reduce((acc, f) => {
        const used = acc.reduce((n, x) => n + (x.span || 1), 0);
        return used + (f.span || 1) <= 3 ? [...acc, f] : acc;
      }, [])
    : allFrames;

  return (
    <motion.div
      className="ws-row"
      style={{ marginBottom: isMobile ? 12 : 28 }}
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Left rail: single-line index + title, never wraps. Shared
          .strip-label class — also used by Information/Careers'
          numbered section labels, so both match exactly. */}
      <div className="strip-label" style={{ whiteSpace: "nowrap" }}>
        {String(index + 1).padStart(2, "0")}. {project.title.toUpperCase()}
      </div>

      {/* Right track: the frame grid — 5 columns normally, but a
          project with fewer real frames (e.g. Vogue Covers, 4) gets
          that many columns instead of a dangling empty one. Mobile
          caps at 3 columns instead of scrolling sideways, and skips
          the per-tile "01.1" numbers — redundant once there's no
          index to navigate by. */}
      <div>
        <div className="ws-frames" style={{ "--cols": frames.reduce((n, f) => n + (f.span || 1), 0) }}>
          {frames.map((frame, i) => (
            <Frame
              key={i}
              number={isMobile ? null : `${String(index + 1).padStart(2, "0")}.${i + 1}`}
              alt={`${project.title}, frame ${i + 1}`}
              marked={marked === i}
              hovered={hoveredIndex === i}
              dimmed={hoveredIndex !== null && hoveredIndex !== i}
              src={frame.src}
              orientation={frame.orientation}
              span={frame.span}
              onClick={() => setMarked(i)}
              onHoverStart={() => setHoveredIndex(i)}
              onHoverEnd={() => setHoveredIndex(null)}
            />
          ))}
        </div>
        {hasCaseStudy(project.slug) && (
          <Link
            to={`/work/${project.slug}`}
            className="strip-label"
            style={{ display: "inline-block", marginTop: isMobile ? 8 : 12, textDecoration: "none", color: "#111" }}
          >
            View Project &rarr;
          </Link>
        )}
      </div>
    </motion.div>
  );
}

// A credit with real frames gets the same click-to-expand/collapse
// interaction as Careers' role rows (.role-expand/-inner, defined once
// in index.css and reused here): the row itself never wraps, the
// asset grid unfolds beneath it. A credit with no frames yet renders
// the same row with no action and no pointer — nothing to view.
//
// Desktop keeps the original tabular row (index/title/discipline/
// location/assets, aligned columns) and the full frame set on expand.
// Mobile — too narrow for that table — collapses it to just the
// project name + View+, and previews only the first 3 frames.
function ArchiveRow({ item, index, isOpen, onToggle }) {
  const hasFrames = item.frames.length > 0;
  const tileAspect = item.stills ? 4 / 5 : LANDSCAPE;
  const { isMobile } = useChromeMetrics();
  const frames = isMobile ? item.frames.slice(0, 3) : item.frames;

  return (
    <div
      style={{ borderBottom: "1px solid #eaeaea", cursor: hasFrames ? 'url("/onna-cursor.png") 8 8, pointer' : 'url("/onna-cursor.png") 8 8, default' }}
      onClick={hasFrames ? onToggle : undefined}
    >
      {isMobile ? (
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            padding: "10px 0",
          }}
        >
          <div className="strip-label" style={{ whiteSpace: "nowrap" }}>
            {item.title.toUpperCase()}
          </div>
          <div className="role-action" style={{ color: hasFrames ? "#a3a3a3" : "transparent" }}>
            {hasFrames ? (isOpen ? "Close –" : "View +") : "|"}
          </div>
        </div>
      ) : (
        <div
          className="ws-archive-row"
          style={{
            alignItems: "baseline",
            padding: "10px 0",
            fontFamily: MONO,
            fontSize: 13,
            letterSpacing: "0.02em",
            color: "#737373",
          }}
        >
          <div style={{ color: "#111" }}>{String(index + 1).padStart(2, "0")}.</div>
          <div style={{ color: "#111" }}>{item.title.toUpperCase()}</div>
          <div>{item.category}</div>
          <div>{item.location ?? "|"}</div>
          <div className="role-action" style={{ color: hasFrames ? "#a3a3a3" : "transparent" }}>
            {hasFrames ? (isOpen ? "Close –" : "View +") : "|"}
          </div>
        </div>
      )}

      {hasFrames && (
        <div className={`role-expand${isOpen ? " open" : ""}`}>
          <div>
            <div className="role-expand-inner" onClick={(e) => e.stopPropagation()}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${frames.length}, minmax(0, 1fr))`,
                  gap: 10,
                  paddingBottom: 8,
                }}
              >
                {frames.map((frame, i) => (
                  <div
                    key={i}
                    style={{
                      width: "100%",
                      aspectRatio: tileAspect,
                      overflow: "hidden",
                      boxSizing: "border-box",
                    }}
                  >
                    <Media src={frame.src} alt={`${item.title}, frame ${i + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Tier 3 — the index of every secondary credit not given its own
// strip above. Desktop: Index/Title/Discipline/Location/Assets, a real
// table. Mobile: just name + View+ (see ArchiveRow). Only a credit
// with real frames (ARCHIVE item has frames.length) is expandable —
// the rest stay honest placeholder-free text rows.
function ArchiveTable() {
  const [openIndex, setOpenIndex] = useState(null);
  const { isMobile } = useChromeMetrics();

  return (
    <div
      className="ws-row"
      style={{
        marginTop: isMobile ? 32 : 56,
        paddingTop: 28,
        borderTop: "1px solid #eaeaea",
      }}
    >
      {/* Same .strip-label treatment as every "01. PROJECT NAME" rail
          label above — just no number, since this is a section header,
          not a numbered entry. */}
      <div className="strip-label" style={{ whiteSpace: "nowrap" }}>
        Archive
      </div>

      <div>
        {!isMobile && (
          <div
            className="ws-archive-row"
            style={{
              padding: "0 0 10px",
              borderBottom: "1px solid #eaeaea",
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: "0.03em",
              color: "#a3a3a3",
              textTransform: "uppercase",
            }}
          >
            <div>Index</div>
            <div>Title</div>
            <div>Discipline</div>
            <div>Location</div>
            <div>Assets</div>
          </div>
        )}

        {/* Numbering (desktop only) continues from the main PROJECTS
            strips above (e.g. 10, 11...) rather than restarting at 01
            — these are still projects, just without a strip of their
            own. */}
        {ARCHIVE.map((item, i) => (
          <ArchiveRow
            key={item.title}
            item={item}
            index={PROJECTS.length + i}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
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
      <ArchiveTable />
    </div>
  );
}

export default ContactSheet;
