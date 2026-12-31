// Per-page search metadata, shared by the app (sets the tab title and
// description on navigation) and scripts/prerender.mjs (writes a real
// HTML file per page at build time so crawlers that don't run JavaScript
// still get the title, description and text).
//
// When the real domain is connected, change SITE and rebuild: every
// canonical, share link and the sitemap follow it.
export const SITE = "https://www.onnaproduction.com";

export const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ONNA",
  alternateName: ["ONNA Production", "ONNA Film, TV & Radio Production Services L.L.C", "ONNA Production LLC"],
  url: SITE + "/",
  logo: SITE + "/apple-touch-icon.png",
  email: "hello@onnaproduction.com",
  description:
    "ONNA is a creative production company based in Dubai and New York, producing stills and motion campaigns, editorials and branded content for fashion, luxury and hospitality brands.",
  sameAs: ["https://www.instagram.com/onnaproduction/"],
  address: [
    { "@type": "PostalAddress", streetAddress: "Iris Bay 2205, Business Bay", addressLocality: "Dubai", addressCountry: "AE" },
    { "@type": "PostalAddress", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" },
  ],
  areaServed: ["United Arab Emirates", "Saudi Arabia", "GCC", "United States", "United Kingdom", "Japan"],
  knowsAbout: ["Creative production", "Film production", "Photography production", "Fashion campaigns", "Luxury hospitality campaigns", "Editorial production"],
};

export const PAGES = {
  "/": {
    title: "ONNA | Creative Production Company, Dubai & New York",
    description:
      "ONNA is a creative production company based in Dubai and New York, producing stills & motion campaigns, editorials and branded content for fashion, luxury and hospitality brands.",
    h1: "ONNA | Creative production company in Dubai and New York",
  },
  "/work": {
    title: "Work | ONNA, Creative Production for Aman, One&Only, Nike & Vogue Arabia",
    description:
      "Selected production work by ONNA: campaigns and editorials for Aman, One&Only, Cipriani, Nike, Columbia, Oysho, Vogue Arabia, Bvlgari, JA Resorts and more.",
    h1: "Work | Selected campaigns and editorials produced by ONNA",
  },
  // Case studies (one per Work strip with a page).
  "/work/moonlight-basin": {
    title: "One&Only Moonlight Basin | Campaign Production | ONNA",
    description: "One&Only Moonlight Basin, Montana: a stills and motion campaign produced by ONNA.",
    h1: "One&Only Moonlight Basin | Campaign Production",
  },
  "/work/aman-saudi": {
    title: "Aman, Saudi Arabia | Film & Stills Production | ONNA",
    description: "Aman, Saudi Arabia: a film and stills campaign produced by ONNA in the Saudi desert.",
    h1: "Aman, Saudi Arabia | Film & Stills Production",
  },
  "/work/cipriani-mr-c": {
    title: "Cipriani, Mr. C Residences | Film & Stills Production | ONNA",
    description: "Cipriani, Mr. C Residences: a brand film and lifestyle stills produced by ONNA with Noë & Associates.",
    h1: "Cipriani, Mr. C Residences | Film & Stills Production",
  },
  "/work/nike": {
    title: "Nike, Vomero 18 | Event Film & Stills | ONNA",
    description: "Nike, Vomero 18: event film and stills produced by ONNA in Dubai, directed and photographed by Will Beach.",
    h1: "Nike, Vomero 18 | Event Film & Stills",
  },
  "/work/columbia": {
    title: "Columbia, Ramadan Activation | Film & Stills | ONNA",
    description: "Columbia Hike Society Ramadan activation on Jebel Jais, Ras Al Khaimah: film and stills produced by ONNA for IMA.",
    h1: "Columbia, Ramadan Activation | Film & Stills",
  },
  "/work/oysho-new-york": {
    title: "Oysho, New York | Campaign Production | ONNA",
    description: "Oysho, New York: a street campaign shot across SoHo, produced by ONNA and photographed by Jonny Nieves.",
    h1: "Oysho, New York | Campaign Production",
  },
  "/work/yasmin-mansour": {
    title: "Vogue Arabia, Yasmin Mansour | Editorial Production | ONNA",
    description: "Vogue Arabia x Yasmin Mansour: a fashion editorial produced by ONNA.",
    h1: "Vogue Arabia, Yasmin Mansour | Editorial Production",
  },
  "/information": {
    title: "About ONNA | Production Services in Dubai & New York",
    description:
      "ONNA provides end-to-end campaign, editorial and cross-market production in Dubai, New York and worldwide: creative production, film & photography, casting, locations, permits and post.",
    h1: "About ONNA | Production services in Dubai and New York",
  },
  "/careers": {
    title: "Careers | Producer Roles in New York & Dubai | ONNA",
    description:
      "Join ONNA: freelance Producer roles in New York and Dubai, plus our roster for line producers, coordinators, art buyers, casting directors and crew.",
    h1: "Careers at ONNA",
  },
  "/privacy": {
    title: "Privacy Policy | ONNA",
    description: "How ONNA collects, uses and protects personal data for contributors, crew and collaborators.",
    h1: "Privacy Policy",
  },
};

export const pageFor = (path) => PAGES[path.replace(/\/+$/, "") || "/"] || PAGES["/"];
