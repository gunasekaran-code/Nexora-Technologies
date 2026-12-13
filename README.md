<<<<<<< HEAD
# Nexora-Technologies
Nexora Technologies - It is a static single-page app: React + Vite + Tailwind CSS, built to plain HTML/CSS/JS in `dist/` and served by Apache. There is no backend of its own.
=======
# Nexora Technologies — Company Website

The marketing site for **Nexora Technologies**, a web and app development studio in
Chennai, Tamil Nadu. It presents the studio's services,
products, clients, internships and job openings, and takes enquiries and job
applications through forms that deliver to email and WhatsApp.

It is a static single-page app: React + Vite + Tailwind CSS, built to plain
HTML/CSS/JS in `dist/` and served by Apache. There is no backend of its own.

---

## Contents

1. [Tech stack](#tech-stack)
2. [Getting started](#getting-started)
3. [Project structure](#project-structure)
4. [Pages](#pages)
5. [Shared building blocks](#shared-building-blocks)
6. [3D & cinematic animation system](#3d--cinematic-animation-system)
7. [Forms: contact, careers, internships](#forms-contact-careers-internships)
8. [Theme & styling](#theme--styling)
9. [SEO](#seo)
10. [Images](#images)
11. [Build & deployment](#build--deployment)
12. [Security](#security)
13. [Work log — what has been built so far](#work-log--what-has-been-built-so-far)
14. [Still to do](#still-to-do)

---

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19 |
| Routing | React Router 7 (`BrowserRouter`) |
| Build / dev server | Vite 8 |
| Styling | Tailwind CSS 4 (via `@tailwindcss/vite`) + a small `index.css` |
| Icons | lucide-react |
| Fonts | Space Grotesk (headings), IBM Plex Sans (body), from Google Fonts |
| Forms | Web3Forms (email) + WhatsApp `wa.me` hand-off |
| Hosting | Apache (XAMPP locally, cPanel in production) |

---

## Getting started

Requires **Node.js 20+** (developed on Node 24).

```bash
cd frontend
npm install
cp .env.example .env        # then paste the Web3Forms key into .env
npm run dev                 # http://localhost:5173
```

| Command (run in `frontend/`) | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload on port 5173 |
| `npm run build` | Production build into `../dist` (the project root, not `frontend/dist`) |
| `npm run preview` | Serves the built `dist/` on port 4173 to check it before upload |
| `node scripts/sitemap.mjs https://your-domain` | Writes `public/sitemap.xml` from the routes in `main.jsx` |

### Environment

`frontend/.env` holds one value:

```
VITE_WEB3FORMS_KEY=your-key
```

Get a free key at <https://web3forms.com>, configured for
`nexoratechnologie.contact@gmail.com`. The key is public and can only send
mail to the inbox it was created for, so it's safe to include in the built JS.
Without it, the forms fall back to WhatsApp only. **Restart `npm run dev`
after changing `.env`**, because Vite only reads it on startup.

---

## Project structure

```
Nexora Technologies/
├── .htaccess                 # Local Apache: blocks frontend/ source & dotfiles
├── dist/                     # Build output — this is what gets uploaded
└── frontend/
    ├── index.html            # HTML shell (title, description, favicon)
    ├── vite.config.js        # Builds to ../dist
    ├── .env / .env.example   # Web3Forms key
    ├── public/
    │   ├── .htaccess         # Production Apache: SPA fallback + security headers
    │   └── robots.txt
    ├── scripts/
    │   └── sitemap.mjs       # Sitemap generator
    ├── images/               # All pictures (see images/README.md)
    │   ├── Client_logo/
    │   └── products/
    └── src/
        ├── main.jsx              # Router: one <Route> per page
        ├── NexoraTechnologiesLanding.jsx  # Home page + SiteShell, Header, Footer, shared styles
        ├── About.jsx
        ├── Work.jsx
        ├── Clients.jsx
        ├── Services.jsx
        ├── Internships.jsx
        ├── Careers.jsx
        ├── Team.jsx              # Built, but its route is switched off
        ├── motion.jsx            # All animation: Reveal, TiltCard, CountUp, cinematic scene
        ├── applications.jsx      # Shared resume upload + submit logic for both job forms
        ├── seo.jsx               # Per-page meta tags + structured data
        ├── phone.js              # 10-digit Indian phone number filtering
        └── index.css             # Theme tokens, scrollbar, product showcase styles
```

---

## Pages

| Route | File | What's on it |
|---|---|---|
| `/` | `NexoraTechnologiesLanding.jsx` | Hero with counting stats and 3D brand scene · scrolling industry ticker · "Three reasons good businesses lose online" · four service cards · Why Nexora Technologies stats · "What you get for the money" with animated bar chart · FAQ · contact form with Google map |
| `/about` | `About.jsx` | Studio story · what we do · four promises · process from first call to handover · location · rotating 3D brand plate |
| `/work` | `Work.jsx` | Eight kinds of project we build · five-phase process · eight things always included · a "Selected work" section that stays hidden until projects are added |
| `/clients` | `Clients.jsx` | 3D client logo wall (two rows moving in opposite directions) · testimonials · six industries · six ways a project starts · three promises |
| `/services` | `Services.jsx` | Four services with pricing · product showcase (POS, ERP, Attendance, Cashback, Chit fund, Gold & finance) with screenshots · "no hourly creep" · standard tools |
| `/internships` | `Internships.jsx` | Four tracks (Web, UI/UX, Flutter, Digital marketing) · what you get · four-step process · application form with resume upload |
| `/careers` | `Careers.jsx` | Open roles (list is data-driven) · application form with resume upload |
| `/team` | `Team.jsx` | **Off.** The page exists but its route is commented out in `main.jsx` |
| anything else | — | Redirects to `/` |

Every page is wrapped in `SiteShell`, which adds the header, footer, fonts, the
"skip to content" link, structured data and the shared animation styles. That
way all pages share the same frame.

---

## Shared building blocks

Exported from `NexoraTechnologiesLanding.jsx` and reused on every page:

| Export | Purpose |
|---|---|
| `SiteShell` | Page frame: header, `<main>`, footer, fonts, animation styles, cinematic scene |
| `Eyebrow` | The small red uppercase label above each heading |
| `BrandVisual` | The 3D cinematic brand scene in each hero (see below) |
| `BrandLockup` | The horizontal Nexora logo in `images/nexora-logo-horizontal.png` |
| `FOCUS` | Shared keyboard-focus ring classes |
| `WHATSAPP_NUMBER`, `ENQUIRY_INBOX`, `OFFICE`, `WEB3FORMS_KEY` | Contact details and config, in one place |

---

## 3D & cinematic animation system

All motion lives in `src/motion.jsx`, plus the keyframes in `BrandStyles`
inside `NexoraTechnologiesLanding.jsx`.

### Components you can use directly

| Component | Effect |
|---|---|
| `<Reveal index={n}>` | Swings content up out of depth (3D rotate + blur) when it scrolls into view. `index` staggers a row. |
| `<TiltStage>` + `<TiltCard>` | A group of cards that tip toward the mouse in 3D, with a light that follows the pointer |
| `<CountUp value="50+">` | Counts the digits up from 0 when visible, keeping the text around them ("4–8 wk", "97%") |

### Automatic cinematic scene (every page)

`useCinematicScene`, called once in `SiteShell`, animates every page with no
per-page code:

- **Headings:** the eyebrow, title, paragraph and button row rise in one after another, with blur and a 3D tilt. The first section of each page gets a stronger opening-shot version.
- **Cards** (`article`, `form`, `details`, and rounded `li`/`div` cards): swing in like doors from alternating sides. Once they land, they tilt toward the mouse with a red light following the pointer.
- **Hero on scroll:** the first section pulls back into the page and fades as you scroll past it.

It skips anything already animated by hand (`.ch-anim`, `TiltCard`, the logo
wall, the About plate, the product cards). To opt an element out, add
`data-ch-static`. Cards that contain an input, select, textarea or iframe get
the entrance but never tilt, so typing isn't disturbed.

### 3D buttons

Add the class `ch-btn-3d` to a red button. It then has a darker 3D edge; on
hover it lifts toward you and tilts back, a light sweeps across it and its
arrow slides right; on click it presses flat. It's used on **Start a project**
(header and mobile menu) and **Get a free consultation** (home hero).

### Full-screen hero

On every page, the first section of `<main>` fills the screen below the 80px header (`100svh - 5rem`), with its content centred vertically. This is plain CSS, so it applies even with reduced motion on. On laptops the home headline also scales with screen height, so the headline, copy, buttons and stats fit one screen; this was checked at 1745×790, 1440×800 and 1366×650. On phones the hero is simply as tall as its content.

As you scroll, the hero sinks back into depth, drifts down behind the next section, blurs slightly and fades out. `useCinematicScene` sets `--ch-hero-p` from 0 to 1:

- **Hero fits the screen (desktop):** the value runs over the hero's own height from the first pixel of scroll.
- **Hero taller than the screen (phones, where the copy and the 3D scene stack):** it waits until the hero's bottom edge passes the middle of the screen, so the 3D scene is sharp when you reach it.

### Hero brand scene (`BrandVisual`)

The right-hand side of every page hero is the **Nexora Technologies logo as a solid 3D object**, built with CSS only. Its styles are under "Hero brand scene" in `BrandStyles`.

- **Extrusion:** the transparent `images/nexora-logo-mark.png` is stacked 12 times through depth, each layer a shade darker, so the logo reads as a thick extruded badge.
- **Load:** the layers fly in from far behind, staggered, and lock together.
- **Motion:** the logo floats and swings slowly left and right to show its depth, and a strip of light sweeps across its face. The sweep is masked to the logo's own shape.
- **Around it:** slowly turning red light rays behind, a tilted dashed orbit ring with a glowing dot, and a ring of red and dark particles orbiting in 3D (passing in front of and behind the logo).
- **Below it:** a glossy floor with a red light running round its rim, and the logo's reflection.
- **Tagline:** a floating "Websites · Apps · Web apps" chip.
- **Parallax:** the stage leans gently toward the mouse.
- **Sizing and accessibility:** all sizes use container units (`cqw`), so it works at both hero sizes. Reduced motion shows a still 3D logo, and it causes no sideways scrolling on phones.

### 3D menu button (phones and tablets)

The menu icon at the top right (`ch-menu-3d`) is a white 3D tile with its
three bars drawn in CSS. On hover it lifts, tilts and turns red, and the bars
line up evenly. Tapping it turns the tile red and spins it a full turn while
the bars fold into an ✕. Closing it spins it back. The menu panel folds down
from the header in 3D, and its links slide in one after another.

### 3D nav links

On desktop, each header link (About us, Work, Clients…) is a block with two
faces (`ch-nav-3d`). On hover it rolls forward a quarter turn and a red face
with white text comes up from underneath. The second face is hidden from
screen readers, so each link is read only once.

In the mobile menu (`ch-menu-link`), links slide right and tilt in 3D, with a
red bar growing at the left edge.

The mobile menu closes on **Escape**, on a **tap outside the header**, and when
the page is **scrolled more than 24px**. The small allowance stops the
leftover scroll from the opening tap closing it straight away.

### Accessibility and safety

- Everything turns off under the operating system's **reduced motion** setting, and the page is shown in its final state.
- If JavaScript never runs, nothing stays hidden: content is only hidden after the script has marked it for animation.
- Touch devices get the entrances but no tilt.
- `<main>` uses `overflow-x: clip`, so 3D movement never causes sideways scrolling.

---

## Forms: contact, careers, internships

| Form | Where | Sends |
|---|---|---|
| Contact / enquiry | Home, `#contact` | Web3Forms email to `nexoratechnologie.contact@gmail.com` + WhatsApp draft |
| Job application | `/careers` | Web3Forms email **with resume attached** + WhatsApp draft. Split into 3 steps: About you, then The role, then Resume |
| Internship application | `/internships` | Web3Forms email **with resume attached** + WhatsApp draft. Split into 3 steps (see below) |

- **Both application forms use the shared stepper** (`useFormSteps`, `StepProgress`, `StepNav` in `applications.jsx`).
- **The internship form has 3 steps:** About you, then Your internship, then Your work.
  - A progress bar and step pills show where you are.
  - **Next** checks only the fields on screen and focuses the first one missing; completed steps can be reopened, and Back keeps everything typed.
  - Pressing Enter on an early step moves to the next step instead of sending.
  - All fields stay in the page (hidden steps just aren't displayed), so the form still sends in one go.
  - The left column stays pinned beside the form on desktop.
- Resumes: PDF, DOC or DOCX, up to **5 MB** (the Web3Forms limit). The check happens in the browser before upload (`applications.jsx`).
- Phone fields accept only a 10-digit Indian number. Pasting `+91 …` or `0 …` is cleaned up correctly (`phone.js`).
- WhatsApp can carry text only, so the resume always goes by email.

### How the notification email is sent

The site is **frontend only**, with no server code of its own. All three forms
send through `src/notify.js` to Web3Forms, which emails `nexoratechnologie.contact@gmail.com`.

- **Layout:** Web3Forms' free plan uses its own fixed layout and doesn't accept HTML or CSS, so the email can't carry a logo header or custom styling. Each field arrives as "Label / value" in the order it's sent.
- **What we control:**
  - the subject (e.g. `New internship application · Flutter / Mobile · Priya`);
  - the sender name ("Nexora Technologies Website");
  - Reply-To (set to the applicant, so Reply answers them directly);
  - the labels and their order;
  - `+91` phone formatting;
  - leaving out empty fields;
  - a closing **Submitted** line (India time).
- **Labels must be plain text.** Web3Forms garbles emoji and other non-Latin characters in field names.
- **Fixed by Web3Forms:** the "Powered by Web3Forms" footer and the visitor-IP line can't be removed on the free plan.

---

## Theme & styling

The palette is **white and red only**. All colours are CSS variables at the
top of `src/index.css`:

| Token | Value | Use |
|---|---|---|
| `--ch-red` | `#d92d20` | Brand accent |
| `--ch-red-light` | `#ff6b5a` | Accent on dark panels (for contrast) |
| `--ch-red-deep` | `#c4281c` | Accent on grey surfaces |
| `--ch-ink` | `#17171a` | Darkest text |
| `--ch-ink-muted` | `#5c5c63` | Body text |
| `--ch-mist` | `#fafafa` | Page background |
| `--ch-panel` | `#1a1a1d` | Dark sections |

**Scrollbar:** a slim light track with a rounded red thumb that turns deeper red
on hover and dark while dragging. Firefox gets a simpler thin red version.

Note: Tailwind 4 doesn't recognise class names containing commas (for example
`cubic-bezier(…)` inside `[animation:…]`). Those styles are written as plain
CSS classes in `BrandStyles` instead.

---

## SEO

- `usePageMeta()` in `seo.jsx` sets each page's title, description, Open Graph and Twitter tags.
- `SiteStructuredData` adds schema.org `ProfessionalService` data: name, email, phone, Chennai address, LinkedIn and Instagram. It only lists facts that already appear on the site.
- The canonical URL and `og:url` stay **off** until `SITE_URL` is set, because a wrong canonical is worse for ranking than none.
- `robots.txt` allows everything except `/api/` and `/admin/`.

---

## Images

See **[frontend/images/README.md](frontend/images/README.md)** for the full guide.
In short: put the file in the right folder, then write its name (without the
extension) in the right list.

| What | Folder | List |
|---|---|---|
| Client logo | `images/Client_logo/` | `CLIENTS` in `Clients.jsx` |
| Product screenshot | `images/products/` | `PRODUCTS` in `Services.jsx` |
| Team photo | `images/team/` | `TEAM` in `Team.jsx` |

A missing file never breaks the page: a client tile shows the company name
instead, and a product card shows a drawn mockup.

---

## Build & deployment

```bash
cd frontend
npm run build          # writes ../dist
npm run preview        # optional: check it on http://localhost:4173
```

Then upload **the contents of `dist/`** to the web root (`public_html/`) in
cPanel.

- `dist/.htaccess` (copied from `frontend/public/`) sends every unknown path to `index.html`, so `/about`, `/careers` and the other routes work when opened directly or refreshed.
- Asset filenames contain a content hash, so browsers always pick up the new build.
- Never upload `frontend/`. It contains the source code and `.env`.

For local Apache testing (`http://localhost/Nexora Technologies/`), the root `.htaccess`
blocks `frontend/`, `node_modules/`, dotfiles and `.md` files.

---

## Security

### DevTools deterrent (`src/protect.js`)

Turned on from `main.jsx`. It disables the right-click menu (and with it
**Inspect**), **F12**, **Ctrl+Shift+I / J / C / K / E**, **Ctrl+U** (view
source), and **Cmd+Option+I / J / C / U** on Mac. Normal shortcuts such as
copy and paste still work.

**Limits:** this only puts off casual visitors; it doesn't protect anything.
No website can block the browser's own ⋮ menu → More tools → Developer tools,
and everything the site sends to the browser can be downloaded anyway. Never
put secrets in the frontend.

To turn it off while developing, add `VITE_ALLOW_DEVTOOLS=true` to
`frontend/.env` and restart `npm run dev`. Remove that line before building
for production.

### Server

- Dotfiles (including `.env`) and `.md`, `.log`, `.sql` and `.bak` files are never served.
- Headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`.
- Folder listing is off (`Options -Indexes`).
- `.env` is git-ignored; `.env.example` is the template to commit.

---

## Work log — what has been built so far

There is no git history for the early work, so everything up to 24 Sep 2026
is reconstructed from what's in the code.

### Foundation

- Set up React + Vite + Tailwind 4, with the build going to the project-root `dist/` that was already being deployed.
- Built the `SiteShell` (header with mobile menu, footer, skip link, fonts) so every page shares one frame.
- Rethemed from the old navy look to a **white and red only** palette. All colours became CSS variables, with tuned red shades so text stays readable on dark and grey backgrounds.
- Replaced the legacy logo files with the horizontal, stacked and transparent-mark Nexora logo variants.

### Pages

- **Home:** hero, industry ticker, problems, services, why us, insights chart, FAQ, contact form with map.
- **About:** story, services, promises, process and location, with a rotating 3D brand plate.
- **Work:** eight project types, five phases, eight always-included items, plus a hidden "Selected work" section ready for real projects.
- **Clients:** 3D logo wall, testimonials, industries, how projects start, promises.
- **Services:** priced services and a product showcase with real screenshots. The screenshot frame follows the image's shape so product names aren't cut off.
- **Internships** and **Careers:** data-driven lists of tracks and roles, each with an application form.
- **Team:** built but switched off in the router for now.
- Unknown URLs redirect to the home page.

### Forms

- Contact form sending through Web3Forms plus a WhatsApp draft.
- Careers and internship forms with **resume upload** (PDF/DOC/DOCX, 5 MB limit), sharing one code path in `applications.jsx`.
- Phone input that accepts only a 10-digit Indian number and handles pasted `+91` or `0` prefixes.

### SEO & deployment

- Per-page meta tags, Open Graph, structured data.
- `robots.txt` and a sitemap generator that reads the routes straight from `main.jsx`.
- Apache `.htaccess` files for local and production: SPA routing, source-code protection, security headers.
- An images guide for non-developers (`frontend/images/README.md`).

### Motion (before 24 Sep 2026)

- `Reveal`, `TiltCard`/`TiltStage` and `CountUp` in `motion.jsx`.
- Used on Home (problems, services, why us) and Services (product cards).
- Hand-made scenes: the hero `BrandVisual`, the Clients 3D logo wall, the About brand plate, the insights bar chart and the industry ticker.

### 24 Sep 2026 — 3D cinematic animation across the whole site

**Problem found:** only Home and Services had real 3D motion. Work, About,
Clients, Careers and Internships were mostly flat. The existing `Reveal` also
only looked 3D inside a `TiltStage`; anywhere else it flattened into a slide.

**Fixed:**
- Added `useCinematicScene` (in `motion.jsx`, called from `SiteShell`). Every page now gets staggered 3D heading entrances, door-swing card entrances, pointer tilt with a following light on cards, and a hero that pulls back on scroll.
- The `Reveal` animation now builds the 3D perspective into the effect itself, with added blur, so it looks 3D anywhere.
- Hand-animated parts are left untouched. Reduced motion, touch devices and no-JavaScript visits all degrade safely.
- Checked all 7 routes in Chrome: every animated element settles fully visible, with no console errors and no sideways scrolling.

### 24 Sep 2026 — 3D buttons and branded scrollbar

- New `ch-btn-3d` button style: 3D edge, lift and tilt on hover, light sweep, arrow nudge, press on click. Applied to **Start a project** (header and mobile menu) and **Get a free consultation** (hero). On hover these buttons now stay red and get brighter instead of turning black.
- Custom red scrollbar across the site, with a thin red fallback for Firefox.
- Production build refreshed in `dist/`.

### 24 Sep 2026 — 3D mobile menu button

- Replaced the flat menu/close icons with a 3D tile. Its bars fold into an ✕, and it spins a full turn when opening and closing, with lift and tilt on hover and a press on tap.
- The mobile menu panel now folds down in 3D, and its links slide in one after another.
- Checked at 375px width: resting, hover, mid-spin and open states all render correctly, with no console errors.

### 24 Sep 2026 — 3D nav links, menu closing fix, DevTools deterrent

- Desktop nav links roll forward in 3D on hover to show a red face. Mobile menu links slide and tilt, with a red bar at the left edge.
- **Bug fixed:** the mobile menu stayed open while scrolling and rode down over the page. It now closes on scroll, on a tap outside the header, and on Escape.
- Added `src/protect.js`, which blocks right-click and the DevTools and view-source shortcuts (see [Security](#security) for what it can't block).
- Checked in Chrome: the menu closes after scrolling or an outside tap and stays open for a 10px nudge; F12, Ctrl+Shift+I/J/C and Ctrl+U are blocked; Ctrl+C still works; no console errors.

### 24 Sep 2026 — DevTools deterrent removed

- Deleted `src/protect.js` and its setup in `main.jsx`. Right-click, Inspect, F12 and the other DevTools and view-source shortcuts work normally again.

### 24 Sep 2026 — DevTools deterrent restored

- Put `src/protect.js` back (same version as before) and turned it on again in `main.jsx`. See [Security](#security).
- Rebuilt and copied the build into `Depoly/` for upload.

### 24 Sep 2026 — Cleaner notification emails

- New `src/emailFormat.js`: "Nexora Technologies Website" as the sender, reply-to set to the applicant, `+91` phone formatting, no empty fields, and the submission time (IST) and page included.
- The first version put emoji in the field labels, and Web3Forms garbled them (`ðŸ‘¤`). Removed the same day.

### 24 Sep 2026 — Branded HTML emails (added, then removed)

- Built a PHP mailer (`public/api/send.php`) that sent a branded HTML email, with Web3Forms as a fallback.
- **Removed the same day** at the owner's request to keep the site frontend-only. `public/api/`, `public/email/` and the fallback logic are gone, and `notify.js` now sends through Web3Forms only.

### 24 Sep 2026 — "Sent from" line removed

- The form emails no longer include the **Sent from** page URL. `sentFrom()` was deleted from `emailFormat.js`.

### 24 Sep 2026 — 3D hero scene (three rounds)

- **First version:** a flipping logo coin with orbiting UI cards.
- **Second version:** a 3D laptop and phone on a turntable.
- **Third version (current):** the owner didn't want the first two and chose the **big 3D logo**. See [Hero brand scene](#hero-brand-scene-brandvisual).
- Checked in Chrome mid-assembly, settled, mid-swing and with mouse parallax, on /work, and at 375px phone width: no sideways scrolling and no console errors.

### 24 Sep 2026 — Full-screen hero with scroll exit

- Every page's hero now fills one screen, and it sinks away and fades as you scroll. See [Full-screen hero](#full-screen-hero).

### 24 Sep 2026 — Stepped internship form, phone hero fix

- The internship application is now a 3-step form with a progress bar, per-step checks, and Back/Next buttons. The left column stays pinned beside it on desktop.
- **Fixed:** on phones, the hero started fading from the first scroll, so the 3D scene was already blurred when you reached it. The fade now starts only after the hero's bottom passes mid-screen.
- Checked in Chrome: Next is blocked on empty fields, entered values survive Back, the submit button shows only on step 3, and the phone scene is sharp when it comes into view. No real application was sent.

### 24 Sep 2026 — Stepped careers form

- The careers "Send us your work" form is now 3 steps too (About you, then The role, then Resume), with the left column pinned beside it.
- The step logic, progress bar and Back/Next buttons were moved into shared `useFormSteps`, `StepProgress` and `StepNav` in `applications.jsx`, so both forms use one implementation.
- Checked in Chrome: steps open in order, and sending without a resume is blocked on step 3. The internship form still works after the refactor.

### 24 Sep 2026 — "Powered by Nexora Technologies" badge (added, then removed)

- Added a `PoweredBadge` pill to the bottom-right of every page, then **removed it again the same day** at the owner's request. It is no longer in the code.
- The "Powered by Netlify" badge on the `*.netlify.app` preview is **not in our code**. Netlify's servers add a script (`/.netlify/scripts/hud`) to the end of every page they serve. It has to be turned off in Netlify, or it disappears when the site is served from cPanel.

---

## Still to do

| Item | Where |
|---|---|
| Set the live domain in `SITE_URL` (turns on canonical tags and share URLs) | `frontend/src/seo.jsx` |
| Run `node scripts/sitemap.mjs https://your-domain`, then uncomment the `Sitemap:` line | `frontend/public/robots.txt` |
| Add real projects (with the client's permission) to show the "Selected work" section | `PROJECTS` in `Work.jsx` |
| Decide whether to switch on `/team` | `main.jsx` |
| Shrink the large images: product screenshots are 1.6–1.9 MB each, `VamananV.png` is 1.7 MB (targets are in the images guide) | `frontend/images/` |
| Make sure `VITE_WEB3FORMS_KEY` is set before every production build | `frontend/.env` |
>>>>>>> e3c7763 (Initial commit)
