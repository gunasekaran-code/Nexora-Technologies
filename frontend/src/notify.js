/* ------------------------------------------------------------------ */
/*  Sending the forms                                                  */
/* ------------------------------------------------------------------ */

/* One sender for all three forms (contact, careers, internships). The site
   is frontend-only, so every email goes out through Web3Forms, which uses
   its own fixed layout: each field arrives as "Label / value", in the order
   sent here.

   Labels must stay plain text -- Web3Forms garbles emoji and other
   non-Latin characters in field names. No imports from the page modules,
   so the landing page can use this without a cycle. */

import { submittedAt } from "./emailFormat.js";

/* fields: [{ label, value }] in display order. Empty answers are dropped so
   an optional field left blank does not print as a bare label. */
export async function sendNotification({ web3formsKey, subject, replyTo, fields, resume }) {
  const body = new FormData();
  body.append("access_key", web3formsKey);
  body.append("subject", subject);
  body.append("from_name", "Nexora Technologies");
  /* Reply in Gmail goes straight to the person, not to Web3Forms. */
  if (replyTo) body.append("replyto", replyTo);

  fields
    .filter((field) => field && String(field.value ?? "").trim() !== "")
    .forEach((field) => body.append(field.label, field.value));
  body.append("Submitted", submittedAt());
  if (resume) body.append("resume", resume, resume.name);

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.success) {
    throw new Error(result.message || `Web3Forms responded ${response.status}`);
  }
}
