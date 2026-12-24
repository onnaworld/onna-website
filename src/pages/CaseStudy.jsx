import { useParams, Link, Navigate } from "react-router-dom";
import SiteChrome, { useChromeMetrics } from "../components/SiteChrome";
import { PROJECTS, Media } from "../components/ContactSheet";

// Not linked from anywhere yet (Work's strips still just mark a tile
// on click) and not in src/seo.js's PAGES, so it's excluded from the
// sitemap/robots and gets no prerendered SEO file — reachable by
// direct URL only, for working on the template before it goes live.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const SERIF = "\"Fraunces\", Georgia, serif";
const ORIENTATION_ASPECT = { landscape: 3 / 2, portrait: 4 / 5 };

// Optional, per-project — fill in as real credits come in. A field
// left out just doesn't render; nothing here is placeholder/fake text.
const CREDITS = {
  "moonlight-basin": { client: "One&Only Moonlight Basin", role: "Full-service production" },
  "aman-saudi": { client: "Aman, Saudi Arabia", role: "Full-service production" },
};

function CaseStudy() {
  const { slug } = useParams();
  const { CONTENT_MARGIN, CONTENT_TOP, FOOTER_BAR, isMobile } = useChromeMetrics();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return <Navigate to="/work" replace />;

  const project = PROJECTS[index];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const credits = CREDITS[project.slug];
  const [hero, ...rest] = project.frames;

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "#FAF9F6", fontFamily: FONT }}>
      <SiteChrome barColor="transparent" textColor="#fff" blend="difference" invertO />

      {/* Full-bleed hero — breaks out of the margin container entirely,
          tall and immersive, the way an editorial spread opens. No
          text on top of it; the title follows below, on the page's own
          ground, the way the rest of the site keeps type off imagery. */}
      {hero && (
        <div style={{ width: "100%", height: isMobile ? "70vh" : "92vh", background: "#111", overflow: "hidden" }}>
          <Media src={hero.src} alt={project.title} />
        </div>
      )}

      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          paddingTop: isMobile ? 48 : 88,
          paddingBottom: FOOTER_BAR + 64,
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
        }}
      >
        {/* Masthead: a small mono eyebrow, then the one serif moment on
            the whole site — reserved for this, so it still reads as
            considered rather than decorative. */}
        <div className="strip-label" style={{ marginBottom: 20 }}>
          {String(index + 1).padStart(2, "0")} | Work
        </div>
        <h1
          style={{
            fontFamily: SERIF,
            fontWeight: 300,
            fontStyle: "italic",
            fontSize: "clamp(36px, 6vw, 84px)",
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
            color: "#111",
            margin: "0 0 24px",
          }}
        >
          {project.title}
        </h1>
        <div className="info-micro" style={{ marginBottom: credits ? 12 : 0 }}>
          {[project.category, project.location].filter(Boolean).join(" | ")}
        </div>
        {credits && (
          <div className="info-micro">
            {Object.values(credits).join(" | ")}
          </div>
        )}
      </div>

      {/* The rest of the set — one image per row, full width, generous
          vertical space between each. No grid, no packed tiles: the
          editorial pacing is the point. */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
          paddingBottom: isMobile ? 64 : 120,
          display: "flex",
          flexDirection: "column",
          gap: isMobile ? 48 : 120,
        }}
      >
        {rest.map((frame, i) => (
          <div
            key={i}
            style={{
              width: frame.orientation === "portrait" ? (isMobile ? "100%" : "62%") : "100%",
              aspectRatio: ORIENTATION_ASPECT[frame.orientation || "landscape"],
              overflow: "hidden",
              background: "#efefed",
            }}
          >
            <Media src={frame.src} alt={`${project.title}, frame ${i + 2}`} />
          </div>
        ))}
      </div>

      {/* Prev / next — minimal, same strip-label treatment as the rest
          of the site, not a new footer style. */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
          paddingBottom: FOOTER_BAR + 48,
          paddingTop: 32,
          borderTop: "1px solid #eaeaea",
          display: "flex",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <Link to={`/work/${prev.slug}`} className="strip-label" style={{ textDecoration: "none" }}>
          &larr; {prev.title.toUpperCase()}
        </Link>
        <Link to="/work" className="strip-label" style={{ textDecoration: "none" }}>
          Index
        </Link>
        <Link to={`/work/${next.slug}`} className="strip-label" style={{ textDecoration: "none" }}>
          {next.title.toUpperCase()} &rarr;
        </Link>
      </div>
    </div>
  );
}

export default CaseStudy;
