import React, { useEffect } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import { SiteShell, Eyebrow, FOCUS } from "./NexoraTechnologiesLanding.jsx";
import { Reveal } from "./motion.jsx";
import { usePageMeta } from "./seo.jsx";
import { PRODUCTS } from "./products.js";

export default function ProductDetail() {
  const { slug } = useParams();

  useEffect(() => window.scrollTo(0, 0), [slug]);

  if (slug === "tickin-pro-terminal") {
    return <Navigate to="/work/tickin-pro" replace />;
  }

  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return <Navigate to="/work" replace />;
  return <ProductView product={product} />;
}

function ProductView({ product }) {
  const {
    slug,
    name,
    type,
    intro,
    stepsHeading = "How it works",
    steps,
    features,
    platforms = [],
    image,
    imageAlt,
    highlights,
    audience,
    faqs,
    points = [],
    specs = [],
    icon: Icon,
  } = product;
  const others = PRODUCTS.filter((p) => p.slug !== slug);

  usePageMeta({
    title: `${name} — Nexora Technologies`,
    description: intro,
    path: `/work/${slug}`,
  });

  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-[#FAFAFA] px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>{type}</Eyebrow>
            <h1 className="mt-4 flex items-center gap-4 font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-5xl">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D92D20]/15 text-[#D92D20]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              {name}
            </h1>
            <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
              {intro}
            </p>

            {points.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {points.map((point) => (
                  <li
                    key={point}
                    className="rounded-full border border-[#D92D20]/30 bg-[#D92D20]/10 px-4 py-2 font-['IBM_Plex_Sans'] text-xs font-semibold text-[#D92D20] sm:text-sm"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {specs.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#17171A]/10 pt-6 sm:grid-cols-4">
                {specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="font-['IBM_Plex_Sans'] text-xs uppercase tracking-[0.14em] text-[#5C5C63]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 font-['Space_Grotesk'] text-lg font-bold text-[#17171A]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/#contact"
                className={`ch-btn ch-btn-3d inline-flex items-center gap-2 rounded-full bg-[#D92D20] px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-white hover:text-white ${FOCUS}`}
              >
                Request a demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/work"
                className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to work
              </Link>
            </div>
          </div>

          <div data-ch-text className="ch-hero-art-stage lg:col-span-5">
            <img
              src={image}
              alt={imageAlt || name}
              loading="eager"
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_24px_60px_-30px_rgba(23,23,26,0.35)]"
            />
          </div>
        </div>
      </section>

      {/* Deep-dive highlights */}
      <section className="border-t border-[#17171A]/10 bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 lg:gap-20">
          {highlights.map(([src, title, body, bulletPoints], i) => (
            <div key={title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <img
                src={src}
                alt={title}
                loading="lazy"
                decoding="async"
                className={`aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_24px_60px_-30px_rgba(23,23,26,0.28)] ${
                  i % 2 ? "lg:order-2" : ""
                }`}
              />
              <div>
                <span className="font-['Space_Grotesk'] text-sm font-bold tracking-widest text-[#D92D20]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-4 font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63]">
                  {body}
                </p>
                <ul className="mt-5 flex flex-col gap-3">
                  {bulletPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="red">How it works</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            {stepsHeading}
          </h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, body], i) => (
              <li
                key={title}
                className="group rounded-3xl border border-white/20 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-white hover:bg-[#D92D20]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D92D20] font-['Space_Grotesk'] text-sm font-bold text-[#FAFAFA] transition-colors duration-300 group-hover:bg-white group-hover:text-[#D92D20]">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  {title}
                </h3>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Modules, apps & FAQ */}
      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          {platforms.length > 0 && (
            <div className="mb-16">
              <Eyebrow>Two sides of one system</Eyebrow>
              <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
                How the app and web HRMS work together
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {platforms.map((platform, idx) => (
                  <Reveal key={platform.title} index={idx} className="h-full">
                    <article className="flex h-full flex-col rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 sm:p-8">
                      <p className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.16em] text-[#D92D20]">
                        {platform.subtitle}
                      </p>
                      <h3 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold text-[#17171A]">
                        {platform.title}
                      </h3>
                      <ul className="mt-5 flex flex-col gap-3 border-t border-[#17171A]/10 pt-5">
                        {platform.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <Eyebrow>Modules &amp; features</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
            Everything included out of the box
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([title, items]) => (
              <article
                key={title}
                className="rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#D92D20]"
              >
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#17171A]">
                  {title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <Eyebrow>Who it suits</Eyebrow>
              <ul className="mt-6 flex flex-col gap-3">
                {audience.map((item) => (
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

            <div>
              <Eyebrow>Common questions</Eyebrow>
              <div className="mt-6 flex flex-col gap-3">
                {faqs.map(([q, a]) => (
                  <details
                    key={q}
                    className="rounded-2xl border border-[#17171A]/10 bg-[#FAFAFA] p-4 font-['IBM_Plex_Sans'] text-sm open:border-[#D92D20]"
                  >
                    <summary className={`cursor-pointer font-semibold text-[#17171A] ${FOCUS}`}>
                      {q}
                    </summary>
                    <p className="mt-3 leading-relaxed text-[#5C5C63]">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA & cross-navigation */}
      <section className="border-t border-[#17171A]/10 bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#17171A] sm:text-3xl">
              Want to see {name} in action?
            </h2>
            <p className="mt-3 max-w-xl font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
              Book a quick walkthrough with our Chennai team. We will show you the live workflow
              and set it up around your shifts, leave policies and payroll rules.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/#contact"
              className={`ch-btn ch-btn-3d inline-flex items-center gap-2 rounded-full bg-[#D92D20] px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-white hover:text-white ${FOCUS}`}
            >
              Request a demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {others.map((p) => (
              <Link
                key={p.slug}
                to={`/work/${p.slug}`}
                className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:bg-[#D92D20] hover:text-white ${FOCUS}`}
              >
                Explore {p.name}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ))}
            <Link
              to="/work"
              className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:bg-[#D92D20] hover:text-white ${FOCUS}`}
            >
              Back to work
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
