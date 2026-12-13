import React from "react";
import {
  ArrowRight,
  Check,
  ShoppingCart,
  Building2,
  BookOpen,
  LayoutDashboard,
  CalendarCheck,
  Smartphone,
  Search,
  Palette,
} from "lucide-react";
import { Link } from "react-router-dom";
import workArt from "../images/CAREERS.webp";
import ProductCards from "./ProductCards.jsx";
import { SiteShell, Eyebrow, FOCUS } from "./NexoraTechnologiesLanding.jsx";
import { usePageMeta } from "./seo.jsx";
import { CountUp } from "./motion.jsx";

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: "50+", label: "Projects delivered" },
  { value: "6+", label: "Industries" },
  { value: "4–8 wk", label: "Typical turnaround" },
  { value: "30 days", label: "Post-launch support" },
];

/* The kinds of build we actually take on, in the words a business owner
   would use rather than the ones a developer would. */
const WORK_TYPES = [
  {
    icon: Building2,
    title: "Company & brand websites",
    body:
      "The site people land on after they hear your name. Built to say what you do in five seconds, rank for the searches your customers actually type, and put an enquiry in your inbox.",
    examples: [
      "Corporate and studio sites",
      "Single-product landing pages",
      "Multi-location business sites",
      "Bilingual Tamil / English sites",
    ],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce storefronts",
    body:
      "Catalogue, cart, payments and order management, set up so your team can add products and run offers without opening a support ticket with us.",
    examples: [
      "Custom storefronts and Shopify builds",
      "Payment gateway and COD flows",
      "Order and inventory dashboards",
      "WhatsApp order notifications",
    ],
  },
  {
    icon: BookOpen,
    title: "Catalogues & listing portals",
    body:
      "When the product list is the product. Filters buyers really use, specification tables that stay readable on a phone, and enquiry buttons on every item.",
    examples: [
      "Property listing portals",
      "Vehicle and dealership catalogues",
      "B2B product catalogues with specs",
      "Dealer and service-centre locators",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards & internal tools",
    body:
      "For when the spreadsheet has quietly become the business. Role-based access, live numbers, and automation of the steps your team currently retypes by hand.",
    examples: [
      "Admin and staff portals",
      "Sales and stock dashboards",
      "Billing and invoice tools",
      "Reporting with exports",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Booking & enquiry systems",
    body:
      "Appointments, test drives, site visits and service requests — captured with the details your team needs, routed to the right person, and followed up automatically.",
    examples: [
      "Appointment and slot booking",
      "Service request tracking",
      "Automated SMS / WhatsApp reminders",
      "Calendar and CRM integrations",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile apps",
    body:
      "Android and iOS from one codebase. Customer-facing apps, and the field-team apps that stop your staff photographing forms and sending them on WhatsApp.",
    examples: [
      "Customer and loyalty apps",
      "Field-team and delivery apps",
      "Booking apps with push notifications",
      "Store-ready builds, submitted by us",
    ],
  },
  {
    icon: Search,
    title: "SEO & campaign work",
    body:
      "Getting found, then getting chosen. Technical SEO, local search, and paid campaigns measured on enquiries rather than impressions.",
    examples: [
      "Technical and content SEO",
      "Google Business Profile for local search",
      "Google and Meta ad campaigns",
      "Campaign landing pages",
    ],
  },
  {
    icon: Palette,
    title: "Redesigns & rescues",
    body:
      "A site that looks dated, loads slowly, or was abandoned by whoever built it. We audit what you have, keep what already ranks, and rebuild the rest.",
    examples: [
      "Redesigns that keep search rankings",
      "Migration off a locked-in builder",
      "Speed and Core Web Vitals work",
      "Taking over an abandoned project",
    ],
  },
];

/* The selected-work shelf.

   TODO: add a row per project you want to show publicly:

     { name: "Ravi Traders", type: "E-commerce storefront", industry: "Rice brands",
       body: "One line on what the build had to solve.", url: "https://…" }

   Ask the client before putting their name on this page. While the array is
   empty the whole section stays hidden, so nothing half-finished ships. */
const PROJECTS = [];

const PHASES = [
  {
    step: "Discover",
    body:
      "A call about the business, not the technology. What is broken, what it costs you, who your customer is and how they decide. We leave with enough to write a scope.",
  },
  {
    step: "Design",
    body:
      "Wireframes first, then real screens. You see them as clickable links, not as a PDF, and your feedback goes into the next round before anything gets built.",
  },
  {
    step: "Build",
    body:
      "Weekly progress on a staging link you can open any time. You watch it come together instead of waiting for one big reveal at the end.",
  },
  {
    step: "Launch",
    body:
      "Testing on real devices, speed work, SEO checks, then go-live. We hand over every account, record a walkthrough, and train your team the same week.",
  },
  {
    step: "Grow",
    body:
      "Thirty days of support included. After that, a care plan or a phone call whenever something comes up — and the analytics to decide what to build next.",
  },
];

const ALWAYS_INCLUDED = [
  "Mobile-first, tested on real Android and iOS devices",
  "Core Web Vitals checked and fixed before launch",
  "On-page SEO structure, not bolted on afterwards",
  "Analytics and enquiry tracking wired in from day one",
  "Accessible markup — keyboard, contrast and screen readers",
  "Documentation and a recorded walkthrough on handover",
  "Every account and credential transferred to you",
  "30 days of post-launch support, included",
];

/* ------------------------------------------------------------------ */
/*  Selected work                                                      */
/* ------------------------------------------------------------------ */

function SelectedWork() {
  if (PROJECTS.length === 0) return null;

  return (
    <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Selected work</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
          A few we can show you
        </h2>

        <div className="mt-12 flex flex-col">
          {PROJECTS.map((project, index) => (
            <article
              key={project.name}
              className="grid gap-6 border-t border-[#17171A]/10 py-10 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="font-['Space_Grotesk'] text-sm font-bold tracking-widest text-[#6E6E78]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-semibold text-[#17171A] sm:text-2xl">
                  {project.name}
                </h3>
                <p className="mt-2 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#D92D20]">
                  {project.type}
                </p>
                {project.industry && (
                  <p className="mt-1 font-['IBM_Plex_Sans'] text-sm text-[#5C5C63]">
                    {project.industry}
                  </p>
                )}
              </div>

              <div className="md:col-span-8">
                <p className="max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63]">
                  {project.body}
                </p>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`ch-btn mt-5 inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-5 py-2.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
                  >
                    Visit the site
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Work() {
  usePageMeta({
    title: "Work — Nexora Technologies, Chennai",
    description:
      "Websites, apps and web applications Nexora Technologies has delivered for businesses in Chennai and across India.",
    path: "/work",
  });

  return (
    <SiteShell>
      {/* Same top padding as the landing hero: the sticky h-20 header already
         puts 5rem of air over the eyebrow, so a large pt stacked on top of it
         opened a gap before the page even started. */}
      <section className="bg-[#FAFAFA] px-5 pb-8 pt-8 sm:px-8 sm:pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>Work · Chennai, India</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-5xl">
              What we <span className="text-[#D92D20]">actually build</span>
            </h1>
            <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
              Eight kinds of project make up almost everything we take on. If yours is not
              on this list, say so on a call — we will tell you honestly whether it is
              something we should be building for you.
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

          {/* Project-types artwork sits beside the copy on desktop. */}
          <div data-ch-text className="ch-hero-art-stage lg:col-span-5">
            <img
              src={workArt}
              alt="Illustration of the kinds of projects Nexora builds"
              className="w-full rounded-3xl object-cover shadow-[0_24px_60px_-30px_rgba(23,23,26,0.35)]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_TYPES.map((type) => {
            const Icon = type.icon;
            return (
              <article
                key={type.title}
                className="group flex flex-col rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#D92D20] hover:bg-[#D92D20]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D92D20]/15 text-[#D92D20] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <h2 className="mt-5 font-['Space_Grotesk'] text-lg font-semibold leading-tight text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  {type.title}
                </h2>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {type.body}
                </p>

                <ul className="mt-5 flex flex-col gap-2 border-t border-[#17171A]/10 pt-4 transition-colors duration-300 group-hover:border-white/30">
                  {type.examples.map((example) => (
                    <li
                      key={example}
                      className="flex items-start gap-2 font-['IBM_Plex_Sans'] text-xs leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D92D20] transition-colors duration-300 group-hover:bg-white"
                        aria-hidden="true"
                      />
                      {example}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
      <ProductCards />
      <SelectedWork />

      <section className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="red">How a project runs</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Five phases, and you see every one
          </h2>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PHASES.map((phase, index) => (
              <li
                key={phase.step}
                className="group rounded-3xl border border-white/20 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-white hover:bg-[#D92D20]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D92D20] font-['Space_Grotesk'] text-sm font-bold text-[#FAFAFA] transition-colors duration-300 group-hover:bg-white group-hover:text-[#D92D20]">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  {phase.step}
                </h3>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {phase.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>In every build</Eyebrow>
            <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
              Eight things we never quote as extras
            </h2>
            <p className="mt-5 max-w-md font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63]">
              These are not upsells on a proposal. They are the floor — every project
              ships with all eight, whatever it cost.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ALWAYS_INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-[#17171A]/10 bg-[#FAFAFA] p-4 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[#17171A]/10 bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#17171A] sm:text-3xl">
              Have something like this in mind?
            </h2>
            <p className="mt-3 max-w-xl font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
              Tell us what it has to do and who it is for. You get a written scope, a
              fixed price per phase and a date — before anyone starts building.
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
              to="/services"
              className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:bg-[#D92D20] hover:text-white ${FOCUS}`}
            >
              Services and pricing
            </Link>
          </div>
        </div> 
      </section>
    </SiteShell>
  );
}
