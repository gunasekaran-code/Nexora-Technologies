import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Paperclip, Send, X } from "lucide-react";

import { FOCUS, WEB3FORMS_KEY, WHATSAPP_NUMBER } from "./NexoraTechnologiesLanding.jsx";
import { sendNotification } from "./notify.js";

/* ------------------------------------------------------------------ */
/*  Shared by the careers and internships application forms            */
/* ------------------------------------------------------------------ */

/* Web3Forms caps an attachment at 5MB, so reject anything larger here rather
   than letting the upload run and fail at their end. */
export const RESUME_MAX_MB = 5;
const RESUME_MAX_BYTES = RESUME_MAX_MB * 1024 * 1024;

export const RESUME_ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];

/* Returns a message to show the applicant, or null when the file is fine.
   Extension rather than MIME type: browsers disagree on what a .doc is. */
export function resumeProblem(file) {
  if (!file) return null;

  const extension = file.name.split(".").pop()?.toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return "Please upload a PDF or Word file (.pdf, .doc or .docx).";
  }
  if (file.size > RESUME_MAX_BYTES) {
    return `That file is ${formatSize(file.size)}. Please keep it under ${RESUME_MAX_MB}MB.`;
  }
  return null;
}

export function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/* A wa.me link carries text and nothing else -- it cannot attach the resume,
   which is why the file still goes out over email. Call this synchronously
   from the submit handler: a window.open() after an await reads as an
   unprompted popup and gets blocked. */
export function openWhatsAppDraft(lines) {
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`,
    "_blank",
    "noopener,noreferrer",
  );
}

/* Both application forms send through notify.js (Web3Forms). The resume
   rides along as an attachment. */
export function submitApplication({ subject, replyTo, fields, resume }) {
  return sendNotification({ web3formsKey: WEB3FORMS_KEY, subject, replyTo, fields, resume });
}

/* ------------------------------------------------------------------ */
/*  Resume field                                                       */
/* ------------------------------------------------------------------ */

/* The input itself is visually hidden and the label is the control, so the
   drop zone can be styled. That also means it carries no `required`
   attribute: the browser cannot point a validation bubble at a hidden input,
   so the two forms check for a missing resume themselves. */
export function ResumeField({
  id,
  label = "Resume",
  file,
  error,
  optional = false,
  inputRef,
  onSelect,
  onClear,
}) {
  const describedBy = error ? `${id}-error` : `${id}-hint`;

  return (
    <div>
      <label
        className="mb-2 block font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A]"
        htmlFor={id}
      >
        {label}
        {optional && (
          <span className="ml-2 font-normal text-[#5C5C63]">(optional)</span>
        )}
      </label>

      <input
        id={id}
        ref={inputRef}
        name="resume"
        type="file"
        accept={RESUME_ACCEPT}
        aria-describedby={describedBy}
        aria-invalid={error ? "true" : undefined}
        onChange={(event) => onSelect(event.target.files?.[0] ?? null)}
        className="peer sr-only"
      />

      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-[#D92D20]/30 bg-[#D92D20]/5 px-4 py-3">
          <FileText className="h-5 w-5 shrink-0 text-[#D92D20]" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-['IBM_Plex_Sans'] text-sm font-medium text-[#17171A]">
              {file.name}
            </span>
            <span className="block font-['IBM_Plex_Sans'] text-xs text-[#5C5C63]">
              {formatSize(file.size)}
            </span>
          </span>
          <button
            type="button"
            onClick={onClear}
            aria-label={`Remove ${file.name}`}
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5C5C63] transition-colors hover:bg-[#17171A]/10 hover:text-[#17171A] ${FOCUS}`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        /* peer-focus-visible, because the ring belongs on this box while the
           keyboard focus is really on the input hidden behind it. */
        <label
          htmlFor={id}
          className={`flex cursor-pointer items-center gap-3 rounded-xl border border-dashed px-4 py-3 transition-colors hover:border-[#D92D20] hover:bg-[#D92D20]/5 peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-[#D92D20] ${
            error ? "border-[#8C1D18]" : "border-[#17171A]/30"
          }`}
        >
          <Paperclip className="h-5 w-5 shrink-0 text-[#D92D20]" aria-hidden="true" />
          <span>
            <span className="block font-['IBM_Plex_Sans'] text-sm font-medium text-[#17171A]">
              Choose a file
            </span>
            <span className="block font-['IBM_Plex_Sans'] text-xs text-[#5C5C63]">
              PDF or Word, up to {RESUME_MAX_MB}MB
            </span>
          </span>
        </label>
      )}

      <p
        id={describedBy}
        className={`mt-2 font-['IBM_Plex_Sans'] text-xs ${
          error ? "font-medium text-[#8C1D18]" : "text-[#5C5C63]"
        }`}
      >
        {error ||
          "Your resume goes to us by email. The WhatsApp draft carries your details, not the file."}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stepped forms                                                      */
