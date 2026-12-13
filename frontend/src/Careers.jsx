import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, MapPin, Clock, Send } from "lucide-react";
import careersArt from "../images/Nexora Careers_ Grow and Succeed.webp";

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
/*  Content — the live openings                                        */
/* ------------------------------------------------------------------ */

/* Everything on the page reads from this array: the "N roles open right now"
   heading counts it, the list below renders it, and the application form
   builds its role dropdown from it. Add or remove an entry here and all three
   follow. Emptying it renders "0 roles open right now" over a bare rule --
   if hiring ever stops, that heading needs an empty-state branch first. */
const ROLES = [
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    type: "Full-time",
    location: "Chennai · On-site",
    experience: "1–3 years",
    body:
      "Build client websites and web applications end to end — the React front end, the API behind it and the database under that. You will own features from the scope call to the day they go live, not just the ticket in the middle.",
    skills: ["React", "Node.js", "Laravel / PHP", "MySQL", "REST APIs"],
  },
  {
    id: "flutter-developer",
    title: "Flutter Developer",
    type: "Full-time",
    location: "Chennai · On-site",
    experience: "1–3 years",
    body:
      "Build Android and iOS apps from a single Flutter codebase — customer apps, field-team apps, booking and loyalty. You handle the store submissions too, so you see a release all the way out instead of handing it off at the end.",
    skills: ["Flutter", "Dart", "REST APIs", "Firebase", "Play Store & App Store"],
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    type: "Full-time",
    location: "Chennai · On-site",
    experience: "0–2 years",
    body:
      "Make the work people actually see — social creatives, ad sets, brochures, packaging and pitch decks, for our clients and for us. Good fit if you can take a rough brief and come back with three options rather than one.",
    skills: ["Figma", "Photoshop", "Illustrator", "Brand identity", "Print & social"],
  },
  {
    id: "video-editor",
    title: "Video Editor",
    type: "Full-time",
    location: "Chennai · On-site",
    experience: "0–2 years",
    body:
      "Cut reels, ads and product videos for client campaigns — on location some weeks, at the desk the rest. You will work to a posting calendar, so turnaround matters here as much as polish does.",
    skills: ["Premiere Pro", "After Effects", "Reels & shorts", "Colour & sound", "Motion graphics"],
  },
  {
    id: "digital-marketing-executive",
    title: "Digital Marketing Executive",
    type: "Full-time / Internship",
    location: "Chennai · On-site",
    experience: "0–2 years",
    body:
      "Run search, ads and social for our clients, and report on what actually brought enquiries. Good fit if you like numbers as much as copy and would rather cut a campaign than defend it.",
    skills: ["SEO", "Google Ads", "Meta Ads", "Analytics", "Content writing"],
  },
  {
    id: "telecaller",
    title: "Telecaller",
    type: "Full-time",
    location: "Chennai · On-site",
    experience: "0–2 years",
    body:
      "Call the enquiries that arrive through the site, ads and referrals, work out what the business actually needs, and book the ones worth a scoping call. Tamil and English both, since most first calls start in one and finish in the other.",
    skills: ["Tamil & English", "Lead follow-up", "Appointment setting", "CRM updates", "MS Excel"],
  },
];

const PERKS = [
  "Real projects from week one — no shadowing for months.",
  "Small team, so your work ships and you see it used.",
  "Learning budget for courses and certifications.",
  "Flexible hours around delivery commitments.",
];

const EMPTY_APPLICATION = {
  name: "",
  email: "",
  phone: "",
  role: "",
  portfolio: "",
  message: "",
};  

/* ------------------------------------------------------------------ */
/*  Openings                                                           */
/* ------------------------------------------------------------------ */

