import { useParams, Link, Navigate } from "react-router-dom";
import SiteChrome, { useChromeMetrics } from "../components/SiteChrome";
import { PROJECTS, Media } from "../components/ContactSheet";

// Not linked from anywhere yet (Work's strips still just mark a tile
// on click) and not in src/seo.js's PAGES, so it's excluded from the
// sitemap/robots and gets no prerendered SEO file — reachable by
// direct URL only, for working on the template before it goes live.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";
const MONO = "\"JetBrains Mono\", \"IBM Plex Mono\", \"SF Mono\", Menlo, Consolas, monospace";
const LANDSCAPE = 3 / 2;
const ORIENTATION_ASPECT = { landscape: LANDSCAPE, portrait: 4 / 5 };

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
  const hero = project.frames[0];

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "#FAF9F6", fontFamily: FONT }}>
      <SiteChrome barColor="#FAF9F6" />

      <div
        style={{
          maxWidth: 1200,
          paddingTop: CONTENT_TOP + 24,
          paddingBottom: FOOTER_BAR + 48,
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
        }}
      >
        <Link to="/work" className="strip-label" style={{ display: "inline-block", marginBottom: 32, textDecoration: "none" }}>
          &larr; Work
        </Link>

        {/* Hero — the project's own logo/opener frame, full width. */}
        {hero && (
          <div
            style={{
              width: "100%",
              aspectRatio: isMobile ? 4 / 5 : 21 / 9,
              overflow: "hidden",
              marginBottom: isMobile ? 24 : 40,
              background: "#efefed",
            }}
          >
            <Media src={hero.src} alt={project.title} />
          </div>
        )}

        {/* Title + meta */}
        <div style={{ marginBottom: credits ? 24 : 40 }}>
          <div className="strip-label" style={{ marginBottom: 12 }}>
            {String(index + 1).padStart(2, "0")}. {project.title.toUpperCase()}
          </div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", margin: "0 0 12px", color: "#111", letterSpacing: "-0.01em" }}>
            {project.title}
          </h1>
          <div className="info-micro">
            {[project.category, project.location].filter(Boolean).join(" | ")}
          </div>
        </div>

        {/* Credits — only the fields actually filled in for CREDITS[slug]. */}
        {credits && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: isMobile ? 16 : 48,
              marginBottom: 40,
              paddingBottom: 24,
              borderBottom: "1px solid #eaeaea",
            }}
          >
            {Object.entries(credits).map(([label, value]) => (
              <div key={label}>
                <div className="info-micro" style={{ marginBottom: 4 }}>{label}</div>
                <div className="info-body" style={{ color: "#111" }}>{value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Full gallery — every frame, each kept to its own orientation's
            box but laid out two-up (one-up on mobile) instead of the
            compact 5-across grid Work uses, for a spacious case-study
            read rather than a contact sheet. */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
            gap: isMobile ? 16 : 24,
          }}
        >
          {project.frames.map((frame, i) => (
            <div
              key={i}
              style={{
                width: "100%",
                aspectRatio: ORIENTATION_ASPECT[frame.orientation || "landscape"],
                overflow: "hidden",
                background: "#efefed",
                gridColumn: !isMobile && frame.span > 1 ? "span 2" : undefined,
              }}
            >
              <Media src={frame.src} alt={`${project.title}, frame ${i + 1}`} />
            </div>
          ))}
        </div>

        {/* Prev / next project */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 56,
            paddingTop: 24,
            borderTop: "1px solid #eaeaea",
            fontFamily: MONO,
          }}
        >
          <Link to={`/work/${prev.slug}`} className="strip-label" style={{ textDecoration: "none" }}>
            &larr; {prev.title}
          </Link>
          <Link to={`/work/${next.slug}`} className="strip-label" style={{ textDecoration: "none" }}>
            {next.title} &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CaseStudy;