/* ------------------------------------------------------------------ */

/* Both application forms run as three short steps instead of one long
   column. Every field stays in the DOM -- a hidden step is just not
   displayed -- so the form still submits in one go and nothing typed is lost
   moving back and forth. Each step is a <fieldset ref={stepRef(i)}
   hidden={step !== i} className="ch-form-step ...">. */
export function useFormSteps(count) {
  const [step, setStep] = useState(0);
  const formRef = useRef(null);
  const steps = useRef([]);
  const lastStep = count - 1;

  /* Checks only the fields of the step on screen, showing the browser's own
     message on the first one that is not filled in properly. The resume
     input is skipped: it is visually hidden, and each form checks it itself. */
  const stepIsValid = (index = step) => {
    const fields = steps.current[index]?.querySelectorAll("input, select, textarea") ?? [];
    return [...fields].every((field) => field.type === "file" || field.reportValidity());
  };

  const goToStep = (index) => {
    setStep(index);
    /* Bring the top of the form back into view on a phone, and put focus on
       the new step's first field for keyboard and screen-reader users. */
    requestAnimationFrame(() => {
      const form = formRef.current;
      if (form && form.getBoundingClientRect().top < 80) {
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      steps.current[index]?.querySelector("input, select, textarea")?.focus({ preventScroll: true });
    });
  };

  const nextStep = () => {
    if (!stepIsValid(step)) return;
    goToStep(Math.min(step + 1, lastStep));
  };

  return {
    step,
    lastStep,
    formRef,
    stepRef: (index) => (node) => {
      steps.current[index] = node;
    },
    stepIsValid,
    goToStep,
    nextStep,
    reset: () => setStep(0),
  };
}

/* "Step 1 of 3", a bar that fills as you go, and a pill per step. Earlier
   steps can be reopened; later ones only open through Next, so every step is
   checked in order. */
export function StepProgress({ steps, step, onJump }) {
  return (
    <div className="mb-7">
      <div className="flex items-center justify-between font-['IBM_Plex_Sans'] text-xs font-semibold text-[#5C5C63]">
        <span>
          Step {step + 1} of {steps.length}
        </span>
        <span className="text-[#17171A]">{steps[step].title}</span>
      </div>
      <div
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#17171A]/10"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={step + 1}
        aria-label="Application progress"
      >
        <div
          className="h-full rounded-full bg-[#D92D20] transition-[width] duration-500 ease-out"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>
      <ol className="mt-4 grid grid-cols-3 gap-2">
        {steps.map((item, index) => {
          const done = index < step;
          const current = index === step;
          return (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => index < step && onJump(index)}
                disabled={index > step}
                aria-current={current ? "step" : undefined}
                className={`flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-xl px-1.5 py-2 text-center font-['IBM_Plex_Sans'] text-[11px] font-semibold leading-tight transition-colors sm:flex-row sm:justify-start sm:gap-2 sm:px-3 sm:text-left sm:text-xs ${
                  current
                    ? "bg-[#D92D20]/10 text-[#D92D20]"
                    : done
                      ? "text-[#17171A] hover:bg-[#17171A]/5"
                      : "cursor-default text-[#5C5C63]/70"
                } ${FOCUS}`}
              >
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    current
                      ? "bg-[#D92D20] text-[#FAFAFA]"
                      : done
                        ? "bg-[#16A34A] text-white"
                        : "bg-[#17171A]/10 text-[#5C5C63]"
                  }`}
                >
                  {done ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}
                </span>
                {/* Always labelled: on phones the label sits under the number instead
                    of beside it, so no pill is left holding a lone digit. */}
                <span>{item.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* Back on the left, Next (or Send on the last step) on the right. */
export function StepNav({ steps, step, lastStep, onBack, onNext, sending }) {
  return (
    <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#17171A]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
      {step > 0 ? (
        <button
          type="button"
          onClick={onBack}
          className={`ch-btn inline-flex items-center justify-center gap-2 rounded-full border border-[#17171A]/20 px-6 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#17171A] transition-colors hover:border-[#D92D20] hover:text-[#D92D20] ${FOCUS}`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
      ) : (
        <span className="hidden sm:block" />
      )}

      {step < lastStep ? (
        <button
          type="button"
          onClick={onNext}
          className={`ch-btn ch-btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-[#D92D20] px-7 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] ${FOCUS}`}
        >
          Next: {steps[step + 1].title}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : (
        <button
          type="submit"
          disabled={sending}
          className={`ch-btn ch-btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-[#D92D20] px-7 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#FAFAFA] disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS}`}
        >
          {sending ? "Sending…" : "Send application"}
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