function Openings() {
  return (
    <section id="openings" className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Open roles</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-4xl">
          {ROLES.length} {ROLES.length === 1 ? "role" : "roles"} open right now
        </h2>

        <div className="mt-12 flex flex-col gap-6">
          {ROLES.map((role, index) => (
            <article
              key={role.id}
              className="group grid gap-6 rounded-3xl border border-[#17171A]/10 bg-[#FAFAFA] p-6 sm:p-8 md:grid-cols-12 md:gap-8 transition-colors duration-300 hover:border-[#D92D20] hover:bg-[#D92D20]"
            >
              <div className="md:col-span-4">
                <span className="font-['Space_Grotesk'] text-sm font-bold tracking-widest text-[#6E6E78] transition-colors duration-300 group-hover:text-white/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-semibold text-[#17171A] sm:text-2xl transition-colors duration-300 group-hover:text-white">
                  {role.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2 font-['IBM_Plex_Sans'] text-sm text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-[#D92D20] transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                    {role.type} · {role.experience}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#D92D20] transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                    {role.location}
                  </li>
                </ul>
              </div>

              <div className="md:col-span-8">
                <p className="max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] transition-colors duration-300 group-hover:text-white/90">
                  {role.body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {role.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[#D92D20]/25 bg-[#D92D20]/5 px-3 py-1.5 font-['IBM_Plex_Sans'] text-xs font-medium text-[#5C5C63] transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white/15 group-hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
                <a
                  href="#apply"
                  className={`ch-btn mt-6 inline-flex items-center gap-2 rounded-full border border-[#17171A]/25 px-5 py-2.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
                >
                  Apply for this role
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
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
    "New job application from the Nexora Technologies website",
    "",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email}`,
    `Role: ${form.role}`,
    `Portfolio: ${form.portfolio}`,
    resume ? `Resume: ${resume.name} (sent to your email)` : null,
    "",
    "Why this role:",
    form.message,
  ];
}

/* Three short steps instead of one long column -- see useFormSteps. */
const APPLY_STEPS = [
  { title: "About you", hint: "Who you are and how to reach you." },
  { title: "The role", hint: "The opening you want, and where we can see your work." },
  { title: "Resume", hint: "Attach your resume and tell us why this role." },
];

function Apply() {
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

    /* Checked by hand: the input is visually hidden, so a `required` on it
       would leave the browser with no control to point its bubble at. */
    if (!resume) {
      setResumeError("Please attach your resume as a PDF or Word file.");
      resumeInput.current?.focus();
      return;
    }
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
        subject: `New job application · ${application.role || "General"} · ${application.name}`,
        replyTo: application.email,
        fields: [
          { label: "Full name", value: application.name },
          { label: "Email", value: application.email },
          { label: "Phone / WhatsApp", value: formatPhone(application.phone) },
          { label: "Role", value: application.role },
          { label: "Portfolio / GitHub / LinkedIn", value: application.portfolio },
          { label: "Resume", value: attachment ? `Attached (${attachment.name})` : "Not attached" },
          { label: "Message", value: application.message },
        ],
        resume: attachment,
      });
      setStatus("sent");
      setForm(EMPTY_APPLICATION);
      clearResume();
      reset();
    } catch (error) {
      console.error("Application failed:", error);
      setStatus("error");
    }
  };

  const fieldClass = `w-full rounded-xl border border-[#17171A]/20 bg-[#FAFAFA] px-4 py-3 font-['IBM_Plex_Sans'] text-sm text-[#17171A] placeholder:text-[#5C5C63]/70 ${FOCUS}`;
  const labelClass = "mb-2 block font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A]";

  return (
    <section id="apply" className="bg-[#D92D20] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticks beside the form on desktop, so this side never runs empty
            while someone works through the steps. */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <p className="font-['IBM_Plex_Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
            Apply
          </p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Send us your work
          </h2>
          <p className="mt-6 max-w-md font-['IBM_Plex_Sans'] text-base leading-relaxed text-white/90">
            A portfolio, GitHub or LinkedIn link tells us more than a CV does. We read
            every application ourselves and reply either way, usually within a week.
          </p>

          <ul className="mt-8 flex flex-col gap-3">
            {PERKS.map((perk) => (
              <li
                key={perk}
                className="flex items-start gap-3 font-['IBM_Plex_Sans'] text-sm text-white"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="scroll-mt-28 rounded-3xl bg-[#FAFAFA] p-6 sm:p-8"
          >
            <StepProgress steps={APPLY_STEPS} step={step} onJump={goToStep} />

            <fieldset ref={stepRef(0)} hidden={step !== 0} className="ch-form-step grid gap-5 sm:grid-cols-2">
              <legend className="sr-only">{APPLY_STEPS[0].title}</legend>
              <p className="font-['IBM_Plex_Sans'] text-sm text-[#5C5C63] sm:col-span-2">{APPLY_STEPS[0].hint}</p>
              <div>
                <label className={labelClass} htmlFor="apply-name">
                  Name
                </label>
                <input
                  id="apply-name"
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
                <label className={labelClass} htmlFor="apply-phone">
                  Phone
                </label>
                <input
                  id="apply-phone"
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
                <label className={labelClass} htmlFor="apply-email">
                  Email
                </label>
                <input
                  id="apply-email"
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

            <fieldset ref={stepRef(1)} hidden={step !== 1} className="ch-form-step grid gap-5 sm:grid-cols-2">
              <legend className="sr-only">{APPLY_STEPS[1].title}</legend>
              <p className="font-['IBM_Plex_Sans'] text-sm text-[#5C5C63] sm:col-span-2">{APPLY_STEPS[1].hint}</p>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="apply-role">
                  Role you are applying for
                </label>
                <select
                  id="apply-role"
                  name="role"
                  required
                  value={form.role}
                  onChange={update("role")}
                  className={fieldClass}
                >
                  <option value="">Select a role</option>
                  {ROLES.map((role) => (
                    <option key={role.id} value={role.title}>
                      {role.title}
                    </option>
                  ))}
                  <option value="Open application">Open application</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="apply-portfolio">
                  Portfolio, GitHub or LinkedIn link
                </label>
                <input
                  id="apply-portfolio"
                  name="portfolio"
                  type="url"
                  required
                  value={form.portfolio}
                  onChange={update("portfolio")}
                  placeholder="https://"
                  className={fieldClass}
                />
              </div>
            </fieldset>

            <fieldset ref={stepRef(2)} hidden={step !== 2} className="ch-form-step grid gap-5 sm:grid-cols-2">
              <legend className="sr-only">{APPLY_STEPS[2].title}</legend>
              <p className="font-['IBM_Plex_Sans'] text-sm text-[#5C5C63] sm:col-span-2">{APPLY_STEPS[2].hint}</p>
              <div className="sm:col-span-2">
                <ResumeField
                  id="apply-resume"
                  file={resume}
                  error={resumeError}
                  inputRef={resumeInput}
                  onSelect={selectResume}
                  onClear={clearResume}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="apply-message">
                  Why this role?
                </label>
                <textarea
                  id="apply-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={update("message")}
                  placeholder="A few lines about what you have built and what you want to work on next."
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
                  Thanks — your application and resume are in our inbox, and a WhatsApp
                  draft is waiting in the new tab. We reply either way, usually within a
                  week.
                </span>
              )}
              {status === "error" && (
                <span className="font-['IBM_Plex_Sans'] text-sm font-medium text-[#8C1D18]">
                  We could not send that application. Please finish the WhatsApp message
                  in the new tab, or email your resume to{" "}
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

export default function Careers() {
  usePageMeta({
    title: "Careers — Nexora Technologies, Chennai",
    description:
      "Open roles at Nexora Technologies, a web and app development studio in Chennai. Work on real client projects with a small team in Tamil Nadu.",
    path: "/careers",
  });

  return (
    <SiteShell>
      {/* Same top padding as the landing hero: the sticky h-20 header already
         puts 5rem of air over the eyebrow, so a large pt stacked on top of it
         opened a gap before the page even started. */}
      <section className="bg-[#FAFAFA] px-5 pb-8 pt-8 sm:px-8 sm:pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>Careers · Chennai, India</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-[#17171A] sm:text-5xl">
              Build things people <span className="text-[#D92D20]">actually use</span>
            </h1>
            <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[#5C5C63] sm:text-lg">
              We are a small studio in Chennai building websites, apps and web
              applications for businesses across India. Small team means your work ships
              to real customers in weeks, not quarters — and your name is on it.
            </p>

            <a
              href="#openings"
              className={`ch-btn mt-8 inline-flex items-center gap-2 rounded-full bg-[#D92D20] px-6 py-3 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#17171A] hover:text-[#FAFAFA] ${FOCUS}`}
            >
              See open roles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Careers artwork sits beside the copy on desktop. */}
          <div data-ch-text className="ch-hero-art-stage lg:col-span-5">
            <img
              src={careersArt}
              alt="Nexora Careers: join the team, grow, and succeed"
              className="w-full rounded-3xl object-cover shadow-[0_24px_60px_-30px_rgba(23,23,26,0.35)]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <Openings />
      <Apply />
    </SiteShell>
  );
}
