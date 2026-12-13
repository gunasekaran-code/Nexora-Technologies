import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Award,
  Send,
  Globe,
  Layers,
  Smartphone,
  Megaphone,
} from "lucide-react";
import { Link } from "react-router-dom";
import internshipArt from "../images/INTERNSHIPS.webp";

import {
  SiteShell,
  Eyebrow,
  FOCUS,
  WEB3FORMS_KEY,
  ENQUIRY_INBOX,
} from "./NexoraTechnologiesLanding.jsx";
import { usePageMeta } from "./seo.jsx";
import {
  ResumeField,
  resumeProblem,
  openWhatsAppDraft,
  submitApplication,
  useFormSteps,
  StepProgress,
  StepNav,
} from "./applications.jsx";
import { PHONE_LENGTH, handlePhoneChange } from "./phone.js";
import { formatPhone } from "./emailFormat.js";

/* ------------------------------------------------------------------ */
/*  Content — replace the tracks and dates with your real programme    */
/* ------------------------------------------------------------------ */

const TRACKS = [
  {
    id: "web-development",
    title: "Web Development",
    icon: Globe,
    duration: "1–3 months",
    mode: "Chennai · On-site",
    body:
      "Build real client pages in React and Tailwind. You start on components in week one and your work is on a live site before you finish.",
    learn: ["React", "JavaScript", "Tailwind CSS", "Git & GitHub", "Responsive layout"],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    icon: Layers,
    duration: "1–3 months",
    mode: "Chennai · On-site",
    body:
      "Wireframe, prototype and hand over screens a developer can build from. You sit with the build team, so you see what happens to your files.",
    learn: ["Figma", "Wireframing", "Design systems", "Prototyping", "Developer handover"],
  },
  {
    id: "flutter-development",
    title: "Flutter / Mobile",
    icon: Smartphone,
    duration: "2–3 months",
    mode: "Chennai · On-site",
    body:
      "Ship screens in a Flutter app that runs on Android and iOS from one codebase. State handling, API calls and store-ready builds.",
    learn: ["Flutter", "Dart", "REST APIs", "State management", "Play Store builds"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: Megaphone,
    duration: "1–3 months",
    mode: "Chennai · On-site",
    body:
      "Run search, ads and social on live client accounts under supervision, and learn to report on enquiries rather than impressions.",
    learn: ["SEO", "Google Ads", "Meta Ads", "Analytics", "Content writing"],
  },
];

const WHAT_YOU_GET = [
  {
    title: "Live client work",
    body:
      "Not a practice project nobody sees. You work on builds that go to real customers, with your name in the credits.",
  },
  {
    title: "A mentor, not a manager",
    body:
      "One person on the team owns your progress. Weekly reviews of your actual work, in person, with specifics.",
  },
  {
    title: "Certificate on completion",
    body:
      "A signed completion certificate and a letter of recommendation for interns who finish the full term.",
  },
  {
    title: "First look at openings",
    body:
      "We hire from our interns before we post a role. Several of the team started exactly this way.",
  },
];

const STEPS = [
  {
    step: "Apply",
    body: "Send the form below with a portfolio, GitHub or LinkedIn link. A college project counts.",
  },
  {
    step: "Short call",
    body: "A 20-minute call about what you have built and what you want to learn. No aptitude test.",
  },
  {
    step: "Small task",
    body: "One take-home task in your track, sized for a couple of hours. We give written feedback either way.",
  },
  {
    step: "Start",
    body: "Offer letter, start date and a mentor assigned before your first day.",
  },
];

const ELIGIBILITY = [
  "Final-year students and recent graduates in any stream — we look at what you have built, not your marks.",
  "Basic familiarity with your track: some HTML/CSS/JS, a Figma file, or a campaign you have run.",
  "Able to be in Chennai on-site for the duration of the programme.",
  "Minimum commitment of one month, full-time hours.",
];

const EMPTY_APPLICATION = {
  name: "",
  email: "",
  phone: "",
  track: "",
  college: "",
  duration: "",
  portfolio: "",
  message: "",
};

/* ------------------------------------------------------------------ */
/*  Tracks                                                             */
/* ------------------------------------------------------------------ */

function Tracks() {
  return (
    <section id="tracks" className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Tracks</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
          {TRACKS.length} tracks, one intake at a time
        </h2>
        <p className="mt-5 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63]">
          We take a handful of interns per track so each one gets a mentor and real work.
          Pick the track closest to what you want to do next — you can say so on the form
          if you are between two.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <article
                key={track.id}
                className="group flex flex-col rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#D92D20] hover:bg-[#D92D20]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D92D20]/15 text-[#D92D20] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <h3 className="mt-5 font-['Space_Grotesk'] text-xl font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
                  {track.title}
                </h3>

                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-['IBM_Plex_Sans'] text-sm text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-[#D92D20] transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                    {track.duration}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#D92D20] transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                    {track.mode}
                  </li>
                </ul>

                <p className="mt-4 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {track.body}
                </p>

                <p className="mt-5 font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.15em] text-[#D92D20] transition-colors duration-300 group-hover:text-white">
                  What you will pick up
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {track.learn.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[#D92D20]/25 bg-[#D92D20]/5 px-3 py-1.5 font-['IBM_Plex_Sans'] text-xs font-medium text-[#5C5C63] transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white/15 group-hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <a
                  href="#apply-internship"
                  className={`ch-btn mt-6 inline-flex items-center gap-2 self-start rounded-full border border-[#17171A]/25 px-5 py-2.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
                >
                  Apply for this track
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Apply                                                              */
/* ------------------------------------------------------------------ */

/* The draft the applicant sends from their own WhatsApp. The resume is not in
   it -- a wa.me link carries text only -- so the message names the file and
   the email carries it. */
function applicationText(form, resume) {
  return [
    "New internship application from the Nexora Technologies website",
    "",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email}`,
    `Track: ${form.track}`,
    `Duration: ${form.duration}`,
    `College: ${form.college}`,
    `Portfolio: ${form.portfolio}`,
    resume ? `Resume: ${resume.name} (sent to your email)` : null,
    "",
    "About me:",
    form.message,
  ];
}

/* The form runs as three short steps -- see useFormSteps in applications.jsx. */
const APPLY_STEPS = [
  { title: "About you", hint: "Who you are and how to reach you." },
  { title: "Your internship", hint: "The track you want and when you can start." },
  { title: "Your work", hint: "Something you have built, and what you want to learn." },
];

function ApplyInternship() {
  const [form, setForm] = useState(EMPTY_APPLICATION);
  const [resume, setResume] = useState(null);
  const [resumeError, setResumeError] = useState("");
  /* "idle" | "sending" | "sent" | "error" */
  const [status, setStatus] = useState("idle");
  /* The file input keeps its own value, so clearing state is not enough --
     without this the same file cannot be picked again after a reset. */
  const resumeInput = useRef(null);
  const { step, lastStep, formRef, stepRef, stepIsValid, goToStep, nextStep, reset } =
    useFormSteps(APPLY_STEPS.length);

  const update = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
    if (status !== "sending") setStatus("idle");
  };

  const updatePhone = (event) => {
    handlePhoneChange(event, (phone) =>
      setForm((previous) => ({ ...previous, phone })),
    );
    if (status !== "sending") setStatus("idle");
  };

  const clearResume = () => {
    setResume(null);
    setResumeError("");
    if (resumeInput.current) resumeInput.current.value = "";
  };

  const selectResume = (file) => {
    if (!file) {
      clearResume();
      return;
    }
    const problem = resumeProblem(file);
    setResumeError(problem || "");
    setResume(problem ? null : file);
    if (problem && resumeInput.current) resumeInput.current.value = "";
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    /* Enter in a field on an earlier step moves on rather than sending. */
    if (step < lastStep) {
      nextStep();
      return;
    }
    if (!stepIsValid(step) || !event.currentTarget.reportValidity()) return;
    /* A bad file blocks the send; no file at all does not -- the resume is
       optional here, because the portfolio link is already required. */
    if (resumeError) return;

    const application = { ...form };
    const attachment = resume;

    /* Opened synchronously, while the click's user gesture is still live -- a
       window.open() after an await counts as an unprompted popup and is blocked. */
    openWhatsAppDraft(applicationText(application, attachment));

    setStatus("sending");

    if (!WEB3FORMS_KEY) {
      console.error(
        "VITE_WEB3FORMS_KEY is not set, so the application was not sent. Add your key from web3forms.com to frontend/.env and restart the dev server.",
      );
      setStatus("error");
      return;
    }

    try {
      await submitApplication({
        subject: `New internship application · ${application.track || "General"} · ${application.name}`,
        replyTo: application.email,
        fields: [
          { label: "Full name", value: application.name },
          { label: "Email", value: application.email },
          { label: "Phone / WhatsApp", value: formatPhone(application.phone) },
          { label: "Track", value: application.track },
          { label: "College & course", value: application.college },
          { label: "Can commit for", value: application.duration },
          { label: "Portfolio / GitHub / LinkedIn", value: application.portfolio },
          { label: "Resume", value: attachment ? `Attached (${attachment.name})` : "Not attached" },
          { label: "What they have built / want to learn", value: application.message },
        ],
        resume: attachment,
      });
      setStatus("sent");
      setForm(EMPTY_APPLICATION);
      clearResume();
      reset();
    } catch (error) {
      console.error("Internship application failed:", error);
      setStatus("error");
    }
  };

  const fieldClass = `w-full rounded-xl border border-[#17171A]/15 bg-white px-4 py-3 font-['IBM_Plex_Sans'] text-sm text-[#17171A] shadow-[0_1px_2px_rgba(23, 23, 26,0.04)] outline-none transition-[border-color,box-shadow] placeholder:text-[#5C5C63]/60 hover:border-[#17171A]/30 focus:border-[#D92D20] focus:ring-4 focus:ring-[#D92D20]/15 ${FOCUS}`;
  const labelClass = "mb-2 block font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.12em] text-[#17171A]/80";

  return (
    <section id="apply-internship" className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticks beside the form on desktop, so this side never runs empty
            while someone works through the steps. */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <p className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
            Apply
          </p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Apply for an internship
          </h2>
          <p className="mt-6 max-w-md font-['IBM_Plex_Sans'] text-base leading-relaxed text-white/90">
            A college project, a half-finished side build or a campaign you ran for a
            friend's shop tells us more than a CV does. Send whatever you have — we read
            every application ourselves and reply either way.
          </p>

          <p className="mt-8 font-['IBM_Plex_Sans'] text-sm font-semibold uppercase tracking-[0.15em] text-white/85">
            Who we take
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {ELIGIBILITY.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-['IBM_Plex_Sans'] text-sm leading-relaxed text-white"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="scroll-mt-28 rounded-4xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 shadow-[0_18px_50px_rgba(23, 23, 26,0.12)] sm:p-8"
          >
            <div className="mb-8 border-b border-[#17171A]/10 pb-6">
              <p className="font-['IBM_Plex_Sans'] text-xs font-bold uppercase tracking-[0.18em] text-[#D92D20]">
                Start here
              </p>
              <h3 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#17171A]">
                Tell us about yourself
              </h3>
              <p className="mt-2 max-w-lg font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
                Share a little about your work so we can place you with the right mentor.
              </p>
            </div>
            <StepProgress steps={APPLY_STEPS} step={step} onJump={goToStep} />

            {/* Step 1 -- About you */}
            <fieldset
              ref={stepRef(0)}
              hidden={step !== 0}
              className="ch-form-step grid gap-5 sm:grid-cols-2"
            >
              <legend className="sr-only">{APPLY_STEPS[0].title}</legend>
              <p className="font-['IBM_Plex_Sans'] text-sm text-[#5C5C63] sm:col-span-2">{APPLY_STEPS[0].hint}</p>
              <div>
                <label className={labelClass} htmlFor="intern-name">
                  Name
                </label>
                <input
                  id="intern-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="intern-phone">
                  Phone
                </label>
                <input
                  id="intern-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  maxLength={PHONE_LENGTH}
                  value={form.phone}
                  onChange={updatePhone}
                  placeholder="9876543210"
                  className={fieldClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="intern-email">
                  Email
                </label>
                <input
                  id="intern-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </div>
            </fieldset>

            {/* Step 2 -- Your internship */}
            <fieldset
              ref={stepRef(1)}
              hidden={step !== 1}
              className="ch-form-step grid gap-5 sm:grid-cols-2"
            >
              <legend className="sr-only">{APPLY_STEPS[1].title}</legend>
              <p className="font-['IBM_Plex_Sans'] text-sm text-[#5C5C63] sm:col-span-2">{APPLY_STEPS[1].hint}</p>
              <div>
                <label className={labelClass} htmlFor="intern-track">
                  Track
                </label>
                <select
                  id="intern-track"
                  name="track"
                  required
                  value={form.track}
                  onChange={update("track")}
                  className={fieldClass}
                >
                  <option value="">Select a track</option>
                  {TRACKS.map((track) => (
                    <option key={track.id} value={track.title}>
                      {track.title}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>

              <div>
                <label className={labelClass} htmlFor="intern-duration">
                  How long can you commit?
                </label>
                <select
                  id="intern-duration"
                  name="duration"
                  required
                  value={form.duration}
                  onChange={update("duration")}
                  className={fieldClass}
                >
                  <option value="">Select a duration</option>
                  <option value="1 month">1 month</option>
                  <option value="2 months">2 months</option>
                  <option value="3 months">3 months</option>
                  <option value="More than 3 months">More than 3 months</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="intern-college">
                  College and course
                </label>
                <input
                  id="intern-college"
                  name="college"
                  type="text"
                  required
                  value={form.college}
                  onChange={update("college")}
                  placeholder="e.g. Anna University — B.E. CSE, final year"
                  className={fieldClass}
                />
              </div>
            </fieldset>

            {/* Step 3 -- Your work */}
            <fieldset
              ref={stepRef(2)}
              hidden={step !== 2}
              className="ch-form-step grid gap-5 sm:grid-cols-2"
            >
              <legend className="sr-only">{APPLY_STEPS[2].title}</legend>
              <p className="font-['IBM_Plex_Sans'] text-sm text-[#5C5C63] sm:col-span-2">{APPLY_STEPS[2].hint}</p>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="intern-portfolio">
                  Portfolio, GitHub or LinkedIn link
                </label>
                <input
                  id="intern-portfolio"
                  name="portfolio"
                  type="url"
                  required
                  value={form.portfolio}
                  onChange={update("portfolio")}
                  placeholder="https://"
                  className={fieldClass}
                />
              </div>

              <div className="sm:col-span-2">
                <ResumeField
                  id="intern-resume"
                  file={resume}
                  error={resumeError}
                  optional
                  inputRef={resumeInput}
                  onSelect={selectResume}
                  onClear={clearResume}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="intern-message">
                  What have you built, and what do you want to learn here?
                </label>
                <textarea
                  id="intern-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={update("message")}
                  placeholder="A few lines about a project you finished and what you want to work on next."
                  className={`${fieldClass} resize-y`}
                />
              </div>
            </fieldset>

            <StepNav
              steps={APPLY_STEPS}
              step={step}
              lastStep={lastStep}
              onBack={() => goToStep(step - 1)}
              onNext={nextStep}
              sending={status === "sending"}
            />

            <p role="status" aria-live="polite" className="mt-4 min-h-6">
              {status === "sent" && (
                <span className="inline-flex items-center gap-2 font-['IBM_Plex_Sans'] text-sm font-medium text-[#17171A]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Thanks — your application is in our inbox, and a WhatsApp draft is
                  waiting in the new tab. We reply either way, usually within a week.
                </span>
              )}
              {status === "error" && (
                <span className="font-['IBM_Plex_Sans'] text-sm font-medium text-[#8C1D18]">
                  We could not send that application. Please finish the WhatsApp message
                  in the new tab, or email it to{" "}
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
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Internships() {
  usePageMeta({
    title: "Internships — Nexora Technologies, Chennai",
    description:
      "Internships at Nexora Technologies in Chennai for students in web development, mobile apps and digital marketing. Learn on live client work.",
    path: "/internships",
  });

  return (
    <SiteShell>
      {/* Same top padding as the landing hero: the sticky h-20 header already
         puts 5rem of air over the eyebrow, so a large pt stacked on top of it
         opened a gap before the page even started. */}
      <section className="bg-[#FAFAFA] px-5 pb-8 pt-8 sm:px-8 sm:pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>Internships · Chennai, India</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-5xl">
              Learn by shipping <span className="text-[#D92D20]">real work</span>
            </h1>
            <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
              Our internships are not observation posts. You get a mentor, a track and live
              client work from the first week — and a completion certificate plus a
              recommendation letter at the end of it.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#tracks"
                className={`ch-btn inline-flex items-center gap-2 rounded-full bg-[#D92D20] px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#17171A] hover:text-[#FAFAFA] ${FOCUS}`}
              >
                See the tracks
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#apply-internship"
                className={`ch-btn inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
              >
                Apply now
              </a>
            </div>
          </div>

          {/* Internship artwork sits beside the copy on desktop. */}
          <div data-ch-text className="ch-hero-art-stage lg:col-span-5">
            <img
              src={internshipArt}
              alt="Nexora internship with hands-on mentoring and project work"
              className="w-full rounded-3xl object-cover shadow-[0_24px_60px_-30px_rgba(23,23,26,0.35)]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <Tracks />

      <section className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="red">What you get</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            More than a certificate — but yes, that too
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_YOU_GET.map((item) => (
              <article
                key={item.title}
                className="group rounded-3xl border border-white/20 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-white hover:bg-[#D92D20]"
              >
                <Award className="h-5 w-5 text-[#D92D20] transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-semibold text-[#17171A] transition-colors duration-300 group-hover:text-white">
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

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
            Four steps, about two weeks
          </h2>

          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {STEPS.map((phase, index) => (
              <li
                key={phase.step}
                className="group rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#D92D20] hover:bg-[#D92D20]"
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

      <ApplyInternship />

      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#17171A] sm:text-3xl">
              Past the intern stage?
            </h2>
            <p className="mt-3 max-w-xl font-['IBM_Plex_Sans'] text-sm leading-relaxed text-[#5C5C63]">
              If you already have a year or two behind you, the full-time openings are on
              the careers page instead.
            </p>
          </div>

          <Link
            to="/careers"
            className={`ch-btn ch-btn-3d inline-flex items-center gap-2 rounded-full bg-[#D92D20] px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-white hover:text-white ${FOCUS}`}
          >
            View open roles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
