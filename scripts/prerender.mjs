// Runs after `vite build`. Writes one real HTML file per page so search
// engines, AI search and link-preview bots that don't run JavaScript get
// the right title, description, canonical, share tags, business details
// and the page's text. React replaces the #root content on load, so
// visitors see exactly the same site as before.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { SITE, PAGES, ORG_JSONLD } from "../src/seo.js";

const dist = new URL("../dist/", import.meta.url);
const src = (p) => readFileSync(new URL("../src/" + p, import.meta.url), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Project list straight from the Work page data, so it never drifts.
const sheet = src("components/ContactSheet.jsx");
const projects = [...sheet.matchAll(/title: "([^"]+)",\s*\n\s*category: "([^"]+)",\s*\n\s*location: (null|"([^"]*)")/g)]
  .map((m) => ({ title: m[1], category: m[2], location: m[4] || "" }));

// Information pillars, from that page's data.
const info = src("pages/Information.jsx");
const pillars = [...info.matchAll(/offer: "([^"]+)",\s*\n\s*description: "([^"]+)",\s*\n\s*services: \[([^\]]+)\]/g)]
  .map((m) => ({ offer: m[1], description: m[2], services: [...m[3].matchAll(/"([^"]+)"/g)].map((x) => x[1]) }));

const careers = src("pages/Careers.jsx");
const roles = [...careers.matchAll(/title: "([^"]+)",[\s\S]*?overview:\s*\n?\s*"([^"]+)"/g)].map((m) => ({ title: m[1], overview: m[2] }));
const cities = [...careers.matchAll(/location: "([^"]+)"/g)].map((m) => m[1]);

const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const nav = `<nav><a href="/work">Work</a> <a href="/information">Information</a> <a href="/careers">Careers</a> <a href="/privacy">Privacy Policy</a></nav>`;

const BODY = {
  "/": `<p>${esc(PAGES["/"].description)}</p>`,
  "/work": list(projects.map((p) => esc([p.title, p.category, p.location].filter(Boolean).join(" | ")))),
  "/information":
    `<h2>Offices</h2><p>ONNA Film, TV &amp; Radio Production Services L.L.C, Business Bay, Dubai</p><p>ONNA Production LLC, Brooklyn, New York</p>` +
    `<h2>Contact</h2><p><a href="mailto:hello@onnaproduction.com">hello@onnaproduction.com</a> | <a href="https://www.instagram.com/onnaproduction/">Instagram</a></p>` +
    `<h2>Pillars</h2>` + pillars.map((p) => `<h3>${esc(p.offer)}</h3><p>${esc(p.description)}</p>${list(p.services.map(esc))}`).join(""),
  "/careers": roles.map((r, i) => `<h2>${esc(r.title)}${cities[i] ? ", " + esc(cities[i]) : ""}</h2><p>${esc(r.overview)}</p>`).join("") +
    `<p>For general submissions to our database, email hello@onnaproduction.com.</p>`,
  "/privacy": `<p>${esc(PAGES["/privacy"].description)}</p>`,
};

const template = readFileSync(new URL("index.html", dist), "utf8");
const setAttr = (html, re, value) => html.replace(re, (m) => m.replace(/(content|href)="[^"]*"/, `$1="${esc(value)}"`));

for (const [path, page] of Object.entries(PAGES)) {
  const url = SITE + (path === "/" ? "/" : path);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = setAttr(html, /<meta\s+name="description"[\s\S]*?\/>/, page.description);
  html = setAttr(html, /<link rel="canonical"[^>]*\/>/, url);
  html = setAttr(html, /<meta property="og:url"[^>]*\/>/, url);
  html = setAttr(html, /<meta property="og:title"[^>]*\/>/, page.title);
  html = setAttr(html, /<meta\s+property="og:description"[\s\S]*?\/>/, page.description);
  html = setAttr(html, /<meta name="twitter:title"[^>]*\/>/, page.title);
  html = setAttr(html, /<meta\s+name="twitter:description"[\s\S]*?\/>/, page.description);
  html = html.replace(/https:\/\/onna-website\.vercel\.app/g, SITE);
  html = html.replace("</head>", `  <script type="application/ld+json">${JSON.stringify(ORG_JSONLD)}</script>\n  </head>`);
  // Same words a visitor sees, laid out plainly; React swaps it out on load.
  const body = BODY[path] ?? `<p>${esc(page.description)}</p><p><a href="/work">All work</a></p>`;
  const hidden = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
  html = html.replace('<div id="root"></div>', `<div id="root"><div style="${hidden}"><h1>${esc(page.h1)}</h1>${nav}${body}</div></div>`);

  if (path === "/") writeFileSync(new URL("index.html", dist), html);
  else {
    mkdirSync(new URL(`_seo${path.slice(0, path.lastIndexOf("/") + 1)}`, dist), { recursive: true });
    writeFileSync(new URL(`_seo${path}.html`, dist), html);
  }
}

// Sitemap and robots follow SITE too.
writeFileSync(new URL("sitemap.xml", dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  Object.keys(PAGES).map((p) => `  <url><loc>${SITE}${p === "/" ? "/" : p}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`);
writeFileSync(new URL("robots.txt", dist), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`prerendered ${Object.keys(PAGES).length} pages | ${projects.length} projects | ${pillars.length} pillars | ${roles.length} roles`);
