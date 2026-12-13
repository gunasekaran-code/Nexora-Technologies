import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Plus,
  Minus,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe,
  Smartphone,
  Layers,
  Megaphone,
  Send,
} from "lucide-react";


/* Horizontal Nexora lockup with a transparent background. */
import brandLogo from "../images/Neon Green -t.png";
import problemsArt from "../images/problems.webp";
import { BrandVisual } from "./BrandScene.jsx";
import heroPageArt from "../images/heropage.webp";
import { PHONE_LENGTH, handlePhoneChange } from "./phone.js";
import { formatPhone } from "./emailFormat.js";
import { sendNotification } from "./notify.js";
import { CountUp, Reveal, TiltCard, TiltStage, useCinematicScene, usePrefersReducedMotion } from "./motion.jsx";
import { usePageMeta, SiteStructuredData } from "./seo.jsx";

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

/* A "#id" entry is a section of the landing page; a "/path" entry is a route
   of its own. NavAnchor is what tells the two apart. */
const NAV_LINKS = [
  // { label: "Why us", href: "#why" },
  // { label: "FAQ", href: "#faq" },
  { label: "About us", href: "/about" },
  // { label: "Team", href: "/team" },
  { label: "Work", href: "/work" },
  { label: "Clients", href: "/clients" },
  { label: "Services", href: "/services" },
  { label: "Internships", href: "/internships" },
  { label: "Careers", href: "/careers" },
];

const INDUSTRIES = [
  "E-commerce",
  "Real estate",
  "Automotive",
  "Rice brands",
  "Construction & interior",
  "Appliances",
];

const HERO_STATS = [
  { value: "50+", label: "Businesses launched" },
  { value: "4–8 wk", label: "Typical turnaround" },
  { value: "97%", label: "Client satisfaction" },
];

const PROBLEMS = [
  {
    title: "Invisible online",
    body:
      "Customers search, find a competitor, and never know you existed. No site, an outdated one, or a page nobody can find on Google costs you the enquiry before a conversation ever starts.",
  },
  {
    title: "Built without a plan",
    body:
      "A template got picked, content got pasted in, and nothing was designed around how people actually buy from you. It looks acceptable and it converts nobody.",
  },
  {
    title: "Tools that do not connect",
    body:
      "Enquiries in one inbox, orders in a spreadsheet, stock on WhatsApp. Your team retypes the same data all day because the systems were never built to talk to each other.",
  },
];

const SERVICES = [
  {
    icon: Globe,
    title: "Website Development",
    body:
      "Marketing sites, catalogues and storefronts built to be found and to sell. Fast, mobile-first, structured for search, and handed over with a CMS your team can actually update without calling us.",
    tags: ["Corporate sites", "E-commerce", "Landing pages", "SEO foundation", "CMS"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    body:
      "Android and iOS apps from a single codebase — customer apps, field-team apps, booking and loyalty. Designed around the few actions people repeat every day, not around a feature list.",
    tags: ["React Native", "Android & iOS", "Push notifications", "Payments", "Offline-first"],
  },
  {
    icon: Layers,
    title: "Web Application Development",
    body:
      "Dashboards, portals and internal tools that replace the spreadsheets. Role-based access, live reporting, and integrations with the billing, CRM and inventory you already run.",
    tags: ["Dashboards", "Admin portals", "APIs & integrations", "Automation", "Cloud hosting"],
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    body:
      "Traffic that turns into enquiries, not vanity impressions. Search, ads and social run against your real pipeline — we report on which campaigns brought paying customers, and stop spending on the ones that did not.",
    tags: ["SEO", "Google Ads", "Meta Ads", "Social media", "Analytics & reporting"],
  },
];

const WHY_STATS = [
  {
    value: "4–8",
    unit: "weeks",
    label: "To launch",
    body: "Scoped in week one, shipped in phases you can see and comment on.",
  },
  {
    value: "0",
    unit: "surprises",
    label: "Transparent pricing",
    body: "A fixed quote per phase. No hourly creep, no hidden line items.",
  },
  {
    value: "6+",
    unit: "years",
    label: "Of experience",
    body: "Building for Chennai businesses and brands across India.",
  },
  {
    value: "97",
    unit: "%",
    label: "Satisfaction rate",
    body: "Most new work reaches us through referrals and repeat clients.",
  },
];

const INSIGHT_POINTS = [
  "One team from strategy through design, build and launch — nothing lost in a handoff.",
  "Every page planned around a conversion goal, not around a template's layout.",
  "Performance and Core Web Vitals treated as a requirement, never an afterthought.",
  "Analytics and enquiry tracking wired in on day one so you can see what works.",
  "Documentation and training on handover, so your team owns the product afterwards.",
];

const CHART_BARS = [
  { label: "Discover", height: 40 },
  { label: "Design", height: 58 },
  { label: "Build", height: 76 },
  { label: "Launch", height: 88 },
  { label: "Grow", height: 100 },
];

const FAQS = [
  {
    q: "How long does a project take?",
    a: "Most websites go live in four to six weeks, and most apps or web applications in six to twelve. We confirm the timeline after a short discovery call, then ship in phases so you see progress every week instead of waiting for one big reveal at the end.",
  },
  {
    q: "How is pricing structured?",
    a: "A fixed quote per phase, agreed before any work begins. You receive a written scope covering what is included, what is not, and the payment milestones. If the scope changes mid-project, we re-quote that change in writing before anyone starts on it.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes thirty days of post-launch support for fixes and small changes. After that you can move to a monthly care plan covering hosting, updates, backups, security patches and a set number of change requests, or simply call us when something comes up.",
  },
  {
    q: "Can you redesign an existing website or app?",
    a: "Yes, and it is a large part of what we do. We audit what you have, keep the pages and rankings that already work, and rebuild the rest. Content, URLs and search visibility are migrated carefully so that a redesign never undoes years of accumulated traffic.",
  },
  {
    q: "What technology do you build on?",
    a: "React and Next.js on the front end, Node.js or Laravel on the back end, React Native for mobile, and PostgreSQL or MySQL for data. We use WordPress or Shopify where a client genuinely needs them. No proprietary builder that locks you to us.",
  },
  {
    q: "Will it work properly on mobile?",
    a: "We design mobile-first, because that is where most of your traffic already is. Every build is tested on real Android and iOS devices across common screen sizes, and we check load speed on slower mobile connections before anything goes live.",
  },
];

const SERVICE_OPTIONS = [
  "Website Development",
  "Mobile App Development",
  "Web Application Development",
  "Digital Marketing",
  "Redesign or revamp",
  "Something else",
];

/* WhatsApp mark used by the direct-contact buttons. */
export function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.33 4.96L2 22l5.3-1.38a9.9 9.9 0 0 0 4.74 1.2c5.46 0 9.9-4.44 9.9-9.9a9.83 9.83 0 0 0-2.9-7A9.83 9.83 0 0 0 12.04 2zm5.8 14.14c-.25.7-1.45 1.33-2 1.41-.51.08-1.15.11-1.86-.12-.43-.13-.98-.32-1.69-.62-2.97-1.28-4.9-4.27-5.05-4.47-.15-.2-1.21-1.6-1.21-3.06s.77-2.17 1.04-2.47c.27-.3.59-.37.79-.37h.56c.18.01.42-.07.66.5.24.6.83 2.06.9 2.21.08.15.13.32.03.52-.1.2-.15.32-.3.5l-.45.52c-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.3 2.36 1.45.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.7.8 2 .95.3.15.5.23.57.35.07.13.07.73-.18 1.42z" />
    </svg>
  );
}

/* wa.me opens an empty chat unless ?text= carries a draft, so give the visitor
   a first line they can just hit send on. */
export const WHATSAPP_NUMBER = "919962089705";
const WHATSAPP_MESSAGE =
  "Hi Nexora Technologies, I found you through your website. I'd like to talk about a project for my business.";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

export const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92D20]";

/* FOCUS in white, for red surfaces (the footer, the contact form) where the
   red ring would disappear. */
const WHITE_FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return reduced;
}

function useBrandFonts() {
  useEffect(() => {
    const id = "nexora-technologies-fonts";
    if (typeof document === "undefined" || document.getElementById(id)) return;

    const preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    preconnect.href = "https://fonts.gstatic.com";
    preconnect.crossOrigin = "anonymous";
    document.head.appendChild(preconnect);

    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap";
    document.head.appendChild(link);
  }, []);
}

