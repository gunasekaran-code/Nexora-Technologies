# Updating pictures on the site

Every picture works the same way: **put the file in the right folder, then write
its filename in the right list.** There is nothing to import and nothing to
wire up.

If you get the name wrong, nothing breaks — the site just falls back (a client
tile shows the company name, a team card shows initials, a product card shows
its drawn mockup). So a typo costs you a missing picture, never a broken page.

## Where each picture goes

| What | Folder | List to edit | What to write |
|---|---|---|---|
| Client logo | `images/Client_logo/` | `CLIENTS` in `src/Clients.jsx` | `logo: "SPPL"` |
| Product screenshot | `images/products/` | `PRODUCTS` in `src/Services.jsx` | `image: "pos"` |
| Team photo | `images/team/` | `TEAM` in `src/Team.jsx` | `photo: "guru-manoj"` |
| Horizontal Nexora logo | `images/nexora-logo-horizontal.png` | Header, footer, link previews | replace the file |
| Stacked Nexora logo | `images/nexora-logo-stacked.png` | Apple touch icon | replace the file |
| Nexora logo mark | `images/nexora-logo-mark.png` | Favicon and 3D brand scene | replace the file |

Accepted types: `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.svg`.
Prefer `.webp` for page artwork, product screenshots and client logos. The
small Nexora brand-logo PNGs stay PNG for icon and social-preview compatibility.

## Example — adding a client

1. Save the logo as `images/Client_logo/ravi-traders.webp`
2. Open `src/Clients.jsx`, find `CLIENTS`, add a line:

```js
{ name: "Ravi Traders", industry: "Rice brands", logo: "ravi-traders", url: "" },
```

That's it. Write the filename **without the extension**. Capitals don't matter
(`ravi-traders` and `Ravi_Traders` both find the file), and `url: ""` just means
the tile isn't a link.

To remove a client, delete its line. To take its picture off but keep the
client, write `logo: null` and the tile shows the name instead.

`industry` should be the client's **trade** ("Rice brands", "Clothing"), not
their name again — the logo already says who they are.

## Please resize before adding

These render small. Anything larger is wasted download for the visitor:

| Picture | Shown at about | Save it at most |
|---|---|---|
| Client logo | 200 × 55 px | **400 px** on the longest side |
| Team photo | 300 × 375 px | **800 px** on the longest side |
| Product screenshot | 520 × 230 px | **1400 px** wide |

Aim for **under 150 KB** per logo or photo. This matters: `VamananV.png` is
currently 1254 × 1254 and **1.7 MB** for a tile shown at 55 px tall — about 130
times heavier than `SPPL.png`, which looks exactly as good. On a phone that is
seconds of waiting for a picture nobody can see the detail in.

Any free tool works — Squoosh (squoosh.app), TinyPNG, or Paint's *Resize*.

## Two things worth knowing

**Files you leave in these folders get published**, even if no list mentions
them. They aren't downloaded by visitors, but they do make the upload bigger,
so it's worth deleting logos you're not using rather than parking them here.

**Don't put pictures anywhere else.** A file outside these folders is invisible
to the build: it won't be copied when the site is published, and the picture
will be missing on the live site even though it looks fine on your machine.
