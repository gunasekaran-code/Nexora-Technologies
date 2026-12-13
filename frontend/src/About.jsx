import React from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import aboutArt from "../images/SERVICES.webp";

import {
  SiteShell,
  Eyebrow,
  FOCUS,
  ENQUIRY_INBOX,
  WHATSAPP_NUMBER,
  WhatsAppIcon,
} from "./NexoraTechnologiesLanding.jsx";
import { usePageMeta } from "./seo.jsx";
import { CountUp } from "./motion.jsx";

/* ------------------------------------------------------------------ */
/*  Content — the studio's own story, kept in one place so the copy    */
/*  can be edited without touching layout.                             */
/* ------------------------------------------------------------------ */

/* The quick-contact rows in the Chennai location card. */
const CONTACT_ACTIONS = [
  {
    icon: WhatsAppIcon,
    label: "Chat on WhatsApp",
    detail: "Usually the fastest reply",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    icon: Phone,
    label: "Call us",
    detail: "+91 99620 89705",
    href: "tel:+919962089705",
  },
  {
    icon: Mail,
    label: "Email us",
    detail: ENQUIRY_INBOX,
    href: `mailto:${ENQUIRY_INBOX}`,
  },
];

const STATS = [
  { value: "50+", label: "Businesses launched" },
  { value: "4–8 wk", label: "Typical turnaround" },
  { value: "10+", label: "People on the team" },
  { value: "97%", label: "Client satisfaction" },
];

const WHAT_WE_DO = [
  {
    title: "Websites that sell",
    body:
      "Marketing sites, catalogues and landing pages built to be found on Google and to turn a visit into an enquiry — not a brochure nobody reads.",
  },
  {
    title: "Mobile apps",
    body:
      "Android and iOS apps from a single Flutter codebase, so you are not paying twice for the same product or waiting twice as long for it.",
  },
  {
    title: "Web applications",
    body:
      "Dashboards, booking systems and internal tools that replace the spreadsheet your business has quietly outgrown.",
  },
  {
    title: "Digital marketing",
    body:
      "Search, ads and social run against enquiries rather than impressions, with a monthly report that says what it actually brought in.",
  },
];

const PRINCIPLES = [
  {
    title: "You talk to the builders",
    body:
      "No account manager relaying messages. The people who scope your project are the people who design it, build it and pick up the phone after launch.",
  },
  {
    title: "Fixed price per phase",
    body:
      "Agreed in writing before work starts. If the scope changes we re-quote that change first — you never find out what it cost after the fact.",
  },
  {
    title: "No lock-in, ever",
    body:
      "You own the code, the hosting and the accounts. We hand over documentation and training on launch day, including the ability to walk away.",
  },
  {
    title: "Shipped beats perfect",
    body:
      "We would rather put a solid build in front of customers in six weeks and improve it than spend six months polishing something nobody has used.",
  },
];

