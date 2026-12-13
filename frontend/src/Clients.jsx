import React from "react";
import {
  ArrowRight,
  Quote,
  Globe,
  Smartphone,
  Layers,
  Megaphone,
  RefreshCw,
  LifeBuoy,
} from "lucide-react";
import { Link } from "react-router-dom";
import clientsArt from "../images/CLIENTS.webp";

import { SiteShell, Eyebrow, FOCUS } from "./NexoraTechnologiesLanding.jsx";
import { usePageMeta } from "./seo.jsx";
import { CountUp } from "./motion.jsx";

/* Every picture in frontend/images/Client_logo/, scanned at build time -- the
   same trick ProductShowcase uses in Services.jsx. Vite hashes and copies each
   file it finds into dist/, exactly as a written-out import would, and hands
   back the /assets/... URL the browser should ask for. A bare "../images/…"
   string would never reach the build and would 404 in production.

   This replaced a hand-kept list of imports. Naming a binding in CLIENTS that
   no import declared is not a build error -- the bundle links fine and then
   throws ReferenceError the moment the module body runs, which took the whole
   page down three times over one afternoon, twice from nothing worse than a
   capital letter (`LogoBDD` vs `logoBDD`). Here a client names its file as a
   string, so the worst a typo can do is miss: `clientLogo` returns null and
   the tile falls back to the name. */
const CLIENT_LOGOS = import.meta.glob(
  "../images/Client_logo/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

/* Keyed both with and without the extension, and lower-cased: Windows treats
   AV_Gift.webp and av_gift.webp as the same file, so a capital that slipped in
   while saving would otherwise match nothing. */
const CLIENT_LOGOS_BY_NAME = {};

for (const [path, url] of Object.entries(CLIENT_LOGOS)) {
  const file = path.split("/").pop().toLowerCase();

  CLIENT_LOGOS_BY_NAME[file] = url;
  CLIENT_LOGOS_BY_NAME[file.replace(/\.[^.]+$/, "")] = url;
}

/* `logo` is a lookup key, not a URL. Only the filename matters, so "SPPL",
   "SPPL.webp" and "Client_logo/SPPL.webp" all find the same picture. */
function clientLogo(client) {
  if (!client.logo) return null;

  const wanted = String(client.logo).split("/").pop().toLowerCase();

  return (
    CLIENT_LOGOS_BY_NAME[wanted] ??
    CLIENT_LOGOS_BY_NAME[wanted.replace(/\.[^.]+$/, "")] ??
    null
  );
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: "50+", label: "Businesses launched" },
  { value: "6+", label: "Industries served" },
  { value: "4–8 wk", label: "Typical turnaround" },
  { value: "97%", label: "Client satisfaction" },
];

/* The logo wall. One row per client:

     { name: "Ravi Traders", industry: "Rice brands", logo: "ravi-traders", url: "https://…" }

   `logo` is the filename in frontend/images/Client_logo/, without the
   extension. Drop the file in, name it here, done -- there is nothing to
   import. null, or a name matching no file, prints the client's name in the
   brand typeface instead, so a tile is never broken or empty. Emptying the
   whole array hides the section rather than showing a bare shelf.

   TODO: `industry` is meant to be the trade the client is in, not the client
   again. The logo already says who they are, so a caption repeating the name
   spends the line without adding anything. The rice mills show the shape of
   it. Left as-is rather than guessed at: inventing a client's industry on the
   page that exists to prove the work is real is not a safe guess to make. */
const CLIENTS = [
  { name: "SPPL", industry: "SPPL", logo: "SPPL", url: "" },
  { name: "Vamanan V", industry: "Vamanan V", logo: "VamananV", url: "" },
  { name: "NOVO Clothings", industry: "NOVO Clothing", logo: "NOVO", url: "" },
  { name: "AV Gifts World", industry: "AV Gifts World", logo: "AV_Gift", url: "" },
  { name: "BDD House", industry: "BDD House", logo: "BDD_House", url: "" },
  { name: "House of NYRA ", industry: "House of NYRA ", logo: "houseofnyra", url: "" },
  { name: "RR Groups", industry: "RR Groups", logo: "RRGroup", url: "" },
  { name: "Furcil Pets", industry: "Furcil Pets", logo: "Furcil", url: "" },
  { name: "SVS Grand", industry: "SVS Grand", logo: "SVS_Grand", url: "" },
  { name: "NPS India Sarvji Rice & Millets", industry: "NPS", logo: "NPS", url: "" },
  { name: "NSN Rice Mills", industry: "NSN", logo: "NSN", url: "" },
  { name: "Mahaprabhu Rice Mills", industry: "Mahaprabhu", logo: "Mahaprabhu", url: "" },
  { name: "Sulochana Rice Mills", industry: "Sulochana", logo: "sulochana", url: "" },
  { name: "Kamlahasan Jewellers", industry: "Kamlahasan Jewellers", logo: "kamlahasan_jewellers", url: "" },
];

