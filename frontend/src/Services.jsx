import React from "react";
import {
  ArrowRight,
  Check,
  Globe,
  Smartphone,
  Layers,
  Megaphone,
  Clock,
  Wallet,
  BarChart3,
  CreditCard,
  Users,
  TicketPercent,
  Landmark,
  Coins,
  Building2,
  ShoppingCart,
} from "lucide-react";
import { Link } from "react-router-dom";
import servicesArt from "../images/SERVICES.webp";

import { SiteShell, Eyebrow, FOCUS, WHATSAPP_NUMBER } from "./NexoraTechnologiesLanding.jsx";
import { usePageMeta } from "./seo.jsx";
import { Reveal, TiltCard, TiltStage } from "./motion.jsx";

/* Every picture in frontend/images/products/, scanned at build time. Drop a
   file in there and name it in a product's `image:` below and it shows up on
   that card; remove the file and the card falls back to its CSS mockup.

   The scan is what makes this work: Vite hashes and copies each file it finds
   into dist/, exactly as a written-out import would, and gives back the
   /assets/... URL the browser should ask for. */
const PRODUCT_SHOTS = import.meta.glob(
  "../images/products/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

/* Every file above, reachable by either "pos.webp" or plain "pos", so a
   product can name its picture with or without the extension. Lower-cased
   deliberately: Windows treats Chitfund.webp and chitfund.webp as the same
   file, so a capital letter that slipped in while saving would otherwise
   match nothing and leave the card on its mockup.

   Built once here rather than scanned per render: TiltCard re-renders these
   cards on every mouse move, and re-walking the file list each time would be
   work for nothing. */
const PRODUCT_SHOTS_BY_NAME = {};

for (const [path, url] of Object.entries(PRODUCT_SHOTS)) {
  const file = path.split("/").pop().toLowerCase();

  PRODUCT_SHOTS_BY_NAME[file] = url;
  PRODUCT_SHOTS_BY_NAME[file.replace(/\.[^.]+$/, "")] = url;
}

/* A product's `image:` is a lookup key, not a URL. It is matched against the
   files found above and swapped for the hashed /assets/... path Vite built,
   which is why writing the path out in PRODUCTS stays safe: the string never
   reaches the browser. Handing that raw string to <img src> instead would
   404 in production, since a bare path is only text to the bundler and
   nothing copies the file into dist/.

   Only the filename matters, so "pos.webp", "products/pos.webp" and
   "../images/products/pos.webp" all find the same file. With no `image:` the
   product's id is used as the filename. */
function productShot(product) {
  const wanted = (product.image ?? product.id).split("/").pop().toLowerCase();

  return (
    PRODUCT_SHOTS_BY_NAME[wanted] ??
    PRODUCT_SHOTS_BY_NAME[wanted.replace(/\.[^.]+$/, "")] ??
    null
  );
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

/* The four offerings the landing page teases, opened up: what is actually
   included, what lands in your hands at the end, and how long it takes. */
const SERVICES = [
  {
    id: "website-development",
    icon: Globe,
    title: "Website Development",
    lead:
      "Marketing sites, catalogues and storefronts built to be found on Google and to turn a visit into an enquiry. Fast, mobile-first, and handed over with a CMS your team can update without calling us.",
    included: [
      "Discovery call and a written scope before any design work starts",
      "Custom design — no template bought and recoloured",
      "Mobile-first build, tested on real Android and iOS devices",
      "On-page SEO: structure, meta, schema, sitemap, clean URLs",
      "CMS so your team can edit pages, products and posts",
      "Contact forms wired to your inbox and WhatsApp",
      "Analytics and enquiry tracking from day one",
      "Speed work against Core Web Vitals before launch",
    ],
    deliverables: [
      "Live site on your own domain and hosting",
      "Admin login with a walkthrough recording",
      "Source code and every account credential",
      "30 days of post-launch support",
    ],
    timeline: "4–6 weeks",
    from: "Scoped per project",
  },
  {
    id: "mobile-app-development",
    icon: Smartphone,
    title: "Mobile App Development",
    lead:
      "Android and iOS from a single codebase — customer apps, field-team apps, booking and loyalty. Designed around the few actions people repeat every day, not around a feature list.",
    included: [
      "User flows mapped before a single screen is designed",
      "One codebase for both platforms, so you pay once",
      "Push notifications and deep links",
      "Payment gateway integration where you need it",
      "Offline-first behaviour for patchy connections",
      "Play Store and App Store submission, handled by us",
      "Crash reporting and usage analytics wired in",
      "Admin panel to manage app content and users",
    ],
    deliverables: [
      "Published apps under your own developer accounts",
      "Admin panel with login and training",
      "Full source code and build instructions",
      "30 days of post-launch support",
    ],
    timeline: "8–12 weeks",
    from: "Scoped per project",
  },
  {
    id: "web-application-development",
    icon: Layers,
    title: "Web Application Development",
    lead:
      "Dashboards, portals and internal tools that replace the spreadsheets. Role-based access, live reporting, and integrations with the billing, CRM and inventory you already run.",
    included: [
      "Process mapping — we watch how the work is done today first",
      "Role-based access so each team sees only what it should",
      "Live dashboards and exportable reports",
      "Integrations with the tools you already pay for",
      "Automation of the steps your team currently retypes",
      "Audit trail on anything that touches money or stock",
      "Cloud hosting set up under your own account",
      "Scheduled backups and a tested restore",
    ],
    deliverables: [
      "Deployed application on your infrastructure",
      "Admin and user documentation",
      "Training sessions for each role",
      "30 days of post-launch support",
    ],
    timeline: "6–12 weeks",
    from: "Scoped per phase",
  },
  {
    id: "digital-marketing",
    icon: Megaphone,
    title: "Digital Marketing",
    lead:
      "Traffic that turns into enquiries, not vanity impressions. Search, ads and social run against your real pipeline — and we stop spending on the campaigns that did not bring paying customers.",
    included: [
      "Technical and content SEO audit to start",
      "Keyword and competitor research for your locality",
      "Google Ads and Meta Ads setup and management",
      "Landing pages built for the campaign, not reused from the site",
      "Google Business Profile optimisation for local search",
      "Social content calendar and scheduling",
      "Call and enquiry tracking so leads are attributed properly",
      "Monthly report on cost per enquiry, not impressions",
    ],
    deliverables: [
      "Ad accounts owned by you, not by us",
      "Monthly performance report and a call to discuss it",
      "Content calendar you can see a month ahead",
      "Month-to-month — no annual lock-in",
    ],
    timeline: "Ongoing, monthly",
    from: "Monthly retainer",
  },
];

const PRICING = [
  {
    title: "A fixed quote per phase",
    body:
      "Before any work starts you get a written scope: what is included, what is not, and the payment milestones. No hourly creep, no line items that appear at the end.",
  },
  {
    title: "Changes are re-quoted first",
    body:
      "If the scope grows mid-project, we price that change in writing and wait for your yes. Nobody starts building something you have not agreed to pay for.",
  },
  {
    title: "Paid in milestones",
    body:
      "Split across the phases rather than demanded up front. You are never paying far ahead of work that has actually been delivered.",
  },
];

const STACK = [
  { label: "Front end", value: "React, Next.js, Tailwind CSS" },
  { label: "Back end", value: "Node.js, Laravel, PHP, Python" },
  { label: "Mobile", value: "React Native, Flutter" },
  { label: "Data", value: "PostgreSQL, MySQL, Firebase" },
  { label: "Commerce & CMS", value: "Shopify, WordPress, WooCommerce" },
  { label: "Infrastructure", value: "cPanel, AWS, Vercel, Cloudflare" },
];

/* `id` is also the screenshot's filename: a product whose id is "pos" picks
   up frontend/images/products/pos.webp. Until that file exists the card draws
   the CSS mockup, which is what `metric`, `metricLabel` and `features[0]`
   print. `accent` picks the backdrop, either "red" or "default" (charcoal),
   alternated down the list -- those tokens live in index.css. */
const PRODUCTS = [
  {
    id: "pos",
    number: "01",
    icon: CreditCard,
    image: "pos",
    name: "POS & Billing",
    category: "Retail & billing",
    body:
      "A fast billing system for shops, supermarkets and growing counters. Track stock, print invoices and see which products are moving before the day ends.",
    features: ["Billing & invoices", "Live stock", "Sales reports"],
    metric: "₹ 1.24L",
    metricLabel: "Today's sales",
    accent: "red",
  },
  {
    id: "attendance",
    number: "02",
    icon: Users,
    image: "attendance",
    name: "Attendance Management System",
    category: "Teams & operations",
    body:
      "Attendance, shifts and payroll-ready reports for teams that work across a shop floor, office or field. Replace registers with a live view of your people.",
    features: ["Employee check-in", "Shift tracking", "Payroll exports"],
    metric: "94%",
    metricLabel: "Present today",
    accent: "default",
  },
  {
    id: "cashback",
    number: "03",
    icon: TicketPercent,
    image: "cashback",
    name: "Cashback & Loyalty",
    category: "Customer loyalty",
    body:
      "Turn repeat purchases into a reason to return. Give customers a wallet, run campaigns and see exactly which offers bring them back.",
    features: ["Digital wallet", "Offer campaigns", "Customer insights"],
    metric: "+28%",
    metricLabel: "Repeat customers",
    accent: "red",
  },
  {
    id: "chitfund",
    number: "04",
    icon: Landmark,
    image: "Chitfund",
    name: "ChitFund",
    category: "Finance & collections",
    body:
      "Manage groups, auctions, instalments and receipts in one controlled workspace. Keep every payment and member record easy to find.",
    features: ["Member ledger", "Auction rounds", "Payment reminders"],
    metric: "₹ 8.6L",
    metricLabel: "Collected this month",
    accent: "default",
  },
  {
    id: "gold-finance",
    number: "05",
    icon: Coins,
    image: "gold&finance",
    name: "Gold & Finance",
    category: "Gold loans & pledges",
    body:
      "Pledge to release in one ledger. Record weight, purity and appraised value at the counter, let interest accrue on its own, and keep every ornament traceable to the packet it is stored in.",
    features: ["Pledge & release", "Weight and purity", "Interest accrual"],
    metric: "₹ 14.2L",
    metricLabel: "Disbursed this month",
    accent: "red",
  },
  {
    id: "enterprise-erp",
    number: "06",
    icon: Building2,
    image: "erp",
    name: "Enterprise ERP",
    category: "Whole-business operations",
    body:
      "Purchase, stock, production, sales and accounts on one system, so a branch and the head office are reading the same numbers on the same day.",
    features: ["Multi-branch stock", "Purchase to payment", "Role-based access"],
    metric: "6",
    metricLabel: "Branches live",
    accent: "default",
  },
  {
    id: "e-commerce",
    number: "07",
    icon: ShoppingCart,
    image: "e_com",
    name: "E-Commerce Platform",
    category: "Online store & orders",
    body:
      "Your own online store, not a listing on someone else's. Catalogue, cart, UPI and card payments or COD, with every order landing on one dashboard and a WhatsApp alert the moment it comes in.",
    features: ["Online payments & COD", "Order tracking", "Inventory sync"],
    metric: "312",
    metricLabel: "Orders this week",
    accent: "red",
  },
];

/* ------------------------------------------------------------------ */
/*  Service block                                                      */
/* ------------------------------------------------------------------ */

function ProductVisual({ product }) {
  const Icon = product.icon;

  /* A real screenshot wins whenever the file is there. The CSS mockup below
     stays as the fallback, so a product without a picture never leaves a hole
     in the card -- and adding one later means dropping a file, not editing
     this component. */
  const shot = productShot(product);

  if (shot) {
    return (
      <div className={`product-visual product-visual-shot product-visual-${product.accent}`}>
        <img
          src={shot}
          alt={`${product.name} software screen`}
          className="product-visual-photo"
        />
      </div>
    );
  }

  return (
    <div className={`product-visual product-visual-${product.accent}`} aria-hidden="true">
      <div className="product-orbit product-orbit-one" />
      <div className="product-orbit product-orbit-two" />
      <div className="product-device product-device-main">
        <div className="product-device-topbar">
          <span className="product-device-dot" />
          <span className="product-device-dot" />
          <span className="product-device-dot" />
          <span className="product-device-title">Nexora Technologies / {product.id}</span>
        </div>
        <div className="product-device-content">
          <div className="product-device-heading">
            <span className="product-icon-box"><Icon size={16} /></span>
            <span>
              <strong>{product.name}</strong>
              <small>Live overview</small>
            </span>
          </div>
          <div className="product-metric">
            <small>{product.metricLabel}</small>
            <strong>{product.metric}</strong>
            <span className="product-metric-up">+12.8%</span>
          </div>
          <div className="product-chart">
            {[38, 55, 44, 72, 61, 88, 78, 96].map((height, index) => (
              <span key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="product-device-row">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="product-device product-device-float">
        <div className="product-float-line" />
        <strong>{product.features[0]}</strong>
        <span>Updated just now</span>
      </div>
    </div>
  );
}

/* The section carries no bg-[...] class: .product-showcase sets its own
   background from the tokens in index.css, so it flips light or dark in one
   place and the heading colours here follow it. */
function ProductShowcase() {
  return (
    <section className="product-showcase overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <Eyebrow>Products · Built for business</Eyebrow>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-(--ch-showcase-heading) sm:text-5xl">
            Software that keeps the <span className="text-[#D92D20]">day moving</span>
          </h2>
          <p className="mt-5 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-(--ch-showcase-body) sm:text-lg">
            Ready-to-adapt business products for the work that happens after the website:
            billing, people, loyalty and collections. Designed around your process, then
            configured and supported by our team.
          </p>
        </div>

        <TiltStage className="mt-14 grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((product, index) => {
            const Icon = product.icon;
            return (
              <Reveal key={product.id} index={index} as="article" className="h-full">
                <TiltCard
                  maxTilt={5}
                  glare="rgba(255,255,255,0.14)"
                  className="product-card h-full rounded-[1.75rem] border border-[#D92D20]/20 bg-white p-5 sm:p-6"
                >
                  <ProductVisual product={product} />
                  <div className="relative z-20 mt-7">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D92D20] text-[#FAFAFA] transition-colors duration-300 group-hover/tilt:bg-white group-hover/tilt:text-[#D92D20]">
                          <Icon size={19} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.16em] text-[#D92D20] transition-colors duration-300 group-hover/tilt:text-white/85">
                            {product.category}
                          </p>
                          <h3 className="mt-1 font-['Space_Grotesk'] text-xl font-bold text-[#17171A] transition-colors duration-300 group-hover/tilt:text-white">
                            {product.name}
                          </h3>
                        </div>
                      </div>
                      <span className="font-['Space_Grotesk'] text-sm font-bold tracking-widest text-[#17171A]/40 transition-colors duration-300 group-hover/tilt:text-white/80">
                        {product.number}
                      </span>
                    </div>
                    <p className="mt-5 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#17171A] transition-colors duration-300 group-hover/tilt:text-white">
                      {product.body}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="rounded-full border border-[#17171A]/20 px-3 py-1.5 font-['IBM_Plex_Sans'] text-xs text-[#17171A] transition-colors duration-300 group-hover/tilt:border-white/50 group-hover/tilt:text-white">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </TiltStage>
      </div>
    </section>
  );
}

/* "Get a quote for this" opens WhatsApp with the service already named, so
   the first thing we receive says which of the four it is about. Without the
   draft the visitor lands in an empty chat and has to explain themselves,
   which is where most of them give up.

   Built per service rather than shared: the whole point is that the message
   differs. encodeURIComponent is what keeps the line intact -- the spaces,
   the comma and the em dash would otherwise cut the text short at wa.me. */
function quoteHref(service) {
  const message = `Hi Nexora Technologies, I found you through your website. I'd like a quote for ${service.title}.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function ServiceBlock({ service, index }) {
  const Icon = service.icon;
  /* Alternating background keeps four long blocks from reading as one wall
     of text without needing a divider between each. */
  const tinted = index % 2 === 1;

  return (
    <section
      id={service.id}
      className={`px-5 py-16 sm:px-8 sm:py-20 lg:py-24 ${
        tinted ? "bg-[#D92D20]" : "bg-[#FAFAFA]"
      }`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tinted ? "bg-white/20 text-white" : "bg-[#D92D20]/15 text-[#D92D20]"}`}>
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>

          <span className={`mt-6 block font-['Space_Grotesk'] text-sm font-bold tracking-widest ${tinted ? "text-white/80" : "text-[#6E6E78]"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className={`mt-2 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${tinted ? "text-white" : "text-[#17171A]"}`}>
            {service.title}
          </h2>
          <p className={`mt-5 max-w-md font-['IBM_Plex_Sans'] text-base leading-relaxed ${tinted ? "text-white/90" : "text-[#5C5C63]"}`}>
            {service.lead}
          </p>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className={`flex items-center gap-2 font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.15em] ${tinted ? "text-white/85" : "text-[#5C5C63]"}`}>
                <Clock className={`h-3.5 w-3.5 ${tinted ? "text-white" : "text-[#D92D20]"}`} aria-hidden="true" />
                Timeline
              </dt>
              <dd className={`mt-1 font-['Space_Grotesk'] text-lg font-semibold ${tinted ? "text-white" : "text-[#17171A]"}`}>
                {service.timeline}
              </dd>
            </div>
            <div>
              <dt className={`flex items-center gap-2 font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.15em] ${tinted ? "text-white/85" : "text-[#5C5C63]"}`}>
                <Wallet className={`h-3.5 w-3.5 ${tinted ? "text-white" : "text-[#D92D20]"}`} aria-hidden="true" />
                Pricing
              </dt>
              <dd className={`mt-1 font-['Space_Grotesk'] text-lg font-semibold ${tinted ? "text-white" : "text-[#17171A]"}`}>
                {service.from}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <h3 className={`font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.2em] ${tinted ? "text-white" : "text-[#D92D20]"}`}>
            What is included
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {service.included.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed ${tinted ? "text-white/90" : "text-[#5C5C63]"}`}
              >
                <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tinted ? "text-white" : "text-[#D92D20]"}`} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <h3 className={`mt-10 font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.2em] ${tinted ? "text-white" : "text-[#D92D20]"}`}>
            What you walk away with
          </h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#17171A]/15 bg-white px-4 py-2 font-['IBM_Plex_Sans'] text-xs font-medium text-[#17171A]"
              >
                {item}
              </li>
            ))}
          </ul>

          <a
            href={quoteHref(service)}
            target="_blank"
            /* noreferrer alongside noopener: without it the new tab can reach
               back into this one through window.opener. */
            rel="noopener noreferrer"
            className={`ch-btn ch-btn-3d mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold ${
              tinted
                ? "ch-btn-on-red"
                : "bg-[#D92D20] text-white hover:text-white"
            } ${FOCUS}`}
          >
            {/* Named for screen readers, which otherwise hear four identical
                "Get a quote for this" links with no way to tell them apart. */}
            <span className="sr-only">{`Get a quote for ${service.title} on WhatsApp`}</span>
            <span aria-hidden="true">Get a quote for this</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Services() {
  usePageMeta({
    title: "Services — Nexora Technologies, Chennai",
    description:
      "Website development, mobile apps, web applications and digital marketing from Nexora Technologies in Chennai. Fixed quotes, milestone payments.",
    path: "/services",
  });

  return (
    <SiteShell>
      {/* Same top padding as the landing hero: the sticky h-20 header already
         puts 5rem of air over the eyebrow, so a large pt stacked on top of it
         opened a gap before the page even started. */}
      <section className="bg-[#FAFAFA] px-5 pb-8 pt-8 sm:px-8 sm:pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>Services · Chennai, India</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-5xl">
              Four services, <span className="text-[#D92D20]">priced before we start</span>
            </h1>
            <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
              Everything below is scoped in writing before any work begins, so you know the
              price, the date and what lands in your hands at the end. Jump to the one you
              came for.
            </p>

            {/* An in-page index, because four detailed blocks is a long scroll
                for someone who already knows which one they want. */}
            <ul className="mt-8 flex flex-wrap gap-3">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <li key={service.id}>
                    <a
                      href={`#${service.id}`}
                      className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#17171A]/20 px-5 py-2.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
                    >
                      <Icon className="h-4 w-4 text-[#D92D20]" aria-hidden="true" />
                      {service.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Services artwork sits beside the copy on desktop. */}
          <div data-ch-text className="ch-hero-art-stage lg:col-span-5">
            <img
              src={servicesArt}
              alt="Nexora Technologies team presenting its digital services"
              className="w-full rounded-3xl object-cover shadow-[0_24px_60px_-30px_rgba(23,23,26,0.35)]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {SERVICES.map((service, index) => (
        <ServiceBlock key={service.id} service={service} index={index} />
      ))}

      <ProductShowcase />

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>How pricing works</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
            No hourly creep, no surprise invoice
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PRICING.map((item, index) => (
              <article
                key={item.title}
                className="group rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#D92D20] hover:bg-[#D92D20]"
              >
                <span className="font-['Space_Grotesk'] text-sm font-bold tracking-widest text-[#6E6E78] transition-colors duration-300 group-hover:text-white/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="red">What we build on</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Standard tools, so anyone can take over
          </h2>
          <p className="mt-5 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-white/90">
            Nothing proprietary, nothing that only we can maintain. If you ever want
            another team to take the project on, they will recognise everything they open.
          </p>

          <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((row) => (
              <div
                key={row.label}
                className="group rounded-3xl border border-white/20 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-white hover:bg-[#D92D20]"
              >
                <dt className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.15em] text-[#D92D20] transition-colors duration-300 group-hover:text-white/85">
                  {row.label}
                </dt>
                <dd className="mt-2 font-['Space_Grotesk'] text-base font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#17171A] sm:text-3xl">
              Not sure which one you need?
            </h2>
            <p className="mt-3 max-w-xl font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
              Tell us what is broken and what it is costing you. We will say which service
              fits — and tell you honestly if the answer is none of them.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/#contact"
              className={`ch-btn ch-btn-3d inline-flex items-center gap-2 rounded-full bg-[#D92D20] px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-white hover:text-white ${FOCUS}`}
            >
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/work"
              className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:bg-[#D92D20] hover:text-white ${FOCUS}`}
            >
              See the work
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
