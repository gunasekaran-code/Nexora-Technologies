/* ------------------------------------------------------------------ */
/*  DevTools deterrent                                                 */
/* ------------------------------------------------------------------ */

/* Switches off the right-click menu (and with it "Inspect") and the keyboard
   shortcuts that open DevTools or view the source.

   Be clear about what this is: a deterrent for casual visitors, not
   protection. A page cannot stop the browser's own ⋮ menu > More tools >
   Developer tools, a browser with JavaScript turned off, or anyone who
   downloads the files -- everything a website sends is public by design.
   Never rely on this to hide keys or anything secret.

   Set VITE_ALLOW_DEVTOOLS=true in frontend/.env to turn it off while
   developing (restart npm run dev after changing .env). */

const BLOCKED_WITH_CTRL_SHIFT = ["i", "j", "c", "k", "e"]; // Chrome/Edge/Firefox panels
const BLOCKED_WITH_CTRL = ["u"]; // View source

function isBlockedShortcut(event) {
  const key = (event.key || "").toLowerCase();

  if (event.key === "F12" || event.keyCode === 123) return true;

  /* Windows / Linux */
  if (event.ctrlKey && event.shiftKey && BLOCKED_WITH_CTRL_SHIFT.includes(key)) return true;
  if (event.ctrlKey && !event.shiftKey && BLOCKED_WITH_CTRL.includes(key)) return true;

  /* macOS: Cmd+Option+I/J/C, Cmd+Option+U. Option changes event.key on a
     Mac ("ˆ" for I), so check the physical key instead. */
  if (event.metaKey && event.altKey && ["KeyI", "KeyJ", "KeyC", "KeyU"].includes(event.code)) return true;

  return false;
}

export function blockDevTools() {
  if (typeof window === "undefined") return;
  if (import.meta.env.VITE_ALLOW_DEVTOOLS === "true") return;

  /* Capture phase, so no component can see the event first and let it through. */
  window.addEventListener(
    "contextmenu",
    (event) => {
      event.preventDefault();
    },
    { capture: true },
  );

  window.addEventListener(
    "keydown",
    (event) => {
      if (!isBlockedShortcut(event)) return;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true },
  );
}