/* Stand-in tiles so the wall can be seen and tuned while the real list is
   being gathered. They are gated on import.meta.env.DEV, so a production
   build renders nothing until CLIENTS is filled -- these can never reach a
   visitor, and no invented client name ever ships. */
// const PLACEHOLDER_CLIENTS = [
//   { name: "Client 01", industry: "E-commerce", logo: null, url: "" },
//   { name: "Client 02", industry: "Real estate", logo: null, url: "" },
//   { name: "Client 03", industry: "Automotive", logo: null, url: "" },
//   { name: "Client 04", industry: "Rice brands", logo: null, url: "" },
//   { name: "Client 05", industry: "Construction & interior", logo: null, url: "" },
//   { name: "Client 06", industry: "Appliances", logo: null, url: "" },
//   { name: "Client 07", industry: "E-commerce", logo: null, url: "" },
//   { name: "Client 08", industry: "Real estate", logo: null, url: "" },
// ];

/* Real quotes only -- a written-down thing the client actually said, with
   their own name on it. An invented testimonial is the fastest way to lose the
   trust this page exists to build, and it is the one thing here a visitor can
   check by picking up the phone.

   While the array is empty the whole section returns null, so there is nothing
   to hide or tidy: add the first real one and it appears.

   Shape -- all three fields show on the card, and `name` is the React key, so
   it has to be unique:

     {
       quote: "Two or three sentences, in their words. What was broken, what
               we did, what changed after. Specifics beat praise: 'enquiries
               went from four a week to about twenty' says more than 'great
               work'.",
       name: "Ravi Kumar",
       role: "Owner, Ravi Traders",
     },

   Get permission before publishing a name, and paste what they wrote rather
   than tidying it up -- the unpolished ones read as real. */
const TESTIMONIALS = [
  // {
  //   quote: "Nexora Technologies transformed our online presence completely. Within three months of launching our new website and SEO strategy, our organic traffic doubled and leads started coming in consistently.",
  //   name: "Ram Ragul",
  //   role: "Founder, RR Groups",
  // },
  
];

const INDUSTRIES = [
  {
    name: "E-commerce",
    body:
      "Storefronts with a catalogue your team can actually update, payments that work on a patchy mobile connection, and stock that stays in step with what you sell offline.",
  },
  {
    name: "Real estate",
    body:
      "Listing sites with filters buyers really use — budget, locality, possession date — and enquiry forms that reach the agent's phone before the lead cools off.",
  },
  {
    name: "Automotive",
    body:
      "Dealership and workshop sites with model catalogues, service booking and test-drive enquiries, wired to the follow-up process your sales team already runs.",
  },
  {
    name: "Rice brands",
    body:
      "Brand sites and B2B catalogues that show grade, variety and packaging clearly, so a distributor can shortlist you without a single phone call.",
  },
  {
    name: "Construction & interior",
    body:
      "Portfolio sites built around photography, because the work sells itself once people can see it properly on a phone at full resolution.",
  },
  {
    name: "Appliances",
    body:
      "Product catalogues with specifications, dealer locators and service requests — the three things a customer comes to an appliance site to do.",
  },
];

const ENGAGEMENTS = [
  {
    icon: Globe,
    title: "A first real website",
    body:
      "For businesses running on a Facebook page and word of mouth. We scope it small, launch fast, and grow it once it is bringing in enquiries.",
  },
  {
    icon: RefreshCw,
    title: "A redesign that keeps your rankings",
    body:
      "We audit what you have, keep the pages and search positions that already work, and rebuild the rest. Years of accumulated traffic survive the move.",
  },
  {
    icon: Layers,
    title: "An internal tool",
    body:
      "When the spreadsheet has become the business. Dashboards, portals and automation that replace the retyping your team does every day.",
  },
  {
    icon: Smartphone,
    title: "A mobile app",
    body:
      "Customer apps, field-team apps, booking and loyalty — Android and iOS from one codebase, so you are not paying twice for the same product.",
  },
  {
    icon: Megaphone,
    title: "Ongoing marketing",
    body:
      "Search, ads and social run against your real pipeline, with a monthly report on which campaigns brought paying customers and which ones we stopped.",
  },
  {
    icon: LifeBuoy,
    title: "A care plan after launch",
    body:
      "Hosting, updates, backups, security patches and a set number of change requests each month. Or just call us when something comes up.",
  },
];

