import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

import { Eyebrow, FOCUS } from "./NexoraTechnologiesLanding.jsx";
import { Reveal } from "./motion.jsx";
import { PRODUCTS } from "./products.js";

export default function ProductCards() {
  return (
    <section className="border-t border-[#17171A]/10 bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Our HRMS products</Eyebrow>
        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#17171A] sm:text-4xl">
            Tickin Book &amp; Tickin Pro — built for{" "}
            <span className="text-[#D92D20]">real attendance &amp; payroll</span>
          </h2>
          <p className="max-w-md font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
            Choose browser-based manual check-in or automated Google ML Kit face recognition.
            Click either product to see full workflows, features and screens.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PRODUCTS.map(({ slug, name, type, summary, image, imageAlt, cardPoints, icon: Icon }, index) => (
            <Reveal key={slug} index={index} className="h-full">
              <Link
                to={`/work/${slug}`}
                className={`group flex h-full flex-col rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#D92D20] hover:bg-[#D92D20] sm:p-8 ${FOCUS}`}
              >
                <img
                  src={image}
                  alt={imageAlt || name}
                  loading="lazy"
                  decoding="async"
                  className="mb-6 aspect-[16/9] w-full rounded-2xl object-cover"
                />

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D92D20]/15 text-[#D92D20] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.16em] text-[#D92D20] transition-colors duration-300 group-hover:text-white/85">
                      {type}
                    </p>
                    <h3 className="mt-0.5 font-['Space_Grotesk'] text-2xl font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                      {name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {summary}
                </p>

                {cardPoints?.length > 0 && (
                  <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-[#17171A]/10 pt-5 transition-colors duration-300 group-hover:border-white/30">
                    {cardPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-['IBM_Plex_Sans'] text-xs leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20] transition-colors duration-300 group-hover:text-white"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                <span className="mt-6 inline-flex items-center gap-2 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  View full details
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
