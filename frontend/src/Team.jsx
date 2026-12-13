import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";

import {
  SiteShell,
  Eyebrow,
  FOCUS,
  ENQUIRY_INBOX,
  BrandVisual,
} from "./NexoraTechnologiesLanding.jsx";
import { usePageMeta } from "./seo.jsx";

/* Every picture in frontend/images/team/, scanned at build time -- the same
   way Clients.jsx reads client logos and Services.jsx reads product shots.
   Vite copies, hashes and rewrites each file it finds, which is what a bare
   "../images/x.png" string never does: that is only text to the bundler, so
   it never reaches dist/ and 404s in production.

   This replaced four hand-written imports. Those pointed at files that have
   since been deleted from the repo, and because this page's route is still
   commented out in main.jsx the module is never bundled -- so the build kept
   passing and would have failed the moment anyone switched the route back on.
   A scan cannot fail that way: a name that matches no file simply comes back
   null, and the card falls back to the person's initials. */
const TEAM_PHOTOS = import.meta.glob(
  "../images/team/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

/* Keyed with and without the extension, lower-cased, so "Ak", "ak" and
   "ak.png" all find the same file. */
const TEAM_PHOTOS_BY_NAME = {};

for (const [path, url] of Object.entries(TEAM_PHOTOS)) {
  const file = path.split("/").pop().toLowerCase();

  TEAM_PHOTOS_BY_NAME[file] = url;
  TEAM_PHOTOS_BY_NAME[file.replace(/\.[^.]+$/, "")] = url;
}

/* `photo` is a filename in that folder, not a URL. Only the name matters, so
   "guru-manoj", "guru-manoj.png" and "team/guru-manoj.png" all match. */
function teamPhoto(member) {
  if (!member.photo) return null;

  const wanted = String(member.photo).split("/").pop().toLowerCase();

  return (
    TEAM_PHOTOS_BY_NAME[wanted] ??
    TEAM_PHOTOS_BY_NAME[wanted.replace(/\.[^.]+$/, "")] ??
    null
  );
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

/* `photo` is the filename in frontend/images/team/, without the extension.
   null -- or a name with no matching file -- falls back to initials, so a
   missing picture never leaves a hole in the grid.

   The team cards do not link to personal social-media profiles. */
const TEAM = [
  {
    name: "Guru Manoj R",
    role: "Founder & CEO",
    photo: "guru-manoj",
  },
  {
    name: "Shunmuga Eswari M",
    role: "HR & Marketer",
    photo: null,
  },
  {
    name: "Yuvanthika M",
    role: "Manager & Full Stack Developer",
    photo: null,
  },
  {
    name: "Anantha Kumar G",
    role: "Team Lead & Full Stack Developer",
    photo: "anantha-kumar",
  },
  {
    name: "Krishnan K",
    role: "Designer & Video Editor",
    photo: "krishnan",
  },
  {
    name: "Gunasekaran",
    role: "Flutter Developer",
    photo: "gunasekaran",
  },
  {
    name: "Loka lakshmi",
    role: "Telecaller",
    photo: null,
  },
];

const VALUES = [
  {
    title: "Small team, direct line",
    body:
      "You talk to the people building your project, not to an account manager relaying messages. Fewer handoffs, fewer things lost between them.",
  },
  {
    title: "We say what it costs",
    body:
      "A fixed quote per phase, agreed in writing before work starts. If scope changes, we re-quote that change before anyone touches it.",
  },
  {
    title: "Built to be handed over",
    body:
      "Documentation and training on launch day. No proprietary builder, no lock-in — you own what we build, including the ability to leave.",
  },
];

/* ------------------------------------------------------------------ */
/*  Motion                                                             */
/* ------------------------------------------------------------------ */

/* Every bit of motion on this page is gated on this. The cards are fully
   visible and correctly laid out without it -- the animation only ever adds
   movement on top of a finished layout. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/* Initials stand in wherever a photo is missing, so the grid never shows a
   broken image or an empty hole while the real pictures are being gathered. */
function initialsOf(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */

/* The tilt is driven through CSS custom properties rather than React state:
   a pointermove fires dozens of times a second, and re-rendering on each one
   would drop frames for no visual gain. */
const NEUTRAL = { "--ch-rx": "0deg", "--ch-ry": "0deg", "--ch-mx": "50%", "--ch-my": "50%" };
const MAX_TILT = 10;

function MemberCard({ member, index, motionOk }) {
  /* Resolved, not read straight off the member: `photo` is a filename, and one
     that matches no file comes back null so the card shows initials instead. */
  const photo = teamPhoto(member);

  const cardRef = useRef(null);
  /* Visible from the start when motion is off, so nothing depends on an
     observer that will never run. */
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!motionOk || typeof IntersectionObserver === "undefined") return undefined;

    const node = cardRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [motionOk]);

  const setVars = (vars) => {
    const node = cardRef.current;
    if (!node) return;
    Object.entries(vars).forEach(([key, value]) => node.style.setProperty(key, value));
  };

  const handlePointerMove = (event) => {
    if (!motionOk || event.pointerType === "touch") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    /* 0 at the left/top edge, 1 at the right/bottom. */
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    setVars({
      "--ch-ry": `${(x - 0.5) * 2 * MAX_TILT}deg`,
      /* Inverted: pushing the pointer up should tip the top of the card away. */
      "--ch-rx": `${(0.5 - y) * 2 * MAX_TILT}deg`,
      "--ch-mx": `${x * 100}%`,
      "--ch-my": `${y * 100}%`,
    });
  };

  const handlePointerLeave = () => setVars(NEUTRAL);

  const animating = motionOk && revealed;

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        ...NEUTRAL,
        transform:
          "rotateX(var(--ch-rx)) rotateY(var(--ch-ry)) scale(var(--ch-scale, 1))",
        transformStyle: "preserve-3d",
        /* Stagger down the grid so the row arrives as a sweep, not a flash. */
        animationDelay: `${index * 80}ms`,
      }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-5 shadow-[0_1px_2px_rgba(23, 23, 26,0.04)] transition-[box-shadow,border-color,transform] duration-300 ease-out hover:border-[#D92D20]/60 hover:shadow-[0_30px_60px_-20px_rgba(23, 23, 26,0.35)] hover:[--ch-scale:1.03] ${
        motionOk ? "ch-anim" : ""
      } ${animating ? "ch-card-in" : ""} ${
        motionOk && !revealed ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Light that tracks the pointer across the card. Sits above the photo
          but below the text, and never eats a click. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--ch-mx) var(--ch-my), rgba(217,45,32,0.22), transparent 62%)",
        }}
      />

      {/* translateZ is what makes the tilt read as depth rather than a skew --
          the photo sits forward of the card face, the text further forward. */}
      <div
        style={{ transform: "translateZ(26px)" }}
        className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#3A3A42] to-[#1A1A1D]"
      >
        {photo ? (
          <img
            src={photo}
            alt={member.name}
            loading="lazy"
            decoding="async"
            /* object-top, because these are portrait shots of wildly different
               ratios (9:16 through 1:1) -- centring the crop cuts heads off. */
            className="aspect-4/5 w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex aspect-4/5 w-full items-center justify-center font-['Space_Grotesk'] text-4xl font-bold text-[#FAFAFA]"
          >
            {initialsOf(member.name)}
          </span>
        )}
      </div>

      <div style={{ transform: "translateZ(40px)" }} className="relative z-20 mt-5 flex flex-col">
        <h3 className="font-['Space_Grotesk'] text-lg font-semibold leading-tight text-[#17171A]">
          {member.name}
        </h3>
        <p className="mt-1 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#D92D20]">
          {member.role}
        </p>

        {member.body && (
          <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
            {member.body}
          </p>
        )}

      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Team() {
  const motionOk = !usePrefersReducedMotion();

  usePageMeta({
    title: "Team — Nexora Technologies, Chennai",
    description:
      "The people who build your project at Nexora Technologies — developers, designers and marketers working from Chennai, Tamil Nadu.",
    path: "/team",
  });

  return (
    <SiteShell>
      {/* Same top padding as the landing hero: the sticky h-20 header already
         puts 5rem of air over the eyebrow, so a large pt stacked on top of it
         opened a gap before the page even started. */}
      <section className="bg-[#FAFAFA] px-5 pb-8 pt-8 sm:px-8 sm:pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>Team · Chennai, India</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-5xl">
              The people who <span className="text-[#D92D20]">build your project</span>
            </h1>
            <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
              No layers between you and the work. The same people who scope your project
              design it, build it and hand it over — and they are the ones who pick up the
              phone afterwards.
            </p>
          </div>

          {/* The brand scene, right of the copy on desktop and below it once
             the grid stacks. A size down from the landing page: this hero is
             shorter, and at full size the visual outweighed the headline. */}
          <div className="lg:col-span-5">
            <BrandVisual className="max-w-xs" />
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAFA] px-5 py-12 sm:px-8 sm:py-16">
        {/* The perspective lives on the container, so all seven cards share one
            vanishing point and the grid tilts like a single surface. */}
        <div
          className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: "1200px" }}
        >
          {TEAM.map((member, index) => (
            <MemberCard
              key={member.name}
              member={member}
              index={index}
              motionOk={motionOk}
            />
          ))}
        </div>
      </section>

      <section className="bg-[#D92D20]/8 px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
            Three things we do not compromise on
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6"
              >
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#17171A]">
                  {value.title}
                </h3>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
                  {value.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1D] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
              We are hiring
            </h2>
            <p className="mt-3 max-w-xl font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#D6D6DA]">
              Developers, designers and marketers who want their work in front of real
              customers in weeks. See what is open right now.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/careers"
              className={`ch-btn inline-flex items-center gap-2 rounded-full bg-[#D92D20] px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#FAFAFA] hover:text-[#17171A] ${FOCUS}`}
            >
              View open roles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${ENQUIRY_INBOX}`}
              className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#FAFAFA]/30 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#FF6B5A] hover:text-[#FF6B5A] ${FOCUS}`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email us
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