const PROMISES = [
  {
    title: "You own everything",
    body:
      "Code, hosting, domain and every account, handed over with documentation on launch day. No proprietary builder, no lock-in, no leverage held over you.",
  },
  {
    title: "One fixed price per phase",
    body:
      "Agreed in writing before work starts. Scope changes get re-quoted before anyone touches them, so the final invoice never surprises you.",
  },
  {
    title: "You talk to the builders",
    body:
      "The people who scope your project design it, build it and hand it over — and they are the ones who pick up the phone six months later.",
  },
];

/* ------------------------------------------------------------------ */
/*  Logo wall                                                          */
/* ------------------------------------------------------------------ */

function ClientTile({ client }) {
  /* Resolved, not read straight off the client: `logo` is a filename, and one
     that matches nothing comes back null so the tile shows the name instead. */
  const logo = clientLogo(client);

  /* A link only when there is somewhere to go, so a client without a site
     does not render a dead anchor. */
  const Tag = client.url ? "a" : "div";
  const linkProps = client.url
    ? { href: client.url, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Tag
      {...linkProps}
      className={`ch-logo-tile flex h-32 w-56 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-[#17171A]/10 bg-[#FAFAFA] px-5 text-center shadow-[0_2px_4px_rgba(23, 23, 26,0.05)] hover:border-[#D92D20]/70 ${
        client.url ? FOCUS : ""
      }`}
    >
      {logo ? (
        <img
          src={logo}
          alt={client.name}
          loading="lazy"
          decoding="async"
          /* Contain, never cover: a cropped logo is a broken logo. */
          className="max-h-14 w-full object-contain"
        />
      ) : (
        <span className="font-['Space_Grotesk'] text-lg font-bold leading-tight text-[#17171A]">
          {client.name}
        </span>
      )}

      {client.industry && (
        <span className="font-['IBM_Plex_Sans'] text-xs text-[#5C5C63]">
          {client.industry}
        </span>
      )}
    </Tag>
  );
}

/* A marquee only reads as one when the track is wider than the screen. With
   one or two clients it would otherwise be a couple of tiles drifting across
   an empty band, so the list is repeated until the row is full. */
const MIN_TILES_PER_ROW = 8;

function LogoRow({ items, reverse }) {
  const repeats = Math.max(1, Math.ceil(MIN_TILES_PER_ROW / items.length));
  const filled = Array.from({ length: repeats }, () => items).flat();

  /* Then doubled, so the track can slide exactly half its width and snap back
     with no visible seam. Everything past the first pass is hidden from
     screen readers, which would otherwise read every name over and over. */
  return (
    <ul
      className={`ch-anim flex w-max items-center gap-6 py-4 ${
        reverse ? "ch-logo-row-reverse" : "ch-logo-row"
      }`}
    >
      {[...filled, ...filled].map((client, index) => (
        <li
          key={`${client.name}-${index}`}
          aria-hidden={index >= items.length ? "true" : undefined}
        >
          <ClientTile client={client} />
        </li>
      ))}
    </ul>
  );
}

/* Renders nothing at all until there are clients to show, so an empty list
   can never leave a blank shelf on a live page. */
