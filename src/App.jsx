import "./App.css";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const SERVICES = [
  {
    title: "Photography Production",
    copy: "End-to-end production for stills campaigns | casting, locations, crew, and on-set delivery.",
  },
  {
    title: "Film & Video Production",
    copy: "From brand films to social cutdowns, produced on time and on budget, anywhere in the world.",
  },
  {
    title: "Full-Service Production",
    copy: "One team handling logistics, permits, crew, and post | so creative stays the only hard part.",
  },
  {
    title: "Post-Production",
    copy: "Edit, grade, and sound finishing, coordinated alongside the shoot so delivery never slips.",
  },
];

const WORK = [
  { title: "Project One", tag: "Photography" },
  { title: "Project Two", tag: "Film" },
  { title: "Project Three", tag: "Campaign" },
  { title: "Project Four", tag: "Photography" },
  { title: "Project Five", tag: "Film" },
  { title: "Project Six", tag: "Campaign" },
];

function App() {
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a href="#top" className="nav-logo">ONNA</a>
          <nav className="nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <p className="hero-eyebrow">Production Company</p>
            <h1>
              We produce photography and film,
              <br />
              wherever the shoot takes us.
            </h1>
            <p className="hero-sub">
              ONNA plans and runs productions end to end | crew, locations, logistics,
              and post | so creative teams can focus on the work.
            </p>
            <a className="btn" href="#contact">Start a project</a>
          </div>
        </section>

        <section id="work" className="section">
          <div className="wrap">
            <h2 className="section-title">Selected Work</h2>
            <div className="grid">
              {WORK.map((w) => (
                <div className="card" key={w.title}>
                  <div className="card-thumb" aria-hidden="true" />
                  <div className="card-body">
                    <span className="card-tag">{w.tag}</span>
                    <h3>{w.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section section-alt">
          <div className="wrap">
            <h2 className="section-title">Services</h2>
            <div className="services">
              {SERVICES.map((s) => (
                <div className="service" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap wrap-narrow">
            <h2 className="section-title">About ONNA</h2>
            <p className="about-copy">
              ONNA is a production company built around the idea that great creative
              deserves great production behind it. We work with brands, agencies, and
              photographers to deliver shoots of every scale | from single-location
              stills days to multi-market campaigns | with the same attention to
              detail throughout.
            </p>
          </div>
        </section>

        <section id="contact" className="section section-alt">
          <div className="wrap wrap-narrow contact">
            <h2 className="section-title">Let's talk</h2>
            <p>Tell us about your shoot and we'll get back to you within a day.</p>
            <a className="btn" href="mailto:hello@onna.com">hello@onna.com</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>&copy; {new Date().getFullYear()} ONNA. All rights reserved.</span>
          <nav className="footer-links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}

export default App;