/*  Keyframes live inline so the component stays self-contained: no stylesheet
    to wire up, no Tailwind config changes. Every animated element also carries
    `ch-anim`, which the reduced-motion query below neutralises — animations
    only ever add motion to a correct static layout, so switching them off
    leaves each element in its finished state.                                */
function BrandStyles() {
  return (
    <style>{`
      html { scroll-behavior: smooth; scroll-padding-top: 5.5rem; }
      @keyframes ch-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-16px); } }
      @keyframes ch-drift { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(14px); } }
      @keyframes ch-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes ch-spin-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
      @keyframes ch-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      @keyframes ch-rise { from { transform: scaleY(0.02); opacity: 0; } to { transform: scaleY(1); opacity: 1; } }
      @keyframes ch-glow { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.75; transform: scale(1.09); } }
      /* Team cards swing in from below the viewer's eyeline. The parent sets
         the perspective, so only the rotation belongs here. */
      /* perspective() lives in the keyframe itself, so a Reveal outside a
         TiltStage still swings in 3D instead of flattening into a squash. */
      @keyframes ch-card-in {
        from { opacity: 0; filter: blur(6px); transform: perspective(1100px) translate3d(0, 48px, -90px) rotateX(-18deg) scale(0.94); }
        to   { opacity: 1; filter: blur(0); transform: perspective(1100px) translate3d(0, 0, 0) rotateX(0deg) scale(1); }
      }
      /* A plain class rather than a Tailwind arbitrary utility: the commas
         inside cubic-bezier() stop the v4 scanner recognising the candidate,
         so [animation:...] silently compiles to nothing. */
      .ch-card-in { animation: ch-card-in 900ms cubic-bezier(0.22, 1, 0.36, 1) both; }

      /* ---- Shared 3D tilt (motion.jsx TiltStage / TiltCard) ----------- */
      /* The stage owns the vanishing point so a row of cards tips like one
         surface; every level between it and a card has to keep the 3D
         context alive, or the card's translateZ flattens into a skew. */
      .ch-tilt-stage { perspective: 1200px; perspective-origin: 50% 45%; }
      .ch-tilt-stage, .ch-tilt-stage > * { transform-style: preserve-3d; }
      .ch-tilt {
        transform-style: preserve-3d;
        transform: rotateX(var(--ch-rx, 0deg)) rotateY(var(--ch-ry, 0deg)) scale(var(--ch-scale, 1));
        transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms ease, border-color 300ms ease;
      }
      .ch-tilt:hover { --ch-scale: 1.02; box-shadow: 0 30px 60px -24px rgba(23, 23, 26, 0.35); }

      /* ---- Hero illustrations (ch-hero-art) --------------------------- */
      /* The pictures are rendered on white, which read as a pasted-in box on
         the #FAFAFA page. multiply drops the white out, the edge mask feathers
         whatever tint is left, and the image floats in a gentle 3D tilt that
         squares up under the pointer. */
      .ch-hero-art-stage { perspective: 1400px; }
      .ch-hero-art {
        mix-blend-mode: multiply;
        -webkit-mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent),
          linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent);
        -webkit-mask-composite: source-in;
        mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent),
          linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent);
        mask-composite: intersect;
        transform: rotateX(8deg) rotateY(-10deg);
        transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        animation: ch-hero-art-float 7s ease-in-out infinite;
      }
      .ch-hero-art-stage:hover .ch-hero-art { transform: rotateX(0deg) rotateY(0deg) scale(1.02); }
      @keyframes ch-hero-art-float {
        0%, 100% { translate: 0 0; }
        50% { translate: 0 -12px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .ch-hero-art { animation: none; transform: none; transition: none; }
      }

      /* ---- Neon service cards (ch-neon-card) -------------------------- */
      /* Hover fills the card with flat brand red -- no glow or shadow
         outside it; the text flips to white through group-hover/tilt in the
         markup. */
      .ch-neon-card { transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, background-color 300ms ease; }
      .ch-neon-card:hover, .ch-neon-card:focus-within {
        background-color: #D92D20;
        border-color: #D92D20;
        box-shadow: none;
      }

      /* ---- Client logo wall (the 3D marquee on /clients) -------------- */
      @keyframes ch-marquee-reverse { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      /* The stage holds the vanishing point; the deck leans away from the
         viewer so the two rows read as a surface receding into the page. */
      .ch-logo-stage { perspective: 1400px; perspective-origin: 50% 40%; }
      .ch-logo-deck { transform: rotateX(9deg); }
      /* perspective only reaches its direct children, so every level between
         the deck and a tile has to keep the 3D context alive -- one flat
         ancestor and the tiles' translateZ renders as a plain skew. */
      .ch-logo-deck, .ch-logo-deck ul, .ch-logo-deck li { transform-style: preserve-3d; }
      /* Tiles dissolve at both ends instead of being chopped by the viewport. */
      .ch-logo-fade {
        -webkit-mask-image: linear-gradient(to right, transparent, #000 9%, #000 91%, transparent);
        mask-image: linear-gradient(to right, transparent, #000 9%, #000 91%, transparent);
      }
      /* Two speeds in opposite directions: the rows never line up, so the
         wall keeps moving without ever looking like one sliding block. */
      .ch-logo-row { animation: ch-marquee 42s linear infinite; }
      .ch-logo-row-reverse { animation: ch-marquee-reverse 52s linear infinite; }
      /* Hovering anywhere on the wall holds it still, so a logo can be read
         and clicked rather than chased. */
      .ch-logo-stage:hover .ch-logo-row,
      .ch-logo-stage:hover .ch-logo-row-reverse { animation-play-state: paused; }
      /* Written here rather than as Tailwind arbitrary utilities: the commas
         in cubic-bezier() and the multi-part transform stop the v4 scanner
         recognising the candidate, and it compiles to nothing. */
      .ch-logo-tile {
        transform-style: preserve-3d;
        transform: translateZ(0) rotateY(0deg);
        transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease, border-color 300ms ease;
      }
      .ch-logo-tile:hover {
        transform: translateZ(72px) rotateY(-10deg) scale(1.05);
        box-shadow: 0 34px 60px -24px rgba(23, 23, 26, 0.5);
      }
      /* ---- About hero: the brand plate ------------------------------- */
      /* The stage owns the perspective, the plate owns the rotation -- the
         same split the logo wall uses. The plate turns through a shallow arc
         and lifts toward the viewer at the midpoint, so it reads as a physical
         card catching light rather than a picture that wobbles. */
      @keyframes ch-plate {
        0%, 100% { transform: rotateY(-15deg) rotateX(7deg) translateY(0) translateZ(0); }
        50%      { transform: rotateY(15deg) rotateX(-5deg) translateY(-14px) translateZ(46px); }
      }
      .ch-plate-stage { perspective: 1100px; perspective-origin: 50% 45%; }
      .ch-plate-stage, .ch-plate { transform-style: preserve-3d; }
      .ch-plate { animation: ch-plate 9s ease-in-out infinite; }
      /* Hovering holds the plate still so the mark can be read square on. */
      .ch-plate-stage:hover .ch-plate { animation-play-state: paused; }
      .ch-plate-glow { animation: ch-glow 7s ease-in-out infinite; }

      /* ---- 3D call-to-action buttons (ch-btn-3d) ---------------------- */
      /* A red slab with a darker edge under it. Hover lifts it toward the
         viewer and tips the top back so the edge shows, a light sweeps
         across the face, and a press pushes it flat into the page.
         perspective() sits in the transform so the button needs no 3D
         parent -- the header and the hero are both flat. */
      .ch-btn-3d {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        transform: perspective(500px) translate3d(0, 0, 0) rotateX(0deg);
        box-shadow: 0 3px 0 #9b1d13, 0 8px 18px -8px rgba(217, 45, 32, 0.55);
        transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 380ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease;
      }
      .ch-btn-3d::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        background: linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.42) 48%, transparent 66%);
        transform: translateX(-130%);
        transition: transform 750ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .ch-btn-3d::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        background: linear-gradient(to bottom, rgba(255, 255, 255, 0.22), transparent 55%);
        opacity: 0;
        transition: opacity 300ms ease;
      }
      .ch-btn-3d svg { transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1); }
      .ch-btn-3d:hover, .ch-btn-3d:focus-visible {
        background-color: #e5372a;
        transform: perspective(500px) translate3d(0, -4px, 14px) rotateX(16deg);
        box-shadow: 0 7px 0 #9b1d13, 0 22px 34px -12px rgba(217, 45, 32, 0.7);
      }
      .ch-btn-3d:hover::before, .ch-btn-3d:focus-visible::before { transform: translateX(130%); }
      .ch-btn-3d:hover::after, .ch-btn-3d:focus-visible::after { opacity: 1; }
      .ch-btn-3d:hover svg { transform: translateX(4px) translateZ(0); }
      /* The neon variant adds a red glow around the lifted slab. */
      .ch-btn-3d.ch-btn-neon:hover, .ch-btn-3d.ch-btn-neon:focus-visible {
        box-shadow: 0 7px 0 #9b1d13, 0 0 20px rgba(255, 59, 48, 0.6), 0 0 48px rgba(255, 59, 48, 0.35), 0 22px 34px -12px rgba(217, 45, 32, 0.7);
      }
      /* The light variant for red sections: a white slab on a deep red edge,
         so it still reads as a button on a red ground. */
      .ch-btn-3d.ch-btn-light { box-shadow: 0 3px 0 #9b1d13, 0 8px 18px -8px rgba(23, 23, 26, 0.35); }
      .ch-btn-3d.ch-btn-light::before { background: linear-gradient(115deg, transparent 30%, rgba(217, 45, 32, 0.16) 48%, transparent 66%); }
      .ch-btn-3d.ch-btn-light:hover, .ch-btn-3d.ch-btn-light:focus-visible {
        background-color: #ffffff;
        box-shadow: 0 7px 0 #9b1d13, 0 22px 34px -12px rgba(23, 23, 26, 0.45);
      }
      .ch-btn-3d.ch-btn-light:active { box-shadow: 0 1px 0 #9b1d13, 0 4px 10px -6px rgba(23, 23, 26, 0.35); }
      .ch-btn-3d:active {
        transform: perspective(500px) translate3d(0, 2px, 0) rotateX(0deg);
        box-shadow: 0 1px 0 #9b1d13, 0 4px 10px -6px rgba(217, 45, 32, 0.5);
        transition-duration: 90ms;
      }

      /* ---- One colour scheme for every button (ch-btn) ---------------- */
      /* Red with white text at rest, white with red text on hover. It sits
         after the ch-btn-3d rules and outside Tailwind's layers, so it wins
         over both the 3D hover colour and any hover: utility on the button. */
      .ch-btn {
        background-color: #D92D20;
        color: #ffffff;
        border: 2px solid #D92D20;
        transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 380ms cubic-bezier(0.22, 1, 0.36, 1),
          background-color 250ms ease, color 250ms ease, border-color 250ms ease;
      }
      .ch-btn:hover, .ch-btn:focus-visible {
        background-color: #ffffff;
        color: #D92D20;
        border-color: #D92D20;
      }
      /* On a red section, or inside a card that turns red on hover, a white
         outline keeps the red button from melting into the background. */
      .ch-btn.ch-btn-on-red, .group:hover .ch-btn { border-color: #ffffff; }
      .ch-btn:disabled, .ch-btn:disabled:hover { background-color: #D92D20; color: #ffffff; }

      /* ---- Stepped forms (ch-form-step) ------------------------------- */
      /* Each step swings in from the right as it is shown -- the animation
         restarts on its own whenever a hidden step becomes displayed. */
      .ch-form-step { min-width: 0; margin: 0; padding: 0; border: 0; }
      .ch-form-step:not([hidden]) { animation: ch-form-step-in 520ms cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes ch-form-step-in {
        from { opacity: 0; transform: perspective(900px) translate3d(28px, 0, -40px) rotateY(-8deg); }
        to   { opacity: 1; transform: perspective(900px) translate3d(0, 0, 0) rotateY(0deg); }
      }
      @media (prefers-reduced-motion: reduce) { .ch-form-step:not([hidden]) { animation: none; } }

      /* ---- 3D nav links (ch-nav-3d) ----------------------------------- */
      /* Each label is a block with two faces. At rest the grey front faces
         you; on hover the block rolls forward a quarter turn and the red
         face underneath comes up, with a glow under it. */
      .ch-nav-3d { display: inline-block; padding: 6px 2px; perspective: 320px; }
      .ch-nav-3d-cube {
        position: relative;
        display: block;
        transform-style: preserve-3d;
        transform-origin: 50% 50% -13px; /* half the 26px face height, so the roll turns about the block centre */
        transition: transform 480ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .ch-nav-3d-front, .ch-nav-3d-back { display: block; padding: 3px 10px; line-height: 20px; border-radius: 999px; backface-visibility: hidden; }
      .ch-nav-3d-front { color: #5c5c63; }
      .ch-nav-3d-back {
        position: absolute;
        inset: 0;
        color: #fafafa;
        background: #d92d20;
        box-shadow: 0 8px 16px -8px rgba(217, 45, 32, 0.8);
        transform-origin: 50% 0%;
        transform: translate3d(0, 100%, 0) rotateX(-90deg);
      }
      .ch-nav-3d:hover .ch-nav-3d-cube, .ch-nav-3d:focus-visible .ch-nav-3d-cube { transform: rotateX(90deg); }

      /* Mobile menu links: slide in on a slant with a red bar growing at the
         left edge, so a tap has a visible, physical answer. */
      .ch-menu-link {
        position: relative;
        transform: perspective(500px) translate3d(0, 0, 0) rotateY(0deg);
        transform-origin: 0% 50%;
        transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1), color 250ms ease, background-color 250ms ease;
      }
      .ch-menu-link::before {
        content: "";
        position: absolute;
        left: 0;
        top: 50%;
        width: 3px;
        height: 0;
        border-radius: 3px;
        background: #d92d20;
        transform: translateY(-50%);
        transition: height 300ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .ch-menu-link:hover, .ch-menu-link:focus-visible, .ch-menu-link:active {
        color: #d92d20;
        background-color: rgba(217, 45, 32, 0.06);
        transform: perspective(500px) translate3d(10px, 0, 12px) rotateY(-10deg);
      }
      .ch-menu-link:hover::before, .ch-menu-link:focus-visible::before, .ch-menu-link:active::before { height: 60%; }

      /* ---- 3D menu toggle (ch-menu-3d) -------------------------------- */
      /* A white tile standing on a dark edge. Hover lifts and tips it like
         the red buttons; a tap presses it flat. Opening turns it red and
         spins it a full turn on its vertical axis while the bars fold into
         a cross; closing spins it back the other way. */
      .ch-menu-3d {
        position: relative;
        background-color: #ffffff;
        border: 1px solid rgba(23, 23, 26, 0.14);
        transform: perspective(400px) translate3d(0, 0, 0) rotateX(0deg);
        box-shadow: 0 3px 0 rgba(23, 23, 26, 0.2), 0 10px 18px -10px rgba(23, 23, 26, 0.4);
        transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 380ms cubic-bezier(0.22, 1, 0.36, 1),
          background-color 300ms ease, border-color 300ms ease, color 300ms ease;
      }
      .ch-menu-3d:hover {
        color: #d92d20;
        border-color: rgba(217, 45, 32, 0.6);
        transform: perspective(400px) translate3d(0, -3px, 10px) rotateX(18deg);
        box-shadow: 0 6px 0 rgba(217, 45, 32, 0.35), 0 18px 26px -12px rgba(217, 45, 32, 0.5);
      }
      .ch-menu-3d:active {
        transform: perspective(400px) translate3d(0, 2px, 0) rotateX(0deg);
        box-shadow: 0 1px 0 rgba(23, 23, 26, 0.2), 0 4px 8px -6px rgba(23, 23, 26, 0.4);
        transition-duration: 90ms;
      }
      .ch-menu-3d[aria-expanded="true"] {
        color: #fafafa;
        background-color: #d92d20;
        border-color: #d92d20;
        box-shadow: 0 3px 0 #9b1d13, 0 12px 22px -10px rgba(217, 45, 32, 0.65);
      }
      .ch-menu-3d[aria-expanded="true"]:hover { color: #fafafa; box-shadow: 0 6px 0 #9b1d13, 0 18px 26px -12px rgba(217, 45, 32, 0.7); }
      .ch-menu-touched[aria-expanded="true"] { animation: ch-menu-spin-open 650ms cubic-bezier(0.22, 1, 0.36, 1); }
      .ch-menu-touched[aria-expanded="false"] { animation: ch-menu-spin-close 650ms cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes ch-menu-spin-open {
        from { transform: perspective(400px) rotateY(0deg) translateZ(0); }
        50%  { transform: perspective(400px) rotateY(180deg) translateZ(14px) scale(1.08); }
        to   { transform: perspective(400px) rotateY(360deg) translateZ(0); }
      }
      @keyframes ch-menu-spin-close {
        from { transform: perspective(400px) rotateY(0deg) translateZ(0); }
        50%  { transform: perspective(400px) rotateY(-180deg) translateZ(14px) scale(1.08); }
        to   { transform: perspective(400px) rotateY(-360deg) translateZ(0); }
      }

      /* The bars: uneven at rest, level on hover, folded into a cross when
         open -- the middle one turns edge-on and vanishes into the tile. */
      .ch-burger { position: relative; display: block; width: 20px; height: 14px; transform-style: preserve-3d; }
      .ch-burger > span {
        position: absolute;
        right: 0;
        height: 2px;
        width: 100%;
        border-radius: 2px;
        background: currentColor;
        transition: transform 450ms cubic-bezier(0.22, 1, 0.36, 1), top 300ms cubic-bezier(0.22, 1, 0.36, 1),
          width 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease;
      }
      .ch-burger > span:nth-child(1) { top: 0; }
      .ch-burger > span:nth-child(2) { top: 6px; width: 70%; }
      .ch-burger > span:nth-child(3) { top: 12px; width: 85%; }
      .ch-menu-3d:hover .ch-burger > span { width: 100%; }
      .ch-menu-3d:hover .ch-burger > span:nth-child(2) { transition-delay: 60ms; }
      .ch-menu-3d:hover .ch-burger > span:nth-child(3) { transition-delay: 120ms; }
      .ch-menu-3d[aria-expanded="true"] .ch-burger > span:nth-child(1) { top: 6px; width: 100%; transform: rotate(45deg); }
      .ch-menu-3d[aria-expanded="true"] .ch-burger > span:nth-child(2) { opacity: 0; transform: rotateY(90deg) scaleX(0); }
      .ch-menu-3d[aria-expanded="true"] .ch-burger > span:nth-child(3) { top: 6px; width: 100%; transform: rotate(-45deg); }

      /* The panel folds down from the header like a flap, then its links
         drop in one after another. Animations restart each time the panel
         goes from hidden to shown, so this plays on every open. */
      .ch-menu-panel { transform-origin: 50% 0%; animation: ch-menu-drop 520ms cubic-bezier(0.22, 1, 0.36, 1); }
      .ch-menu-panel li { animation: ch-menu-item 520ms cubic-bezier(0.22, 1, 0.36, 1) calc(80ms + var(--ch-i, 0) * 45ms) both; }
      @keyframes ch-menu-drop {
        from { opacity: 0; transform: perspective(900px) rotateX(-32deg) translateY(-10px); }
        to   { opacity: 1; transform: perspective(900px) rotateX(0deg) translateY(0); }
      }
      @keyframes ch-menu-item {
        from { opacity: 0; transform: perspective(600px) translate3d(-18px, 0, -40px) rotateY(18deg); }
        to   { opacity: 1; transform: perspective(600px) translate3d(0, 0, 0) rotateY(0deg); }
      }

      /* ---- Cinematic scene (motion.jsx useCinematicScene) ------------ */
      /* Parked out of frame until the observer calls it in. The hidden state
         only exists while JS has marked the element, so nothing is ever lost
         if the script never runs. */
      .ch-auto { opacity: 0; }
      .ch-auto.ch-auto-in {
        opacity: 1;
        animation: ch-auto-text 1000ms cubic-bezier(0.16, 1, 0.3, 1) var(--ch-d, 0ms) both;
      }
      .ch-auto-card.ch-auto-in { animation-name: ch-auto-card; animation-duration: 1100ms; }
      .ch-auto-hero.ch-auto-text.ch-auto-in { animation-name: ch-auto-hero; animation-duration: 1300ms; }
      @keyframes ch-auto-text {
        from { opacity: 0; filter: blur(8px); transform: perspective(1000px) translate3d(0, 42px, -60px) rotateX(-22deg); }
        to   { opacity: 1; filter: blur(0); transform: perspective(1000px) translate3d(0, 0, 0) rotateX(0deg); }
      }
      /* Cards swing in like doors from alternate sides, out of depth. */
      @keyframes ch-auto-card {
        from { opacity: 0; filter: blur(6px); transform: perspective(1100px) translate3d(0, 70px, -160px) rotateX(-16deg) rotateY(var(--ch-swing, -12deg)) scale(0.92); }
        60%  { opacity: 1; filter: blur(0); }
        to   { opacity: 1; filter: blur(0); transform: perspective(1100px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1); }
      }
      /* The opening shot: the title comes up out of the floor of the frame. */
      @keyframes ch-auto-hero {
        from { opacity: 0; filter: blur(12px); transform: perspective(900px) translate3d(0, 60px, -140px) rotateX(-38deg); }
        to   { opacity: 1; filter: blur(0); transform: perspective(900px) translate3d(0, 0, 0) rotateX(0deg); }
      }
      /* Cards that have landed tip toward the pointer, with a light on them. */
      .ch-auto-tilt {
        transform: perspective(1000px) rotateX(var(--ch-rx, 0deg)) rotateY(var(--ch-ry, 0deg)) translateZ(var(--ch-z, 0px));
        transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms ease,
          border-color 300ms ease, background-color 300ms ease, color 300ms ease;
      }
      .ch-auto-tilt:hover { --ch-z: 18px; box-shadow: 0 34px 60px -30px rgba(23, 23, 26, 0.38); }
      .ch-auto-tilt::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        opacity: 0;
        transition: opacity 400ms ease;
        background: radial-gradient(320px circle at var(--ch-mx, 50%) var(--ch-my, 50%), rgba(217, 45, 32, 0.12), transparent 62%);
      }
      .ch-auto-tilt:hover::after { opacity: 1; }
      /* Every page's hero fills the screen under the 5rem header, content
         centred. Pure CSS on the first section of <main>, so it holds even
         under reduced motion. vh first for older browsers, then svh so a
         phone's collapsing address bar does not make it jump. */
      #main > section:first-child {
        min-height: calc(100vh - 5rem);
        min-height: calc(100svh - 5rem);
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      /* The landing headline scales with the screen's height too, so the whole
         hero -- headline, copy, buttons, stats -- fits one screen on a laptop. */
      @media (min-width: 1024px) {
        .ch-hero-title { font-size: clamp(2.5rem, min(4.2vw, 6.6vh), 3.75rem); }
      }

      /* As the page scrolls, the hero sinks back into depth, drifts down behind
         the content coming up over it, softens and fades -- gone by the time
         it has scrolled out. --ch-hero-p runs 0 to 1 over the hero's height
         (motion.jsx useCinematicScene). */
      .ch-hero-scene > * {
        transform: perspective(1200px)
          translate3d(0, calc(var(--ch-hero-p, 0) * 18vh), calc(var(--ch-hero-p, 0) * -260px))
          rotateX(calc(var(--ch-hero-p, 0) * 10deg))
          scale(calc(1 - var(--ch-hero-p, 0) * 0.06));
        opacity: calc(1 - var(--ch-hero-p, 0) * 1.1);
        filter: blur(calc(var(--ch-hero-p, 0) * 5px));
        transform-origin: 50% 0%;
        will-change: transform, opacity;
      }
      @media (hover: none) {
        .ch-auto-tilt, .ch-auto-tilt:hover { transform: none; }
      }

      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        .ch-auto { opacity: 1; animation: none !important; }
        .ch-auto-tilt, .ch-hero-scene > * { transform: none !important; opacity: 1 !important; filter: none !important; }
        .ch-btn-3d, .ch-btn-3d:hover, .ch-btn-3d svg { transform: none !important; }
        .ch-btn-3d::before { display: none; }
        .ch-menu-3d, .ch-menu-3d:hover, .ch-menu-panel, .ch-menu-panel li { transform: none !important; animation: none !important; }
        .ch-nav-3d-cube, .ch-menu-link { transform: none !important; }
        .ch-nav-3d:hover .ch-nav-3d-front { color: #d92d20; }
        /* Animations only ever add motion on top of a correct static layout,
           so switching them off is enough — no transform reset needed. */
        .ch-anim { animation: none !important; transition: none !important; }
      }
    `}</style>
  );
}