function LogoWall() {
  const clients = CLIENTS.length > 0 ? CLIENTS : import.meta.env.DEV ? PLACEHOLDER_CLIENTS : [];
  if (clients.length === 0) return null;

  /* Two rows only once there are enough tiles to fill both without the loop
     looking thin. Below that, one row reads better. */
  const split = clients.length >= 6;

  /* Dealt alternately, not cut down the middle. Clients tend to get added in
     batches -- every logo first, then a run of names waiting on artwork -- and
     halving the list then stacks one kind in each row: a row of logos above a
     row of plain text. Taking every other one keeps both rows mixed however
     the list happens to be ordered. */
  const rowOne = split ? clients.filter((_, i) => i % 2 === 0) : clients;
  const rowTwo = split ? clients.filter((_, i) => i % 2 === 1) : null;

  return (
    <section
      aria-label="Clients we have built for"
      className="overflow-hidden border-y border-[#17171A]/10 bg-[#FAFAFA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Eyebrow>Who we build for</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
          Brands that trusted a small studio
        </h2>
      </div>

      {/* The stage owns the perspective and the deck leans into it, so both
          rows share one vanishing point instead of tilting independently. */}
      <div className="ch-logo-stage ch-logo-fade mt-12 overflow-hidden">
        <div className="ch-logo-deck flex flex-col gap-6">
          <LogoRow items={rowOne} />
          {rowTwo && <LogoRow items={rowTwo} reverse />}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Testimonials                                                       */
/* ------------------------------------------------------------------ */

function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="bg-[#1A1A1D] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B5A]">
          In their words
        </p>
        <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#FAFAFA] sm:text-4xl">
          What clients say afterwards
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col rounded-3xl border border-[#FAFAFA]/15 bg-[#FAFAFA]/5 p-6"
            >
              <Quote className="h-6 w-6 text-[#D92D20]" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#D6D6DA]">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6">
                <span className="block font-['Space_Grotesk'] text-base font-semibold text-[#FAFAFA]">
                  {item.name}
                </span>
                <span className="block font-['IBM_Plex_Sans'] text-xs text-[#A3A3AB]">
                  {item.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Clients() {
  usePageMeta({
    title: "Clients — Nexora Technologies, Chennai",
    description:
      "The businesses Nexora Technologies builds for across Chennai and Tamil Nadu — e-commerce, real estate, automotive, construction and appliances.",
    path: "/clients",
  });

  return (
    <SiteShell>
      {/* Same top padding as the landing hero: the sticky h-20 header already
         puts 5rem of air over the eyebrow, so a large pt stacked on top of it
         opened a gap before the page even started. */}
      <section className="bg-[#FAFAFA] px-5 pb-8 pt-8 sm:px-8 sm:pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>Clients · Chennai, India</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-5xl">
              The businesses we <span className="text-[#D92D20]">build for</span>
            </h1>
            <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
              Rice brands, dealerships, builders, retailers and e-commerce sellers — mostly
              businesses that had been putting the job off for years because every quote
              came back vague. Most of our new work still arrives through their referrals.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:max-w-2xl sm:grid-cols-4">
              {STATS.map((stat, i) => (
                <div key={stat.label}>
                  <CountUp
                    as="p"
                    index={i}
                    value={stat.value}
                    className="font-['Space_Grotesk'] text-3xl font-bold text-[#17171A] sm:text-4xl"
                  />
                  <p className="mt-1 font-['IBM_Plex_Sans'] text-sm text-[#5C5C63]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Client artwork sits beside the copy on desktop. */}
          <div data-ch-text className="lg:col-span-5">
            <img
              src={clientsArt}
              alt="Nexora Technologies celebrating successful client projects"
              className="w-full rounded-3xl object-cover shadow-[0_24px_60px_-30px_rgba(23,23,26,0.35)]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <LogoWall />

      <section className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="red">Industries</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Six industries we know the inside of
          </h2>
          <p className="mt-5 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-white/90">
            Knowing the trade matters more than knowing the framework. These are the ones
            where we already understand how a customer decides — and where we can tell you
            in the first call what will and will not work.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => (
              <article
                key={industry.name}
                className="group rounded-3xl border border-white/20 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-white hover:bg-[#D92D20]"
              >
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  {industry.name}
                </h3>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {industry.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>How clients come to us</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
            Six ways a project usually starts
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ENGAGEMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group flex flex-col rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#D92D20] hover:bg-[#D92D20]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D92D20]/15 text-[#D92D20] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-['Space_Grotesk'] text-lg font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="red">What every client gets</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            The same three promises, every project
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PROMISES.map((promise, index) => (
              <article
                key={promise.title}
                className="group rounded-3xl border border-white/20 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-white hover:bg-[#D92D20]"
              >
                <span className="font-['Space_Grotesk'] text-sm font-bold tracking-widest text-[#6E6E78] transition-colors duration-300 group-hover:text-white/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  {promise.title}
                </h3>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {promise.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#17171A] sm:text-3xl">
              Be the next one on this page
            </h2>
            <p className="mt-3 max-w-xl font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
              Tell us what is broken and what it is costing you. The first call is about
              your business, not our technology — and it costs nothing.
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
              to="/about"
              className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:bg-[#D92D20] hover:text-white ${FOCUS}`}
            >
              About the studio
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
