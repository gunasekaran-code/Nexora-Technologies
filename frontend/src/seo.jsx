import { useEffect } from "react";
import ogImage from "../images/Neon Green -t.png";

/* ------------------------------------------------------------------ */
/*  Site-wide SEO                                                      */
/* ------------------------------------------------------------------ */

/* THE ONE THING TO FILL IN once the domain is live, e.g.
   "https://Nexora Technologies.in" -- no trailing slash.

   While this is empty the hook below deliberately emits no canonical tag and
   no og:url. That is on purpose: a canonical pointing at the wrong host tells
   Google the real page is somewhere else, which is worse for ranking than
   having no canonical at all. Set this one string and every page gets its
   canonical, its og:url and a correct share preview. */
export const SITE_URL = "";

const SITE_NAME = "Nexora Technologies";

/* Used as the fallback share image. Replaced by a purpose-made 1200x630 card
   if one is ever added to frontend/public/. */
const OG_IMAGE_PATH = ogImage;

/* Written once, read by <SiteStructuredData /> below. Only verified facts
   that appear on the site go in this structured data. */
const ORGANISATION = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Nexora Technologies",
  description:
    "Web and app development studio in Chennai, building websites, mobile apps and web applications for businesses across India.",
  email: "nexoratechnologie.contact@gmail.com",
  telephone: "+91-9962089705",
  areaServed: "IN",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No 26, Velachery Main Road, Pallikaranai",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600100",
    addressCountry: "IN",
  },
};

/* ------------------------------------------------------------------ */
/*  Meta tag plumbing                                                  */
/* ------------------------------------------------------------------ */

/* Finds the tag or creates it, so index.html only has to carry the two that
   matter before JavaScript runs. Returns the element and whether it already
   existed, which is what lets the cleanup below put things back exactly. */
function upsertTag(selector, create) {
  const existing = document.head.querySelector(selector);

  if (existing) return { el: existing, created: false };

  const el = create();

  document.head.appendChild(el);

  return { el, created: true };
}

function setMeta(attr, key, content) {
  const { el, created } = upsertTag(`meta[${attr}="${key}"]`, () => {
    const meta = document.createElement("meta");

    meta.setAttribute(attr, key);

    return meta;
  });

  const previous = el.getAttribute("content");

  el.setAttribute("content", content);

  /* Undo: remove tags this call invented, restore the ones it borrowed. A
     route change otherwise leaves the previous page's description behind. */
  return () => {
    if (created) el.remove();
    else if (previous !== null) el.setAttribute("content", previous);
  };
}

function setLink(rel, href) {
  const { el, created } = upsertTag(`link[rel="${rel}"]`, () => {
    const link = document.createElement("link");

    link.setAttribute("rel", rel);

    return link;
  });

  const previous = el.getAttribute("href");

  el.setAttribute("href", href);

  return () => {
    if (created) el.remove();
    else if (previous !== null) el.setAttribute("href", previous);
  };
}

/* ------------------------------------------------------------------ */
/*  The hook every page calls                                          */
/* ------------------------------------------------------------------ */

/* One call per page, replacing the document.title effect each page used to
   carry its own copy of:

     usePageMeta({
       title: "Services — Nexora Technologies, Chennai",
       description: "...",
       path: "/services",
     });

   `description` is what Google prints under the blue link and what WhatsApp
   shows when the URL is pasted, so it is worth writing per page rather than
   letting all eight share the homepage's. Keep it around 150-160 characters:
   Google truncates beyond that.

   A caveat worth knowing: this runs in the browser, so it only helps crawlers
   that execute JavaScript. Google does. WhatsApp, LinkedIn, Facebook and Bing
   largely do not -- see the note at the bottom of this file. */
export function usePageMeta({ title, description, path }) {
  useEffect(() => {
    const previousTitle = document.title;
    const undo = [];

    document.title = title;

    if (description) {
      undo.push(setMeta("name", "description", description));
      undo.push(setMeta("property", "og:description", description));
      undo.push(setMeta("name", "twitter:description", description));
    }

    undo.push(setMeta("property", "og:title", title));
    undo.push(setMeta("property", "og:site_name", SITE_NAME));
    undo.push(setMeta("property", "og:type", "website"));
    undo.push(setMeta("name", "twitter:title", title));
    undo.push(setMeta("name", "twitter:card", "summary_large_image"));

    /* Everything below needs an absolute URL, which needs the domain. */
    if (SITE_URL && path) {
      const url = `${SITE_URL}${path}`;

      undo.push(setLink("canonical", url));
      undo.push(setMeta("property", "og:url", url));
      undo.push(setMeta("property", "og:image", `${SITE_URL}${OG_IMAGE_PATH}`));
      undo.push(setMeta("name", "twitter:image", `${SITE_URL}${OG_IMAGE_PATH}`));
    }

    return () => {
      document.title = previousTitle;
      /* Reverse order, so a tag touched twice lands back on its first value. */
      for (const revert of undo.reverse()) revert();
    };
  }, [title, description, path]);
}

/* ------------------------------------------------------------------ */
/*  Structured data                                                    */
/* ------------------------------------------------------------------ */

/* Rendered once, from the shell, so every route carries it. This is what
   feeds the business panel Google shows for a local search -- name, phone,
   area served -- and it is the part of SEO that a studio in a named town
   benefits from most. */
export function SiteStructuredData() {
  const data = SITE_URL ? { ...ORGANISATION, url: SITE_URL } : ORGANISATION;

  return (
    <script
      type="application/ld+json"
      /* JSON, not markup: the string is built by JSON.stringify from the
         object above, never from anything a visitor typed. */
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/* ------------------------------------------------------------------ */

/* WHAT THIS FILE CANNOT FIX
 *
 * The site is a client-rendered SPA: the HTML the server sends is an empty
 * <div id="root">, and everything above runs only after React boots. Google
 * renders JavaScript and will see it. WhatsApp, LinkedIn, Facebook, Twitter
 * and Bing read the raw HTML and stop there, so every shared link shows the
 * homepage title and description from index.html regardless of which page was
 * shared.
 *
 * Fixing that properly means pre-rendering the eight routes to static HTML at
 * build time (vite-plugin-ssg, react-snap or similar). That is a build-config
 * change, not a content change, which is why it is flagged here rather than
 * attempted alongside the meta tags.
 */