/* The artwork carries its own wordmark, so don't repeat the name beside it. */
export function BrandLockup({ className = "", alt = "Nexora Technologies" }) {
  return (
    <img src={brandLogo} alt={alt} width={800} height={450} className={`block h-auto ${className}`} />
  );
}

export function Eyebrow({ children, tone = "light" }) {
  return (
    <p
      className={`font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.2em] ${
        tone === "red"
          ? "text-white/85"
          : tone === "dark"
            ? "text-[#FF6B5A]"
            : "text-[#D92D20]"
      }`}
    >
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */

/* One link component for the whole site. A route ("/careers") goes through the
   router with no reload; a section ("#faq") stays a plain anchor, but from
   another route it has to become "/#faq" -- otherwise the browser hunts for
   that id on the page it is already on and nothing happens. */
function NavAnchor({ href, className, onClick, children, ...rest }) {
  const { pathname } = useLocation();

  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  /* Off the home page, route to "/#section" rather than reloading the site;
     ScrollToHash in main.jsx brings the section into view once it renders. */
  if (pathname !== "/") {
    return (
      <Link to={`/${href}`} className={className} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  /* The toggle's spin is keyed to open/closed, so without this it would also
     play once on page load. It only starts after the first real tap. */
  const [touched, setTouched] = useState(false);

  const headerRef = useRef(null);

  /* An open menu closes on Escape, on a tap anywhere outside the header, and
     as soon as the page is scrolled -- the panel is absolutely positioned, so
     left open it would ride down over whatever the visitor scrolled to.
     A small threshold rather than any scroll at all: the momentum left over
     from the tap that opened it would otherwise shut it straight away. */
  useEffect(() => {
    if (!open) return undefined;
    const startY = window.scrollY;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 24) setOpen(false);
    };
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-[#17171A]/10 bg-[#FAFAFA]/90 backdrop-blur">
      <div className="relative mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* The logo artwork alone. The anchor already names the destination,
            so the image is decorative here -- an alt of "Nexora Technologies" would make
            a screen reader read the name twice over one link. */}
        <NavAnchor href="#top" className={`rounded-lg ${FOCUS}`} aria-label="Nexora Technologies home">
          <BrandLockup alt="" className="w-24 sm:w-28" />
        </NavAnchor>

        <nav aria-label="Primary" className="hidden lg:block">
          {/* Eight entries do not fit at gap-8 alongside the logo and the
              CTA, so the gap opens up only once there is room for it. */}
          <ul className="flex items-center gap-5 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <NavAnchor
                  href={link.href}
                  className={`ch-nav-3d whitespace-nowrap rounded font-['IBM_Plex_Sans'] text-sm font-medium text-[#5C5C63] ${FOCUS}`}
                >
                  {/* Two faces of one block: hover rolls it forward so the
                      red face comes up from underneath. The second face is
                      hidden from screen readers so the label is read once. */}
                  <span className="ch-nav-3d-cube">
                    <span className="ch-nav-3d-front">{link.label}</span>
                    <span className="ch-nav-3d-back" aria-hidden="true">
                      {link.label}
                    </span>
                  </span>
                </NavAnchor>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <NavAnchor
            href="#contact"
            className={`ch-btn ch-btn-3d hidden rounded-full bg-[#D92D20] px-5 py-2.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] sm:inline-flex ${FOCUS}`}
          >
            Start a project
          </NavAnchor>

          <button
            type="button"
            onClick={() => {
              setTouched(true);
              setOpen((value) => !value);
            }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`ch-menu-3d inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#17171A] lg:hidden ${
              touched ? "ch-menu-touched" : ""
            } ${FOCUS}`}
          >
            {/* Three drawn bars rather than an icon swap, so the burger can
                fold into the cross instead of cutting between two pictures. */}
            <span className="ch-burger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        {/* Absolutely positioned so opening the menu never reflows the page. */}
        <div
          id="mobile-menu"
          hidden={!open}
          className="ch-menu-panel absolute left-0 right-0 top-full border-b border-[#17171A]/10 bg-[#FAFAFA] shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link, index) => (
                <li key={link.href} style={{ "--ch-i": index }}>
                  <NavAnchor
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`ch-menu-link block rounded-lg px-2 py-3 font-['IBM_Plex_Sans'] text-base font-medium text-[#17171A] ${FOCUS}`}
                  >
                    {link.label}
                  </NavAnchor>
                </li>
              ))}
            </ul>
            <NavAnchor
              href="#contact"
              onClick={() => setOpen(false)}
              className={`ch-btn ch-btn-3d mt-3 flex items-center justify-center gap-2 rounded-full bg-[#D92D20] px-5 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] ${FOCUS}`}
            >
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </NavAnchor>
          </nav>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

/* The brand scene in every page hero lives in BrandScene.jsx, a different
   one per page; re-exported here so the pages keep importing it from one
   place. */
export { BrandVisual };

function Hero() {
  return (
    <section id="top" className="bg-[#FAFAFA]">
      {/* Less room above than below: the header already puts 5rem of air over
          the eyebrow, so a full py-28 on top pushed the headline off the fold. */}
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-2 lg:gap-16 lg:py-4">
        <div>
          <Eyebrow>Digital Solutions · Chennai, India</Eyebrow>

          <h1 className="ch-hero-title mt-5 font-['Space_Grotesk'] text-4xl font-bold leading-[1.05] tracking-tight text-[#17171A] sm:text-5xl lg:text-6xl">
            We build the website your business
            <span className="text-[#D92D20]"> should have had years ago</span>
          </h1>

          <p className="mt-6 max-w-xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
            Nexora Technologies designs and builds websites, mobile apps and web applications for
            businesses that are tired of looking smaller online than they are in person.
            Clear scope, fixed pricing, shipped in weeks.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className={`ch-btn ch-btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-[#D92D20] px-7 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] ${FOCUS}`}
            >
              Get a free consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {/* A route now, not the "#services" teaser further down this page --
                the full detail lives on /services. */}
            <Link
              to="/services"
              className={`ch-btn inline-flex items-center justify-center gap-2 rounded-full border border-[#17171A]/20 px-7 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
            >
              See what we do
            </Link>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#17171A]/10 pt-6 sm:gap-8">
            {HERO_STATS.map((stat, i) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <CountUp
                    index={i}
                    value={stat.value}
                    className="block font-['Space_Grotesk'] text-2xl font-bold text-[#17171A] sm:text-3xl"
                  />
                  <span className="mt-1 block font-['IBM_Plex_Sans'] text-xs leading-snug text-[#5C5C63] sm:text-sm">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Static campaign artwork, with no entrance or tilt animation. */}
        <div className="ch-hero-art-stage">
          <img
            src={heroPageArt}
            alt="Nexora Technologies web development team and digital services"
            width="1152"
            height="768"
            fetchpriority="high"
            className="ch-hero-art mx-auto h-auto w-full max-w-xl"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Industry ticker                                                    */
/* ------------------------------------------------------------------ */

function IndustryTicker() {
  const track = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <section
      id="work"
      aria-label="Industries we work with"
      className="border-y border-[#17171A]/10 bg-[#FAFAFA] py-6"
    >
      <div className="overflow-hidden">
        <div
          className="ch-anim flex w-max items-center gap-10 pr-10"
          style={{ animation: "ch-marquee 28s linear infinite" }}
        >
          {track.map((industry, index) => (
            <span
              key={`${industry}-${index}`}
              className="flex shrink-0 items-center gap-10 font-['Space_Grotesk'] text-lg font-semibold text-[#17171A] sm:text-xl"
              aria-hidden={index >= INDUSTRIES.length ? "true" : undefined}
            >
              {industry}
              <span className="h-1.5 w-1.5 rounded-full bg-[#D92D20]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* The eight kinds of build now live on /work -- this strip is the
          teaser, so it needs a way through to the detail. */}
      <div className="mx-auto mt-6 max-w-6xl px-5 sm:px-8">
        <Link
          to="/work"
          className={`inline-flex items-center gap-2 rounded-full font-['IBM_Plex_Sans'] text-sm font-semibold text-[#5C5C63] transition-colors hover:text-[#D92D20] ${FOCUS}`}
        >
          See the eight kinds of project we build
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Problems                                                           */
/* ------------------------------------------------------------------ */

function Problems() {
  return (
    <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl rounded-3xl bg-[#D92D20] px-6 py-14 sm:px-10 sm:py-16 lg:px-14">
        {/* Heading left, the three-problems illustration right on desktop;
            the picture drops under the heading once the grid stacks. */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow tone="red">The problem</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Three reasons good businesses lose online
            </h2>
          </div>
          <div className="lg:col-span-7">
            <img
              src={problemsArt}
              alt="Three problems: a business not found on Google, a site built from a template without a plan, and tools like Excel, WhatsApp and Gmail that do not connect"
              width="1720"
              height="914"
              loading="lazy"
              className="h-auto w-full rounded-2xl shadow-[0_24px_60px_-24px_rgba(23,23,26,0.45)]"
            />
          </div>
        </div>

        <TiltStage className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {PROBLEMS.map((problem, index) => (
            <Reveal key={problem.title} index={index} className="h-full">
              {/* A white glare: the panel is the accent itself, so a red one
                  would not show. */}
              <TiltCard
                className="h-full border-t border-white/30 pt-6"
                glare="rgba(255,255,255,0.14)"
              >
                <span className="font-['Space_Grotesk'] text-sm font-bold tracking-widest text-white/75">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-semibold text-white">
                  {problem.title}
                </h3>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-white/90">
                  {problem.body}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </TiltStage>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

function Services() {
  return (
    <section id="services" className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
          Four services, built end to end
        </h2>

        {/* Four summary cards, not the four long rows that used to sit here:
            the full detail -- what is included, timelines, pricing -- now has
            a page of its own, so this section only has to make the choice. */}
        <TiltStage className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} index={index} className="h-full">
                {/* Solid red on hover with every line of text flipped to
                    white; no glare, so the red stays one flat colour. */}
                <TiltCard
                  className="ch-neon-card h-full overflow-hidden rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6"
                  glare="transparent"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D92D20]/15 text-[#D92D20] transition-colors duration-300 group-hover/tilt:bg-white/20 group-hover/tilt:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 font-['Space_Grotesk'] text-lg font-semibold leading-tight text-[#17171A] transition-colors duration-300 group-hover/tilt:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover/tilt:text-white/90">
                    {service.body}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.tags.slice(0, 3).map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[#D92D20]/25 bg-[#D92D20]/5 px-3 py-1.5 font-['IBM_Plex_Sans'] text-xs font-medium text-[#5C5C63] transition-colors duration-300 group-hover/tilt:border-white/40 group-hover/tilt:bg-white/15 group-hover/tilt:text-white"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            );
          })}
        </TiltStage>

        <Link
          to="/services"
          className={`ch-btn ch-btn-3d ch-btn-neon mt-10 inline-flex items-center gap-2 rounded-full bg-[#D92D20] px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-white hover:text-white ${FOCUS}`}
        >
          See what is included and how it is priced
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Why us                                                             */
/* ------------------------------------------------------------------ */

function Why() {
  return (
    <section id="why" className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Eyebrow tone="red">Why Nexora Technologies</Eyebrow>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            A studio small enough to care, senior enough to ship
          </h2>
          <p className="mt-5 max-w-lg font-['IBM_Plex_Sans'] text-base leading-relaxed text-white/90">
            You work directly with the people building your product — no account
            manager relaying messages, no junior team learning on your budget. We
            quote honestly, we say no to work we would do badly, and we stay
            reachable long after the invoice is settled.
          </p>
          <a
            href="#contact"
            className={`ch-btn ch-btn-on-red ch-btn-3d ch-btn-light mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
          >
            Talk to us
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        {/* Revealed as one block rather than cell by cell: the gap-px hairline
            grid only holds together while every cell is in place. */}
        <Reveal
          as="dl"
          index={1}
          className="grid gap-px overflow-hidden rounded-3xl border border-white/25 bg-white/25 sm:grid-cols-2 lg:col-span-7"
        >
          {WHY_STATS.map((stat, i) => (
            <div key={stat.label} className="bg-[#D92D20] p-7 sm:p-8">
              <dt className="font-['IBM_Plex_Sans'] text-sm font-semibold text-white">
                {/* The unit rides along as a child so it sits inside the same
                    line box the number counts up in. */}
                <CountUp
                  index={i}
                  value={stat.value}
                  className="mb-3 block font-['Space_Grotesk'] text-4xl font-bold text-white"
                >
                  <span className="ml-1 text-lg font-semibold text-white/80">{stat.unit}</span>
                </CountUp>
                {stat.label}
              </dt>
              <dd className="mt-2 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-white/85">
                {stat.body}
              </dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Insights                                                           */
/* ------------------------------------------------------------------ */

function InsightChart() {
  const reduced = useReducedMotion();

  return (
    <div className="rounded-3xl border border-white/25 bg-white/10 p-6 sm:p-8">
      <p className="font-['IBM_Plex_Sans'] text-sm font-medium text-white/90">
        How a Nexora Technologies project compounds
      </p>

      <div className="mt-8 flex h-56 items-end gap-1.5 sm:gap-4" aria-hidden="true">
        {CHART_BARS.map((bar, index) => (
          <div key={bar.label} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-3">
            <div
              className="ch-anim w-full origin-bottom rounded-t-lg bg-linear-to-t from-white/35 to-white"
              style={{
                height: `${bar.height}%`,
                animation: reduced ? undefined : `ch-rise 900ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 140}ms both`,
              }}
            />
            <span className="font-['IBM_Plex_Sans'] text-[9px] font-medium uppercase tracking-normal text-white/80 sm:text-xs sm:tracking-wider">
              {bar.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-6 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-white/90">
        Traffic, enquiries and repeat customers build through each phase — launch is
        the middle of the work, not the end of it.
      </p>
    </div>
  );
}

function Insights() {
  return (
    <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl rounded-3xl bg-[#D92D20] px-4 py-14 sm:px-10 sm:py-16 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Eyebrow tone="red">How we work</Eyebrow>
            <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              What you actually get for the money
            </h2>

            <ul className="mt-8 flex flex-col gap-4">
              {INSIGHT_POINTS.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white">
                    <Check className="h-3 w-3 text-[#D92D20]" aria-hidden="true" />
                  </span>
                  <span className="font-['IBM_Plex_Sans'] text-sm leading-relaxed text-white/90 sm:text-base">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <InsightChart />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
            Questions we get before every project
          </h2>
          <p className="mt-5 font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63]">
            Still unsure about something? Write to us and we will answer honestly,
            even when the answer is that we are not the right fit.
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-[#17171A]/10">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <li key={faq.q} className="border-b border-[#17171A]/10">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className={`flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#D92D20] ${FOCUS}`}
                    >
                      <span className="font-['Space_Grotesk'] text-base font-semibold text-[#17171A] sm:text-lg">
                        {faq.q}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#17171A]/15 text-[#D92D20]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                    <p className="max-w-2xl pb-6 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] sm:text-base">
                      {faq.a}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */

const EMPTY_FORM = { name: "", phone: "", email: "", service: "", message: "" };

/* Web3Forms relays the enquiry to the inbox with no backend of our own. Its
   access key is a public, send-only identifier -- it can post a message to the
   one address it is registered to and nothing else, so it is safe in client
   code. Yours goes in frontend/.env as VITE_WEB3FORMS_KEY. */
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";
export const ENQUIRY_INBOX = "nexoratechnologie.contact@gmail.com";

/* The office address and map links all read from here. */
export const OFFICE = {
  label: "No 26, Velachery Main Road, Pallikaranai, Chennai 600100",
};
export const OFFICE_MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(OFFICE.label)}&output=embed`;
export const OFFICE_MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE.label)}`;

function enquiryText(form) {
  return [
    "New enquiry from the Nexora Technologies website",
    "",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email}`,
    `Service: ${form.service}`,
    "",
    "Message:",
    form.message,
  ].join("\n");
}

function ServiceDropdown({ value, error, onChange, triggerRef }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const selectedIndex = SERVICE_OPTIONS.indexOf(value);
  const activeOption = SERVICE_OPTIONS[activeIndex];
  const listboxId = "contact-service-options";

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isOpen]);

  const open = () => {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  };

  const choose = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      if (!isOpen) {
        setActiveIndex(
          selectedIndex >= 0
            ? selectedIndex
            : direction > 0
              ? 0
              : SERVICE_OPTIONS.length - 1,
        );
        setIsOpen(true);
        return;
      }
      setActiveIndex((index) =>
        (index + direction + SERVICE_OPTIONS.length) % SERVICE_OPTIONS.length,
      );
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      if (!isOpen) return;
      event.preventDefault();
      setActiveIndex(event.key === "Home" ? 0 : SERVICE_OPTIONS.length - 1);
      return;
    }

  };

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name="service" value={value} />
      <button
        ref={triggerRef}
        id="contact-service"
        type="button"
        role="combobox"
        aria-labelledby="contact-service-label"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={isOpen ? `${listboxId}-${activeIndex}` : undefined}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? "contact-service-error" : undefined}
        onClick={(event) => {
          if (event.detail === 0 && isOpen) choose(activeOption);
          else if (isOpen) setIsOpen(false);
          else open();
        }}
        onKeyDown={handleKeyDown}
        className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left font-['IBM_Plex_Sans'] text-sm text-[#17171A] transition-[border-color,box-shadow] duration-200 ${WHITE_FOCUS} ${
          error
            ? "border-[#7F1D1D] ring-2 ring-[#7F1D1D]/30"
            : "border-white/60 hover:border-white"
        }`}
      >
        <span className={value ? "" : "text-[#5C5C63]/70"}>
          {value || "Select a service"}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#5C5C63] transition-transform duration-200 motion-reduce:transition-none ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <ul
        id={listboxId}
        role="listbox"
        aria-labelledby="contact-service-label"
        aria-hidden={!isOpen}
        className={`absolute inset-x-0 top-[calc(100%+0.5rem)] z-[70] max-h-64 overflow-y-auto rounded-2xl border border-[#17171A]/10 bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(23,23,26,0.5)] transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
          isOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-1 scale-[0.98] opacity-0"
        }`}
      >
        {SERVICE_OPTIONS.map((option, index) => {
          const isSelected = option === value;
          const isActive = isOpen && index === activeIndex;

          return (
            <li
              key={option}
              id={`${listboxId}-${index}`}
              role="option"
              aria-selected={isSelected}
              onMouseMove={() => setActiveIndex(index)}
              onClick={() => choose(option)}
              className={`cursor-pointer rounded-xl px-3.5 py-3 font-['IBM_Plex_Sans'] text-sm transition-colors duration-150 ${
                isActive
                  ? "bg-[#D92D20] text-white"
                  : isSelected
                    ? "bg-[#D92D20]/10 font-semibold text-[#D92D20]"
                    : "text-[#17171A] hover:bg-[#D92D20]/10"
              }`}
            >
              {option}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const serviceDropdownRef = useRef(null);
  /* "idle" | "sending" | "sent" | "error" */
  const [status, setStatus] = useState("idle");

  const update = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
    event.target.setCustomValidity("");
    setFieldErrors((previous) => ({ ...previous, [field]: "" }));
    if (status !== "sending") setStatus("idle");
  };

  const updatePhone = (event) => {
    handlePhoneChange(event, (phone) =>
      setForm((previous) => ({ ...previous, phone })),
    );
    setFieldErrors((previous) => ({ ...previous, phone: "" }));
    if (status !== "sending") setStatus("idle");
  };

  const updateService = (service) => {
    setForm((previous) => ({ ...previous, service }));
    setFieldErrors((previous) => ({ ...previous, service: "" }));
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const formElement = event.currentTarget;
    const nameInput = formElement.elements.namedItem("name");
    const messageInput = formElement.elements.namedItem("message");
    nameInput.setCustomValidity(
      form.name.trim().length < 2 ? "Enter your name using at least 2 characters." : "",
    );
    messageInput.setCustomValidity(
      form.message.trim().length < 10
        ? "Please describe your project in at least 10 characters."
        : "",
    );

    /* Native required, email and custom rules share one validation flow. */
    const isValid = formElement.reportValidity();
    const fields = ["name", "phone", "email", "message"];
    const errors = Object.fromEntries(
      fields
        .map((field) => [
          field,
          formElement.elements.namedItem(field).validationMessage,
        ])
        .filter(([, message]) => message),
    );
    if (!form.service) errors.service = "Please select a service.";
    setFieldErrors(errors);
    if (!isValid || !form.service) {
      if (isValid) serviceDropdownRef.current?.focus();
      return;
    }

    const enquiry = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    /* Opened synchronously, while the click's user gesture is still live -- a
       window.open() after an await counts as an unprompted popup and is blocked. */
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryText(enquiry))}`,
      "_blank",
      "noopener,noreferrer",
    );

    setStatus("sending");

    if (!WEB3FORMS_KEY) {
      console.error(
        "VITE_WEB3FORMS_KEY is not set, so the enquiry email was not sent. Add your key from web3forms.com to frontend/.env and restart the dev server.",
      );
      setStatus("error");
      return;
    }

    try {
      await sendNotification({
        web3formsKey: WEB3FORMS_KEY,
        subject: `New project enquiry · ${enquiry.service || "General"} · ${enquiry.name}`,
        replyTo: enquiry.email,
        fields: [
          { label: "Full name", value: enquiry.name },
          { label: "Phone / WhatsApp", value: formatPhone(enquiry.phone) },
          { label: "Email", value: enquiry.email },
          { label: "Service needed", value: enquiry.service },
          { label: "About the project", value: enquiry.message },
        ],
      });
      setStatus("sent");
      setForm(EMPTY_FORM);
      setFieldErrors({});
    } catch (error) {
      console.error("Enquiry email failed:", error);
      setStatus("error");
    }
  };

  const fieldClass = `w-full min-w-0 rounded-xl border bg-white px-4 py-3 font-['IBM_Plex_Sans'] text-sm text-[#17171A] placeholder:text-[#5C5C63]/70 ${WHITE_FOCUS}`;
  const labelClass = "mb-2 block font-['IBM_Plex_Sans'] text-sm font-semibold text-white";
  const fieldErrorClass = "mt-1.5 font-['IBM_Plex_Sans'] text-xs font-medium text-white";

  return (
    /* A white band with the form as a red card. The fields inside the card
       stay white with dark text, so they read as inputs rather than as more
       red, and the focus ring there is white since the red one would vanish.
       Careers#apply and Internships#apply-internship still use the blush band. */
    <section id="contact" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
            Tell us what you are building
          </h2>
          <p className="mt-5 max-w-lg font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#17171A]/80">
            Send a few lines about your business and what you need. We reply within
            one working day with honest next steps — no sales sequence, no pressure.
          </p>

          <ul className="mt-8 flex flex-col gap-4">
            <li>
              <a
                href={`mailto:${ENQUIRY_INBOX}`}
                className={`inline-flex items-center gap-3 rounded-lg font-['IBM_Plex_Sans'] text-sm font-medium text-[#17171A] transition-opacity hover:text-[#D92D20] ${FOCUS}`}
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                {ENQUIRY_INBOX}
              </a>
            </li>
            <li>
              <a
                href="tel:+919962089705"
                className={`inline-flex items-center gap-3 rounded-lg font-['IBM_Plex_Sans'] text-sm font-medium text-[#17171A] transition-opacity hover:text-[#D92D20] ${FOCUS}`}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                +91 99620 89705
              </a>
            </li>
            <li>
              <a
                href={OFFICE_MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-3 rounded-lg font-['IBM_Plex_Sans'] text-sm font-medium text-[#17171A] transition-opacity hover:text-[#D92D20] ${FOCUS}`}
              >
                <MapPin className="h-5 w-5" aria-hidden="true" />
                {OFFICE.label}
              </a>
            </li>
          </ul>

          {/* Google's keyless embed: an <iframe> the browser loads lazily, so
              the map costs nothing until someone scrolls this far. */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#17171A]/20 shadow-[0_18px_40px_-24px_rgba(23, 23, 26,0.7)]">
            <iframe
              title="Nexora Technologies office location on Google Maps"
              src={OFFICE_MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-64 w-full border-0 sm:h-72"
            />
          </div>
          <a
            href={OFFICE_MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={`ch-btn mt-4 inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-5 py-2.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:bg-[#D92D20] hover:text-white ${FOCUS}`}
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Get directions
          </a>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl bg-[#D92D20] p-6 shadow-[0_24px_50px_-28px_rgba(217,45,32,0.8)] sm:p-8"
          >
            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label className={labelClass} htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  aria-invalid={fieldErrors.name ? "true" : undefined}
                  aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                  className={`${fieldClass} ${fieldErrors.name ? "border-[#7F1D1D] ring-2 ring-[#7F1D1D]/30" : "border-white/60"}`}
                />
                {fieldErrors.name && <p id="contact-name-error" className={fieldErrorClass}>{fieldErrors.name}</p>}
              </div>

              <div className="min-w-0">
                <label className={labelClass} htmlFor="contact-phone">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  autoComplete="tel"
                  maxLength={PHONE_LENGTH}
                  minLength={PHONE_LENGTH}
                  value={form.phone}
                  onChange={updatePhone}
                  placeholder="9876543210"
                  aria-invalid={fieldErrors.phone ? "true" : undefined}
                  aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
                  className={`${fieldClass} ${fieldErrors.phone ? "border-[#7F1D1D] ring-2 ring-[#7F1D1D]/30" : "border-white/60"}`}
                />
                {fieldErrors.phone && <p id="contact-phone-error" className={fieldErrorClass}>{fieldErrors.phone}</p>}
              </div>

              <div className="min-w-0 sm:col-span-2">
                <label className={labelClass} htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={254}
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@company.com"
                  aria-invalid={fieldErrors.email ? "true" : undefined}
                  aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                  className={`${fieldClass} ${fieldErrors.email ? "border-[#7F1D1D] ring-2 ring-[#7F1D1D]/30" : "border-white/60"}`}
                />
                {fieldErrors.email && <p id="contact-email-error" className={fieldErrorClass}>{fieldErrors.email}</p>}
              </div>

              <div className="min-w-0 sm:col-span-2">
                <label className={labelClass} id="contact-service-label">
                  What do you need?
                </label>
                <ServiceDropdown
                  value={form.service}
                  error={fieldErrors.service}
                  onChange={updateService}
                  triggerRef={serviceDropdownRef}
                />
                {fieldErrors.service && <p id="contact-service-error" className={fieldErrorClass}>{fieldErrors.service}</p>}
              </div>

              <div className="min-w-0 sm:col-span-2">
                <label className={labelClass} htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={2000}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="A few lines about your business and what you are trying to fix."
                  aria-invalid={fieldErrors.message ? "true" : undefined}
                  aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                  className={`${fieldClass} resize-y ${fieldErrors.message ? "border-[#7F1D1D] ring-2 ring-[#7F1D1D]/30" : "border-white/60"}`}
                />
                {fieldErrors.message && <p id="contact-message-error" className={fieldErrorClass}>{fieldErrors.message}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className={`ch-btn ch-btn-on-red mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white bg-white px-7 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#D92D20] transition-colors hover:bg-[#D92D20] hover:text-white disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-white disabled:hover:text-[#D92D20] sm:w-auto ${WHITE_FOCUS}`}
            >
              {status === "sending" ? "Sending…" : "Send enquiry"}
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>

            <p role="status" aria-live="polite" className="mt-4 min-h-6">
              {status === "sent" && (
                <span className="inline-flex items-center gap-2 font-['IBM_Plex_Sans'] text-sm font-medium text-white">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Thanks — your enquiry is in our inbox, and a WhatsApp draft is waiting in
                  the new tab. We will reply within one working day.
                </span>
              )}
              {status === "error" && (
                <span className="font-['IBM_Plex_Sans'] text-sm font-medium text-white">
                  We could not send that enquiry. Please finish the WhatsApp message in the
                  new tab, or email us at{" "}
                  <a href={`mailto:${ENQUIRY_INBOX}`} className="underline">
                    {ENQUIRY_INBOX}
                  </a>
                  .
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

/* Every route the site has, grouped the way a visitor looks for them. Adding
   a page means adding it here as well as to NAV_LINKS -- the header only has
   room for so many, the footer is where the rest stay reachable. */
const FOOTER_GROUPS = [
  {
    title: "What we do",
    links: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "Clients", href: "/clients" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      // { label: "Team", href: "/team" },
      { label: "Why Nexora Technologies", href: "#why" },
    ],
  },
  {
    title: "Join us",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Internships", href: "/internships" },
      { label: "Start a project", href: "#contact" },
    ],
  },
];

function Footer() {
  return (
    /* The brand red as the ground, with every line of text in white. White on
       #D92D20 clears 4.5:1, so body copy and links stay readable. The shared
       FOCUS ring is red and would vanish here, so the footer uses its own
       white one (WHITE_FOCUS). */
    <footer className="bg-[#D92D20] px-5 pb-10 pt-14 sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            {/* The logo artwork alone, as in the header -- it already carries
                the name, so setting it again in text beside it said it twice.
                The white plate stays: the blue and orange artwork would clash
                with the red ground without it. */}
            <NavAnchor
              href="#top"
              className={`inline-block rounded-xl ${WHITE_FOCUS}`}
              aria-label="Back to top"
            >
              <span className="inline-flex items-center justify-center rounded-xl bg-white px-3 py-2">
                <BrandLockup alt="" className="w-28" />
              </span>
            </NavAnchor>

            <p className="mt-5 max-w-xs font-['IBM_Plex_Sans'] text-sm leading-relaxed text-white">
              A web and app studio in Chennai, building websites, mobile
              apps and web applications for businesses across India.
            </p>

          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
              <h2 className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {group.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {/* NavAnchor, so a "#faq" entry still works from /careers --
                        it rewrites the hash to "/#faq" when off the home page. */}
                    <NavAnchor
                      href={link.href}
                      className={`-mx-2 inline-block rounded-md px-2 py-0.5 font-['IBM_Plex_Sans'] text-sm text-white transition-colors hover:bg-white hover:text-[#D92D20] ${WHITE_FOCUS}`}
                    >
                      {link.label}
                    </NavAnchor>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-2">
            <h2 className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Get in touch
            </h2>
            <ul className="mt-4 flex flex-col gap-3 font-['IBM_Plex_Sans'] text-sm text-white">
              <li>
                <a
                  href={`mailto:${ENQUIRY_INBOX}`}
                  className={`-mx-2 inline-block rounded-md px-2 py-0.5 wrap-break-word transition-colors hover:bg-white hover:text-[#D92D20] ${WHITE_FOCUS}`}
                >
                  {ENQUIRY_INBOX}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`-mx-2 inline-block rounded-md px-2 py-0.5 transition-colors hover:bg-white hover:text-[#D92D20] ${WHITE_FOCUS}`}
                >
                  WhatsApp us
                </a>
              </li>
              <li>{OFFICE.label}</li>
              <li>Mon–Sat, 09:30am–06:30pm IST</li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/30 pt-6 font-['IBM_Plex_Sans'] text-sm text-white">
          © {new Date().getFullYear()} Nexora Technologies. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

/* Header, footer, fonts and skip link for every route, so a second page cannot
   quietly drift away from the first. */
export function SiteShell({ children }) {
  useBrandFonts();
  const mainRef = useRef(null);
  useCinematicScene(mainRef);

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-['IBM_Plex_Sans'] text-[#17171A] antialiased">
      <BrandStyles />
      <SiteStructuredData />
      <a
        href="#main"
        className={`sr-only rounded-full bg-[#17171A] px-5 py-3 text-sm font-semibold text-[#FAFAFA] focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-60 ${FOCUS}`}
      >
        Skip to content
      </a>

      <Header />

      <main id="main" ref={mainRef} className="overflow-x-clip">{children}</main>

      <Footer />
    </div>
  );
}

export default function NexoraTechnologiesLanding() {
  usePageMeta({
    title: "Nexora Technologies — Digital Solutions, Chennai",
    description:
      "Nexora Technologies designs and builds websites, mobile apps and web applications for businesses in Chennai and across India.",
    path: "/",
  });

  return (
    <SiteShell>
      <Hero />
      <IndustryTicker />
      <Problems />
      <Services />
      <Why />
      <Insights />
      <Faq />
      <Contact />
    </SiteShell>
  );
}
