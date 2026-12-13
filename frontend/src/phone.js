/* ------------------------------------------------------------------ */
/*  Phone field                                                        */
/* ------------------------------------------------------------------ */

/* type="tel" is a hint to the on-screen keyboard and nothing more -- it
   happily accepts letters and any length. So the value is filtered as it is
   typed and capped at a 10-digit Indian number. No imports here on purpose:
   this is used by the landing page, which the other two pages import from. */

export const PHONE_LENGTH = 10;

/* Digits only, never more than ten of them.

   The two prefix rules matter: someone pasting "+91 98765 43210" or
   "098765 43210" has a perfectly good number, and a blind slice(0, 10) would
   quietly keep the wrong end of it ("9198765432"). Both are only stripped
   when the number is too long to begin with, so a real number that happens to
   start with 91 or 0 is left alone. */
export function sanitizePhone(value) {
  let digits = value.replace(/\D/g, "");

  /* STD prefix, e.g. 0 98765 43210 */
  if (digits.length > PHONE_LENGTH && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  /* Country code, e.g. +91 98765 43210 */
  if (digits.length > PHONE_LENGTH && digits.startsWith("91")) {
    digits = digits.slice(2);
  }

  return digits.slice(0, PHONE_LENGTH);
}

/* Returns a message for setCustomValidity, or "" when the number is fine.
   An empty field is left to the input's own `required`. Too long cannot
   happen -- sanitizePhone has already capped it. */
export function phoneProblem(value) {
  if (!value) return "";
  if (value.length < PHONE_LENGTH) {
    return `Please enter all ${PHONE_LENGTH} digits of your phone number.`;
  }
  return "";
}

/* One onChange for every phone field on the site: filter the keystroke, then
   hand the input its own validation message so the form's reportValidity()
   picks it up with the native checks. */
export function handlePhoneChange(event, setValue) {
  const cleaned = sanitizePhone(event.target.value);
  event.target.setCustomValidity(phoneProblem(cleaned));
  setValue(cleaned);
}
