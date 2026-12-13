/* ------------------------------------------------------------------ */
/*  Notification email formatting                                      */
/* ------------------------------------------------------------------ */

/* Small formatting helpers for the notification emails, used by notify.js
   and the three forms. No imports, so any module can use them. */

/* "24 Sep 2026, 4:26 pm IST" -- always India time, whatever the visitor's
   own clock is set to, so the team reads one time zone. */
export function submittedAt(date = new Date()) {
  try {
    return (
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(date) + " IST"
    );
  } catch {
    return date.toISOString();
  }
}

/* "9865320147" -> "+91 98653 20147": readable, and a phone taps it to call. */
export function formatPhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length !== 10) return phone || "";
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}
