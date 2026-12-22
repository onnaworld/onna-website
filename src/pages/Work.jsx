import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { CATEGORIES, PROJECTS } from "../data/projects";

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

function Work() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: FONT }}>
      <Nav />

      <div className="page-container" style={{ paddingTop: 180, paddingBottom: 120 }}>
        <div style={{ display: "flex", gap: 28, borderBottom: "1px solid #eaeaea", paddingBottom: 16, marginBottom: 8 }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className="info-label"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                fontFamily: FONT,
                color: filter === c ? "#111111" : "#a3a3a3",
                transition: "color 200ms ease",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {visible.map((p) => (
          <div
            key={p.title}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              borderBottom: "1px solid #eaeaea",
              padding: "22px 0",
            }}
          >
            <div className="info-heading">{p.title}</div>
            <div className="info-label">{p.category}</div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default Work;