const TIMELINE = [
  {
    step: "Talk",
    body:
      "A call about the business, not the technology. What is broken, what it is costing you, and whether we are the right people to fix it.",
  },
  {
    step: "Scope & quote",
    body:
      "A written scope with a fixed price per phase and a delivery date. You approve it before anyone opens an editor.",
  },
  {
    step: "Design & build",
    body:
      "You see progress weekly, on a real link you can click — not a status email. Feedback goes into the next week's work.",
  },
  {
    step: "Launch & hand over",
    body:
      "We ship it, train your team, hand over every account, and stay reachable afterwards. Support is a phone call, not a ticket queue.",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function About() {
  usePageMeta({
    title: "About us — Nexora Technologies, Chennai",
    description:
      "A web and app studio in Chennai building websites, mobile apps and web applications for businesses across India. How we work, and what you get.",
    path: "/about",
  });

  return (
    <SiteShell>
      {/* Same top padding as the landing hero: the sticky h-20 header already
         puts 5rem of air over the eyebrow, so a large pt stacked on top of it
         opened a gap before the page even started. */}
      <section className="bg-[#FAFAFA] px-5 pb-8 pt-8 sm:px-8 sm:pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>About us · Chennai, India</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-5xl">
              A small studio that <span className="text-[#D92D20]">ships</span>
            </h1>
            <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
              Nexora Technologies is a web and app studio in Chennai. We build websites, mobile
              apps and web applications for businesses across India — most of them
              businesses that had been putting the job off for years because every quote
              came back vague, expensive, or both.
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

          {/* Studio and service artwork sits beside the copy on desktop. */}
          <div data-ch-text className="lg:col-span-5">
            <img
              src={aboutArt}
              alt="Nexora Technologies team discussing its digital services"
              className="w-full rounded-3xl object-cover shadow-[0_24px_60px_-30px_rgba(23,23,26,0.35)]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
              Started because good work was hard to buy
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63]">
              Every business we spoke to had the same story. Someone had promised them a
              website, taken an advance, and gone quiet. Or they had one — slow,
              unfindable on Google, impossible to edit without paying the person who
              built it.
            </p>
            <p className="font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63]">
              So we built the studio we would have wanted to hire: a fixed price agreed up
              front, a date we hold ourselves to, and a handover that leaves you owning
              everything. No retainer you cannot leave, no platform you cannot export from.
            </p>
            <p className="font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63]">
              Today we are a small team in Chennai working with e-commerce brands,
              real-estate firms, automotive dealers, rice brands, construction and interior
              studios, and appliance retailers — across India and beyond it.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="red">What we do</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Four things, done properly
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {WHAT_WE_DO.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/20 bg-[#FAFAFA] p-6 transition-colors hover:border-white"
              >
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#17171A]">
                  {item.title}
                </h3>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <Link
            to="/services"
            className={`ch-btn ch-btn-on-red ch-btn-3d ch-btn-light mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
          >
            See services and pricing
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>What we stand for</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
            Four promises we do not bend
          </h2>

          <div className="mt-12 flex flex-col">
            {PRINCIPLES.map((principle, index) => (
              <article
                key={principle.title}
                className="grid gap-4 border-t border-[#17171A]/10 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <span className="font-['Space_Grotesk'] text-sm font-bold tracking-widest text-[#6E6E78]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-['Space_Grotesk'] text-xl font-semibold text-[#17171A]">
                    {principle.title}
                  </h3>
                </div>
                <p className="max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] md:col-span-8">
                  {principle.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="red">How a project runs</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            From first call to handover
          </h2>

          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {TIMELINE.map((phase, index) => (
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

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#17171A] sm:text-3xl">
              Based in Chennai, working across India
            </h2>
            <p className="mt-4 max-w-xl font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
              Most of our clients have never visited the office — the work runs over calls,
              shared links and WhatsApp. If you are nearby, come and see us. If not, the
              first call tells you everything the office would.
            </p>

            <ul className="mt-8 flex flex-col gap-3 font-['IBM_Plex_Sans'] text-sm text-[#17171A]">
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#D92D20]" aria-hidden="true" />
                No 26, Velachery Main Road, Pallikaranai, Chennai 600100
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D92D20]" aria-hidden="true" />
                <a href={`mailto:${ENQUIRY_INBOX}`} className={`rounded hover:text-[#D92D20] ${FOCUS}`}>
                  {ENQUIRY_INBOX}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D92D20]" aria-hidden="true" />
                Mon–Sat, 09:30am–06:30pm IST
              </li>
            </ul>
          </div>

          {/* A contact card rather than a lone button: the quickest ways to
              reach the studio, then the 3D call to action. */}
          <div className="lg:col-span-5 lg:self-center">
            <div className="rounded-3xl border border-[#17171A]/10 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(23,23,26,0.35)] sm:p-8">
              <Eyebrow>Talk to us</Eyebrow>
              <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-bold tracking-tight text-[#17171A]">
                Prefer to talk first?
              </h3>
              <p className="mt-2 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
                Pick whichever is easiest — a message, a call or an email.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {CONTACT_ACTIONS.map(({ icon: Icon, label, detail, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={`group flex items-center gap-4 rounded-2xl border border-[#17171A]/10 bg-[#FAFAFA] px-4 py-3 transition-colors duration-300 hover:border-[#D92D20] hover:bg-[#D92D20] ${FOCUS}`}
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D92D20]/10 text-[#D92D20] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                        {label}
                      </span>
                      <span className="block truncate font-['IBM_Plex_Sans'] text-xs text-[#5C5C63] transition-colors duration-300 group-hover:text-white/85">
                        {detail}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#5C5C63] transition-transform group-hover:translate-x-1 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>

              <Link
                to="/#contact"
                className={`ch-btn ch-btn-3d mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#D92D20] px-7 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-white hover:text-white ${FOCUS}`}
              >
                Start a project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            {/* <Link
              to="/team"
              className={`inline-flex items-center gap-2 rounded-full border border-[#FAFAFA]/30 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#FF6B5A] hover:text-[#FF6B5A] ${FOCUS}`}
            >
              Meet the team
            </Link> */}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
