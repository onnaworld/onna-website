import { useEffect, useRef, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import SiteChrome, { useChromeMetrics } from "../components/SiteChrome";
import { PROJECTS, Frame, Media } from "../components/ContactSheet";
import { GALLERY, FILMS } from "../caseStudyGallery";
import { FONT } from "../font";

// Not linked from anywhere yet (Work's strips still just mark a tile
// on click) and not in src/seo.js's PAGES, so it's excluded from the
// sitemap/robots and gets no prerendered SEO file — reachable by
// direct URL only, for working on the template before it goes live.

const DIVIDER = { borderTop: "1px solid #eaeaea", margin: "32px 0" };

// Optional, per-project — fill in as real credits come in. A field
// left out just doesn't render; nothing here is placeholder/fake text.
// Projects that stay on the Work page but get no case-study page.
const NO_PAGE = new Set(["vogue-covers"]);

const CREDITS = {
  "moonlight-basin": { client: "One&Only Moonlight Basin", role: "Full-service production" },
  "aman-saudi": {
    client: "Aman, Saudi Arabia",
    role: "Full-service production",
    team: [
      ["Creative Director", "Alexandra Suzymanska"],
      ["Art Director", "Filipe Valgode"],
      ["Director & DOP", "Kristel & Vincent"],
      ["Photographer", "Connor Langford"],
      ["Production", "ONNA"],
    ],
  },
  "cipriani-mr-c": {
    client: "Mr. C Residences",
    agency: "Noë & Associates",
    team: [
      ["Creative Director", "Cian O'Sullivan"],
      ["Director & DOP", "Toby Knott"],
      ["Photographer", "Daniel Benson"],
      ["Stylist", "Sofia Lazzari"],
      ["Hair & Make-up", "Sophie Leach"],
      ["Production", "ONNA"],
    ],
  },
  columbia: {
    client: "Columbia",
    agency: "IMA",
    team: [
      ["Creative Director", "Will Daulphino"],
      ["Director & DOP", "Yusef de Rojas Bentoua"],
      ["Photographer", "Nathan Evans"],
      ["Production", "ONNA"],
    ],
  },
  nike: {
    client: "Nike",
    team: [
      ["Director & Photographer", "Will Beach"],
      ["Production", "ONNA"],
    ],
  },
  "oysho-new-york": {
    client: "Oysho",
    team: [
      ["Photographer", "Jonny Nieves"],
      ["Stylist", "Kostya Goncharuk"],
      ["Make-up", "Mary Irwin"],
      ["Model", "Bonnie Panasenko"],
      ["Production", "ONNA"],
    ],
  },
};

// Full film in a pop-up. Nothing is fetched until it opens: the page
// only ever carries the small looping clips, and the film itself
// (self-hosted, faststart MP4, so it starts playing while it streams)
// loads the moment someone asks for it. Esc, the Close label or a
// click outside the video closes it.
function FilmModal({ src, title, onClose }) {
  const videoRef = useRef(null);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-label={`${title}, film`}
      style={{
        position: "fixed", inset: 0, zIndex: 2147483000, background: "#111",
        display: "flex", alignItems: "center", justifyContent: "center", padding: "6vh 4vw",
        animation: "filmFade 250ms ease",
      }}
    >
      <style>{"@keyframes filmFade{from{opacity:0}to{opacity:1}}"}</style>
      <button
        onClick={onClose}
        className="strip-label"
        style={{ position: "absolute", top: 20, right: 24, background: "none", border: 0, color: "#FAF9F6", cursor: "pointer", padding: 4 }}
      >
        Close
      </button>
      <video
        ref={videoRef}
        src={src}
        poster={src.replace(/\.mp4$/, ".jpg")}
        controls
        autoPlay
        playsInline
        preload="auto"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", display: "block", background: "#000" }}
      />
    </div>
  );
}

function CaseStudy() {
  const { slug } = useParams();
  const { CONTENT_MARGIN, CONTENT_TOP, FOOTER_BAR, isMobile } = useChromeMetrics();
  const [showContent, setShowContent] = useState(false);
  const [marked, setMarked] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [filmOpen, setFilmOpen] = useState(false);

  // index = position on the Work page (keeps the 01./02. numbering in
  // step with it); prev/next only cycle through projects with a page.
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1 || NO_PAGE.has(slug)) return <Navigate to="/work" replace />;

  const project = PROJECTS[index];
  const paged = PROJECTS.filter((p) => !NO_PAGE.has(p.slug));
  const pi = paged.findIndex((p) => p.slug === slug);
  const prev = paged[(pi - 1 + paged.length) % paged.length];
  const next = paged[(pi + 1) % paged.length];
  const credits = CREDITS[project.slug];
  const frames = project.frames;
  const gallery = GALLERY[project.slug] || [];
  const film = FILMS[project.slug];

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "#FAF9F6", fontFamily: FONT }}>
      <SiteChrome onReady={() => setShowContent(true)} barColor="#FAF9F6" />

      <div
        style={{
          maxWidth: 1440,
          paddingTop: CONTENT_TOP + 24,
          paddingBottom: FOOTER_BAR + 48,
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
          opacity: showContent ? 1 : 0,
          transform: showContent ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 250ms ease, transform 250ms ease",
        }}
      >
        <Link to="/work" className="strip-label" style={{ display: "inline-block", marginBottom: 32, textDecoration: "none" }}>
          &larr; Work
        </Link>

        {/* Same rail + track row every Work strip uses, same numbered
            label, same Frame tiles — this is a Work strip, just on its
            own page with every frame instead of the mobile-capped set. */}
        <div className="ws-row">
          <div className="strip-label" style={{ whiteSpace: "nowrap" }}>
            {String(index + 1).padStart(2, "0")}. {project.title.toUpperCase()}
          </div>

          <div>
          <div className="ws-frames" style={{ "--cols": frames.reduce((n, f) => n + (f.span || 1), 0) }}>
            {frames.map((frame, i) => (
              <Frame
                key={i}
                number={`${String(index + 1).padStart(2, "0")}.${i + 1}`}
                alt={`${project.title}, frame ${i + 1}`}
                marked={marked === i}
                hovered={hoveredIndex === i}
                dimmed={hoveredIndex !== null && hoveredIndex !== i}
                src={frame.src}
                orientation={frame.orientation}
                span={isMobile ? 1 : frame.span}
                onClick={() => setMarked(i)}
                onHoverStart={() => setHoveredIndex(i)}
                onHoverEnd={() => setHoveredIndex(null)}
              />
            ))}
          </div>
            {film && (
              <button
                onClick={() => setFilmOpen(true)}
                className="strip-label"
                style={{ marginTop: 14, background: "none", border: 0, padding: 0, color: "#111", cursor: 'url("/onna-cursor.png") 8 8, pointer' }}
              >
                Play Film &rarr;
              </button>
            )}
          </div>
        </div>

        {/* Stills gallery: justified rows. Each image's flex-grow is its
            own aspect ratio and its box keeps that ratio, so every image
            in a row lands at exactly the same height and the row fills
            the full track width, whatever mix of portrait/landscape it
            holds. Nothing is cropped. */}
        {gallery.length > 0 && (
          <>
            <div style={DIVIDER} />
            <div className="ws-row">
              <div className="strip-label" style={{ whiteSpace: "nowrap" }}>Stills</div>
              <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 4 : 12 }}>
                {gallery.map((row, r) => (
                  <div key={r} style={{ display: "flex", gap: isMobile ? 4 : 12 }}>
                    {row.map((img, i) => (
                      <div key={i} style={{ flex: `${img.aspect} 1 0%`, minWidth: 0, aspectRatio: img.aspect }}>
                        <Media src={img.src} alt={`${project.title}, still`} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div style={DIVIDER} />

        {/* Details — same info-micro/info-body pattern Information's
            About row uses, not a new style. */}
        <div className="ws-row">
          <div className="strip-label" style={{ whiteSpace: "nowrap" }}>Details</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: isMobile ? 16 : 48 }}>
            <div>
              <div className="info-micro" style={{ marginBottom: 4 }}>Discipline</div>
              <div className="info-body" style={{ color: "#111" }}>{project.category}</div>
            </div>
            {project.location && (
              <div>
                <div className="info-micro" style={{ marginBottom: 4 }}>Location</div>
                <div className="info-body" style={{ color: "#111" }}>{project.location}</div>
              </div>
            )}
            {credits &&
              Object.entries(credits).filter(([label]) => label !== "team").map(([label, value]) => (
                <div key={label}>
                  <div className="info-micro" style={{ marginBottom: 4 }}>{label}</div>
                  <div className="info-body" style={{ color: "#111" }}>{value}</div>
                </div>
              ))}
          </div>
        </div>

        {credits?.team?.length > 0 && (
          <>
            <div style={DIVIDER} />
            <div className="ws-row">
              <div className="strip-label" style={{ whiteSpace: "nowrap" }}>Credits</div>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(auto-fill, minmax(180px, 1fr))", gap: isMobile ? 16 : "20px 48px" }}>
                {credits.team.map(([role, name]) => (
                  <div key={role}>
                    <div className="info-micro" style={{ marginBottom: 4 }}>{role}</div>
                    <div className="info-body" style={{ color: "#111" }}>{name}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div style={DIVIDER} />

        {/* Prev / next project — same strip-label rail treatment. */}
        <div className="ws-row">
          <div className="strip-label" style={{ whiteSpace: "nowrap" }}>Next</div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Link to={`/work/${prev.slug}`} className="strip-label" style={{ textDecoration: "none" }}>
              &larr; {prev.title.toUpperCase()}
            </Link>
            <Link to={`/work/${next.slug}`} className="strip-label" style={{ textDecoration: "none" }}>
              {next.title.toUpperCase()} &rarr;
            </Link>
          </div>
        </div>
      </div>
      {filmOpen && film && <FilmModal src={film} title={project.title} onClose={() => setFilmOpen(false)} />}
    </div>
  );
}

export default CaseStudy;
