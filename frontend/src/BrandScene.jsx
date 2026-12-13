import React, { useRef } from "react";
import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Cloud,
  Code,
  Compass,
  FileText,
  Globe,
  Handshake,
  Heart,
  Layers as LayersIcon,
  Megaphone,
  MousePointer2,
  Settings,
  Smartphone,
  Sparkle,
  Star,
  Target,
  ThumbsUp,
  Trophy,
  User,
  Users,
  UsersRound,
} from "lucide-react";

import logo3d from "../images/Neon Green -t.png";
import { usePrefersReducedMotion } from "./motion.jsx";
import "./brand-scenes.css";
import "./brand-showcase.css";
import "./brand-work.css";
import "./brand-success.css";
import "./brand-hub.css";
import "./brand-journey.css";
import "./brand-career.css";

/* The brand scene in every page hero, a different one per page:

     warp      Home         the logo alone, flying in out of the distance
     work      Work         an isometric board of glass platforms joined by
                            glowing traces: servers, a chart, a phone, a screen
     hub       Services     the logo on a hub block, tubes out to a platform
                            per service: laptop, phone, monitor, marketing
     success   Clients      a growth dashboard on a podium with an arrow
                            bursting out, review cards and a handshake
     journey   Internships  a student climbing Learn -> Grow steps to the
                            logo on a podium, with the benefits round it
     career    Careers      a curving climb of steps to the logo on a podium,
                            cards to both sides, a desk in front
     showcase  About        the logo on a podium, with the services, a laptop
                            and a phone floating round it

   In each, the Nexora Technologies logo is a solid 3D object -- the transparent
   lockup stacked through depth, each layer a shade darker -- and the whole
   scene leans toward the pointer.

   Decorative and aria-hidden. Every animated node carries `ch-anim`, so
   reduced motion leaves each scene standing still; data-ch-static keeps the
   page-wide cinematic scene (motion.jsx) off its insides. Styles are in
   brand-scenes.css, with brand-showcase.css (About), brand-work.css (Work),
   brand-success.css (Clients), brand-hub.css (Services), brand-journey.css
   (Internships) and brand-career.css (Careers). */

const LAYERS = 12;

function layerFilter(i) {
  return i === 0
    ? "drop-shadow(0 0 0.6cqw rgba(255,255,255,0.9))"
    : `brightness(${(0.58 - i * 0.03).toFixed(3)}) saturate(1.25)`;
}

/* Back to front: the deepest, darkest layer first. */
function Layers({ count }) {
  return Array.from({ length: count }, (_, n) => {
    const i = count - 1 - n;
    return (
      <img
        key={i}
        src={logo3d}
        alt=""
        draggable="false"
        className="bs-layer"
        style={{ "--i": i, filter: layerFilter(i) }}
      />
    );
  });
}

function Logo() {
  return (
    <div className="bs-logo">
      <Layers count={LAYERS} />
      <span className="bs-sheen ch-anim" />
    </div>
  );
}

/* ---- Environments ---------------------------------------------------- */

/* ---- Clients: client success ---------------------------------------- */

const SUCCESS_BARS = ["30%", "45%", "38%", "60%", "52%", "78%", "95%"];
const SUCCESS_REVIEWS = [
  { left: 2, top: 6, z: 14, d: "1s", f: "0s" },
  { left: 5, top: 36, z: 8, d: "1.2s", f: "-2.2s" },
];
const SUCCESS_HEARTS = [
  { left: 78, top: 54, d: "0s" },
  { left: 87, top: 58, d: "1.3s" },
  { left: 72, top: 60, d: "2.6s" },
];
const cq = (n) => `${n}cqw`;

/* A piece of the scene: placed and set at its depth by the wrapper. */
function At({ left, top, width, height, z = 0, children }) {
  return (
    <div className="bs-cs-at" style={{ left: cq(left), top: cq(top), width: width && cq(width), height: height && cq(height), "--z": cq(z) }}>
      {children}
    </div>
  );
}

/* Replaces the logo: the scene is about what the work does for clients. */
function Success() {
  return (
    <div className="bs-cs ch-anim">
      <div className="bs-disc bs-disc--soft" style={{ left: cq(50), top: cq(49), width: cq(60), "--h": cq(11), "--s": cq(3.5) }}>
        <span className="bs-disc-side" />
        <span className="bs-disc-top" />
      </div>
      <div className="bs-disc bs-disc--neon" style={{ left: cq(50), top: cq(47), width: cq(44), "--h": cq(9), "--s": cq(3) }}>
        <span className="bs-disc-side ch-anim" />
        <span className="bs-disc-top" />
      </div>

      <At left={47.5} top={39.5} width={5} height={9} z={-2}>
        <div className="bs-cs-neck" />
      </At>
      <At left={27} top={9} width={46} height={31}>
        <div className="bs-cs-monitor ch-anim">
          <div className="bs-cs-screen">
            <div className="bs-cs-head" />
            <div className="bs-cs-kpis">
              <i />
              <i />
              <i />
            </div>
            <div className="bs-cs-chart">
              {SUCCESS_BARS.map((height, k) => (
                <b key={k} className="ch-anim" style={{ "--v": height, "--d": `${0.8 + k * 0.08}s` }} />
              ))}
            </div>
            <svg className="bs-cs-line" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
              <polyline className="ch-anim" points="4,40 18,32 32,36 46,24 60,28 76,14 96,4" />
            </svg>
          </div>
        </div>
      </At>

      <At left={36} top={0} width={34} height={26} z={10}>
        <div className="bs-cs-arrow-bob ch-anim">
          <svg className="bs-cs-arrow" viewBox="0 0 100 76" aria-hidden="true">
            <defs>
              <linearGradient id="bs-cs-arrow-fill" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#ff8a78" />
                <stop offset="1" stopColor="#d92d20" />
              </linearGradient>
            </defs>
            <g className="ch-anim">
              <polyline
                points="4,70 32,42 46,56 80,22"
                fill="none"
                stroke="url(#bs-cs-arrow-fill)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polygon points="66,12 96,4 88,34" fill="#d92d20" />
            </g>
          </svg>
        </div>
      </At>

      {SUCCESS_REVIEWS.map((review, k) => (
        <At key={k} left={review.left} top={review.top} z={review.z}>
          <div className="bs-cs-review-float ch-anim" style={{ "--f": review.f }}>
            <div className="bs-cs-review ch-anim" style={{ "--d": review.d }}>
              <div className="bs-cs-review-top">
                <span className="bs-cs-avatar">
                  <User aria-hidden="true" />
                </span>
                <span className="bs-cs-stars">
                  {Array.from({ length: 5 }, (_, n) => (
                    <Star key={n} aria-hidden="true" />
                  ))}
                </span>
              </div>
              <i />
              <i />
            </div>
          </div>
        </At>
      ))}

      <At left={80} top={8} z={12}>
        <div className="bs-cs-review-float ch-anim" style={{ "--f": "-1s" }}>
          <span className="bs-cs-tile bs-cs-tile--red ch-anim" style={{ "--d": "1.4s" }}>
            <Handshake aria-hidden="true" />
          </span>
        </div>
      </At>
      <At left={84} top={33} z={6}>
        <div className="bs-cs-review-float ch-anim" style={{ "--f": "-3s" }}>
          <span className="bs-cs-tile ch-anim" style={{ "--d": "1.55s" }}>
            <ThumbsUp aria-hidden="true" />
          </span>
        </div>
      </At>
      {SUCCESS_HEARTS.map((heart, k) => (
        <At key={k} left={heart.left} top={heart.top} width={3.4} height={3.4} z={4}>
          <span className="bs-cs-heart ch-anim" style={{ inset: 0, "--d": heart.d }}>
            <Heart aria-hidden="true" />
          </span>
        </At>
      ))}
    </div>
  );
}

/* ---- Work: isometric project board ---------------------------------- */

/* Platform positions on the 64cqw floor, in the floor's own coordinates. */
const SLABS = {
  servers: { x: 3, y: 3, size: 24, d: "0.3s", f: "0s", red: true },
  chart: { x: 37, y: 3, size: 24, d: "0.45s", f: "-1.2s" },
  phone: { x: 3, y: 37, size: 24, d: "0.6s", f: "-2.4s" },
  screen: { x: 37, y: 37, size: 24, d: "0.75s", f: "-3.6s" },
  hub: { x: 26, y: 26, size: 12, d: "0.9s", f: "-1.8s", red: true },
};
const RACKS = [
  { x: 4, y: 21, h: 7 },
  { x: 10, y: 21, h: 10 },
  { x: 16, y: 21, h: 6 },
];
/* Six by four, a few of them lit red. */
const DOTS = Array.from({ length: 24 }, (_, k) => ({ red: [3, 8, 10, 15, 17, 22].includes(k), d: `${((k * 7) % 11) * 0.2}s` }));

function Slab({ slab, children }) {
  return (
    <div
      className={`bs-slab ch-anim${slab.red ? " bs-slab--red" : ""}`}
      style={{ left: `${slab.x}cqw`, top: `${slab.y}cqw`, width: `${slab.size}cqw`, height: `${slab.size}cqw`, "--d": slab.d }}
    >
      <span className="bs-slab-shadow" />
      <div className="bs-slab-body ch-anim" style={{ "--f": slab.f }}>
        <i className="bs-slab-edge" />
        <i className="bs-slab-edge" />
        <i className="bs-slab-edge" />
        <div className="bs-slab-top">{children}</div>
      </div>
    </div>
  );
}

/* Replaces the logo: the scene is about the work, not the brand. */
function Workbench() {
  return (
    <>
      <div className="bs-iso ch-anim">
        <div className="bs-iso-sway ch-anim">
          <span className="bs-trace bs-trace--h ch-anim" />
          <span className="bs-trace bs-trace--v ch-anim" />

          <Slab slab={SLABS.servers}>
            <div className="bs-stand bs-cloudpanel ch-anim" style={{ "--d": "1s" }}>
              <Cloud aria-hidden="true" />
            </div>
            {RACKS.map((rack, k) => (
              <span
                key={k}
                className="bs-stand bs-rack ch-anim"
                style={{ "--x": `${rack.x}cqw`, "--y": `${rack.y}cqw`, "--h": `${rack.h}cqw`, "--d": `${1.15 + k * 0.1}s` }}
              />
            ))}
          </Slab>

          <Slab slab={SLABS.chart}>
            <div className="bs-stand bs-chartpanel ch-anim" style={{ "--d": "1.15s" }}>
              <svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true">
                <rect className="bs-chart-bar" x="6" y="44" width="10" height="36" />
                <rect className="bs-chart-bar" x="22" y="30" width="10" height="50" />
                <rect className="bs-chart-bar" x="38" y="50" width="10" height="30" />
                <rect className="bs-chart-bar" x="54" y="22" width="10" height="58" />
                <path className="bs-chart-area" d="M0 62 L20 48 L40 56 L60 30 L80 38 L100 10 L100 80 L0 80 Z" />
                <path className="bs-chart-line" d="M0 62 L20 48 L40 56 L60 30 L80 38 L100 10" />
              </svg>
            </div>
          </Slab>

          <Slab slab={SLABS.phone}>
            <div className="bs-flatphone">
              <i />
              <i />
              <i />
              <i />
            </div>
          </Slab>

          <Slab slab={SLABS.screen}>
            <div className="bs-stand bs-screenpanel ch-anim" style={{ "--d": "1.3s" }}>
              <b />
              <i />
              <i />
            </div>
            <span className="bs-pointer ch-anim">
              <MousePointer2 aria-hidden="true" />
            </span>
          </Slab>

          <Slab slab={SLABS.hub}>
            <span className="bs-hub ch-anim" />
            <div className="bs-stand bs-hubicon ch-anim" style={{ "--d": "1.45s" }}>
              <Cloud aria-hidden="true" />
            </div>
          </Slab>
        </div>
      </div>

      <span className="bs-prop bs-compass ch-anim">
        <Compass aria-hidden="true" />
      </span>
      <span className="bs-prop bs-gear bs-gear--a ch-anim">
        <Settings aria-hidden="true" />
      </span>
      <span className="bs-prop bs-gear bs-gear--b ch-anim">
        <Settings aria-hidden="true" />
      </span>
      <span className="bs-prop bs-dots">
        {DOTS.map((dot, k) => (
          <i key={k} className={`ch-anim${dot.red ? " bs-dot-red" : ""}`} style={{ "--d": dot.d }} />
        ))}
      </span>
      <span className="bs-prop bs-sparkle ch-anim">
        <Sparkle aria-hidden="true" />
      </span>
    </>
  );
}

/* ---- Services: service hub ------------------------------------------- */

const cqv = (n) => `${n}cqw`;

/* A box on the floor or on a platform: two walls that face the camera and
   a roof. Its children sit on the roof. */
function HBox({ kind, x, y, w, d, h, delay, front, children }) {
  return (
    <div
      className={`bs-hbox bs-hbox--${kind} ch-anim`}
      style={{ "--x": cqv(x), "--y": cqv(y), "--w": cqv(w), "--d": cqv(d), "--h": cqv(h), "--in": delay }}
    >
      <i className="bs-hbox-w" />
      <i className="bs-hbox-s">{front}</i>
      <i className="bs-hbox-roof" />
      {children}
    </div>
  );
}

/* Something standing on a platform, its bottom edge centred at (cx, cy). */
function Up({ cx, cy, w, h, d, className, children }) {
  return (
    <div className={`bs-up ch-anim ${className}`} style={{ "--cx": cqv(cx), "--cy": cqv(cy), "--w": cqv(w), "--h": cqv(h), "--d": d }}>
      {children}
    </div>
  );
}

function Flat({ cx, cy, w, h, className }) {
  return <div className={`bs-flat ${className}`} style={{ "--cx": cqv(cx), "--cy": cqv(cy), "--w": cqv(w), "--h": cqv(h) }} />;
}

const HUB_LABELS = [
  { lines: ["Website", "Development"], Icon: Globe, left: 10, top: 1, d: "1.6s", f: "0s" },
  { lines: ["Mobile App", "Development"], Icon: Smartphone, left: 66, top: 1, d: "1.75s", f: "-1.2s" },
  { lines: ["Web Application", "Development"], Icon: LayersIcon, left: 1, top: 30, d: "1.9s", f: "-2.4s" },
  { lines: ["Digital Marketing"], Icon: Megaphone, left: 74, top: 24, d: "2.05s", f: "-3.6s" },
];
const HUB_DOTS = [
  { left: 8, top: 30, d: "0s" }, { left: 30, top: 14, d: "0.6s" }, { left: 52, top: 6, d: "1.2s" },
  { left: 90, top: 30, d: "1.8s" }, { left: 94, top: 62, d: "0.4s" }, { left: 40, top: 70, d: "1s" },
  { left: 12, top: 66, d: "1.6s" }, { left: 60, top: 24, d: "2.2s" },
];
/* The four platforms' marks, drawn as simple white shapes on each brand
   colour -- no icon set covers brand logos, so they are inline here. */
const SOCIALS = [
  {
    kind: "ig",
    cx: 3.8,
    mark: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" strokeWidth="2.2" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="2.2" />
        <circle cx="17.3" cy="6.7" r="1.4" fill="#fff" />
      </>
    ),
  },
  {
    kind: "fb",
    cx: 8.6,
    mark: <path fill="#fff" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21z" />,
  },
  {
    kind: "in",
    cx: 13.4,
    mark: (
      <>
        <rect x="4" y="9" width="3.2" height="11" fill="#fff" />
        <circle cx="5.6" cy="5.6" r="1.9" fill="#fff" />
        <path fill="#fff" d="M10 9h3v1.6c.5-.9 1.6-1.9 3.4-1.9 3.3 0 3.6 2.1 3.6 4.6V20h-3.2v-5.8c0-1.4 0-2.9-1.8-2.9s-2 1.3-2 2.8V20H10z" />
      </>
    ),
  },
  {
    kind: "yt",
    cx: 18.2,
    mark: <path fill="#fff" d="M9.5 7.5v9l7.5-4.5z" />,
  },
];


/* Replaces the free-standing logo: the logo sits on the hub the services
   hang off. */
function ServiceHub() {
  return (
    <>
      <span className="bs-hub-glow" />
      <div className="bs-hubiso ch-anim">
        <div className="bs-hubiso-float ch-anim">
          <span className="bs-tube bs-tube--h" />
          <span className="bs-tube bs-tube--v" />

          <Slab slab={{ x: 22, y: 22, size: 20, d: "0.3s", f: "-1s", red: true }}>
            <HBox kind="hub" x={3} y={3} w={14} d={14} h={9} delay="0.8s">
              <span className="bs-roof-logo">
                <img src={logo3d} alt="" draggable="false" />
              </span>
            </HBox>
          </Slab>

          {/* Website: a laptop. */}
          <Slab slab={{ x: 21, y: -5, size: 22, d: "0.45s", f: "0s" }}>
            <Flat cx={11} cy={14.5} w={13} h={4} className="bs-keys" />
            <Up cx={11} cy={11} w={14} h={9} d="1.1s" className="bs-scr bs-scr--site" />
            <Up cx={3.5} cy={6} w={3.5} h={5} d="1.3s" className="bs-plant" />
          </Slab>

          {/* Mobile app: a phone and a card. */}
          <Slab slab={{ x: 47, y: 21, size: 22, d: "0.55s", f: "-1.5s" }}>
            <Up cx={9} cy={12} w={6.4} h={12} d="1.15s" className="bs-scr bs-scr--app" />
            <Up cx={15.5} cy={12} w={5} h={8} d="1.25s" className="bs-scr bs-scr--card" />
            <Up cx={19} cy={6} w={3.5} h={5} d="1.35s" className="bs-plant" />
          </Slab>

          {/* Web application: a monitor, a keyboard and a red block. */}
          <Slab slab={{ x: -5, y: 21, size: 22, d: "0.65s", f: "-3s" }}>
            <HBox kind="red" x={2} y={2} w={4} d={4} h={4} delay="1.2s" />
            <Flat cx={12} cy={14} w={12} h={4} className="bs-keys" />
            <Up cx={12} cy={10} w={14} h={9} d="1.2s" className="bs-scr bs-scr--dash" />
            <Up cx={4} cy={17} w={3.5} h={5} d="1.4s" className="bs-plant" />
          </Slab>

          {/* Digital marketing: megaphone, bars, a target and social tiles. */}
          <Slab slab={{ x: 21, y: 47, size: 22, d: "0.75s", f: "-4.5s" }}>
            <Up cx={5} cy={11} w={6} h={6} d="1.3s" className="bs-mega">
              <Megaphone aria-hidden="true" />
            </Up>
            {[3, 5, 7, 9].map((height, k) => (
              <Up key={k} cx={9.5 + k * 1.9} cy={11} w={1.5} h={height} d={`${1.35 + k * 0.06}s`} className="bs-bar" />
            ))}
            <Up cx={18.5} cy={9} w={6} h={6} d="1.5s" className="bs-target" />
            {SOCIALS.map((social) => (
              <Up key={social.kind} cx={social.cx} cy={19} w={4.4} h={4.4} d="1.6s" className={`bs-social bs-social--${social.kind}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {social.mark}
                </svg>
              </Up>
            ))}
          </Slab>
        </div>
      </div>

      {HUB_DOTS.map((dot, k) => (
        <span key={k} className="bs-hub-dot ch-anim" style={{ left: cqv(dot.left), top: cqv(dot.top), "--d": dot.d }} />
      ))}
      {HUB_LABELS.map(({ lines, Icon, left, top, d, f }) => (
        <div key={lines.join(" ")} className="bs-hlabel-float ch-anim" style={{ left: cqv(left), top: cqv(top), "--f": f }}>
          <div className="bs-hlabel ch-anim" style={{ "--d": d }}>
            <b>
              <Icon aria-hidden="true" />
            </b>
            <span>
              {lines.map((line) => (
                <span key={line} style={{ display: "block" }}>
                  {line}
                </span>
              ))}
            </span>
          </div>
        </div>
      ))}
    </>
  );
}

/* ---- Internships: intern journey ------------------------------------- */

const JOURNEY_STEPS = [
  { word: "Learn", Icon: BookOpen },
  { word: "Practice", Icon: Code },
  { word: "Build", Icon: Settings },
  { word: "Work", sub: "on live projects", Icon: Users },
  { word: "Grow", Icon: BarChart3 },
];
/* What the page promises an intern, each on a floating card. */
const JOURNEY_CARDS = [
  { lines: ["Mentorship", "by Experts"], Icon: Users, left: 0, top: 18, d: "1.8s", f: "0s" },
  { lines: ["Real Client", "Projects"], Icon: Briefcase, left: 0, top: 36, d: "1.95s", f: "-1.4s" },
  { lines: ["Completion", "Certificate"], Icon: Award, left: 2, top: 0, d: "2.1s", f: "-2.8s" },
  { lines: ["Recommendation", "Letter"], Icon: FileText, left: 73, top: 38, d: "2.25s", f: "-0.7s" },
  { lines: ["Career", "Opportunities"], Icon: BarChart3, left: 66, top: 57, d: "2.4s", f: "-2.1s" },
];
const JOURNEY_CUBES = [
  { Icon: Code, left: 8, top: 56, f: "0s" },
  { Icon: Cloud, left: 52, top: 66, f: "-2s" },
  { Icon: BookOpen, left: 90, top: 22, f: "-4s" },
];

/* A student with a backpack, mid-stride, climbing to the right. */
function Student() {
  return (
    <svg viewBox="0 0 40 80" aria-hidden="true">
      <path d="M17 50 L13 64 L10 74" stroke="#26262b" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M22 50 L27 60 L31 68" stroke="#17171a" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M6 74 h8" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <path d="M29 69 h7" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <rect x="8" y="24" width="9" height="18" rx="3" fill="#26262b" />
      <path d="M13 22 h14 a4 4 0 0 1 4 4 v24 h-20 v-24 a4 4 0 0 1 4 -4z" fill="#d92d20" />
      <path d="M28 28 L34 40" stroke="#d92d20" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="34.5" cy="41" r="2" fill="#f2c7a5" />
      <circle cx="21" cy="14" r="7" fill="#f2c7a5" />
      <path d="M14 13 a7 7 0 0 1 14 -2 c-4 -1 -8 0 -9 3 c-2 -1 -3 -1 -5 -1z" fill="#17171a" />
    </svg>
  );
}

/* Replaces the free-standing logo: the logo waits at the top of the climb. */
function Journey() {
  return (
    <>
      <span className="bs-j-glow" />
      <div className="bs-jiso ch-anim">
        <div className="bs-jiso-float ch-anim">
          <HBox kind="base" x={0} y={24} w={52} d={16} h={1.2} delay="0.4s" />
          {JOURNEY_STEPS.map(({ word, sub, Icon }, k) => (
            <HBox
              key={word}
              kind="step"
              x={2 + k * 10}
              y={26}
              w={10}
              d={12}
              h={3.5 + k * 3.2}
              delay={`${0.6 + k * 0.12}s`}
              front={
                <span className="bs-step-word">
                  <Icon aria-hidden="true" />
                  <span>
                    {word}
                    {sub && <small>{sub}</small>}
                  </span>
                </span>
              }
            >
              {k === 1 && (
                <div className="bs-onroof" style={{ "--cx": cqv(5), "--cy": cqv(7), "--uw": cqv(6.5), "--uh": cqv(13), "--d": "1.9s" }}>
                  <div className="bs-student-bob ch-anim">
                    <Student />
                  </div>
                </div>
              )}
            </HBox>
          ))}
          <div className="bs-cyl" style={{ "--x": cqv(50), "--y": cqv(22), "--r": cqv(20), "--top": cqv(17.5) }}>
            {Array.from({ length: 18 }, (_, k) => (
              <i key={k} style={{ "--k": k }} />
            ))}
            <span className="bs-cyl-top ch-anim" />
          </div>
          {/* The logo stands on an invisible box the podium's height, the same
              way the student stands on a step. */}
          <HBox kind="ghost" x={50} y={22} w={20} d={20} h={18.2} delay="1.3s">
            <div className="bs-onroof" style={{ "--cx": cqv(10), "--cy": cqv(7), "--uw": cqv(28), "--uh": cqv(10.7), "--d": "1.7s" }}>
              <img src={logo3d} alt="" draggable="false" />
            </div>
          </HBox>
        </div>
      </div>

      <svg className="bs-j-arrow" viewBox="0 0 100 75" aria-hidden="true">
        <path className="ch-anim" d="M28 61 C 29 50, 42 51, 47 40 S 58 26, 66 18" />
        <polygon className="ch-anim" points="67.4,16.4 66.6,19.8 64.2,17.6" />
      </svg>

      {JOURNEY_CUBES.map(({ Icon, left, top, f }, k) => (
        <span key={k} className="bs-j-cube ch-anim" style={{ left: cqv(left), top: cqv(top), "--f": f }}>
          <Icon aria-hidden="true" />
        </span>
      ))}
      {JOURNEY_CARDS.map(({ lines, Icon, left, top, d, f }) => (
        <div key={lines.join(" ")} className="bs-j-card-float ch-anim" style={{ left: cqv(left), top: cqv(top), "--f": f }}>
          <div className="bs-j-card ch-anim" style={{ "--d": d }}>
            <b>
              <Icon aria-hidden="true" />
            </b>
            <span>
              {lines.map((line) => (
                <span key={line} style={{ display: "block" }}>
                  {line}
                </span>
              ))}
            </span>
          </div>
        </div>
      ))}
    </>
  );
}

/* ---- Careers: career climb ------------------------------------------- */

/* Top step first, so each lower step paints over the one above it. */
const CAREER_STEPS = [
  { word: "Make", sub: "Real Impact", Icon: Trophy, x: 50, y: 28, w: 24, d: "1.05s" },
  { word: "Grow", sub: "with Mentors", Icon: BarChart3, x: 42, y: 37.5, w: 28, d: "0.9s" },
  { word: "Work", sub: "on Real Projects", Icon: Code, x: 34, y: 47.5, w: 32, d: "0.75s" },
  { word: "Learn", Icon: BookOpen, x: 22, y: 58, w: 34, d: "0.6s" },
];
const CAREER_CARDS = [
  { lines: ["Work on", "Live Projects"], Icon: Code, c: "#e5372a", left: 0, top: 12, d: "1.8s", f: "0s" },
  { lines: ["Learn from", "Industry Experts"], Icon: Users, c: "#3b6fe0", left: 4, top: 28, d: "1.95s", f: "-1.3s" },
  { lines: ["Modern", "Technologies"], Icon: Settings, c: "#f59e0b", left: 0, top: 45, d: "2.1s", f: "-2.6s" },
  { lines: ["Career", "Growth"], Icon: Trophy, c: "#e0a800", left: 76, top: 5, d: "2.25s", f: "-0.6s" },
  { lines: ["Real", "Opportunities"], Icon: Target, c: "#e0407a", left: 78, top: 27, d: "2.4s", f: "-1.9s" },
  { lines: ["Supportive", "Team"], Icon: UsersRound, c: "#3b6fe0", left: 78, top: 41, d: "2.55s", f: "-3.2s" },
];

function Plant() {
  return (
    <svg viewBox="0 0 40 70" aria-hidden="true">
      <path d="M20 44 C 8 38, 2 26, 4 12 C 12 20, 18 30, 20 44z" fill="#4f9d62" />
      <path d="M20 44 C 32 38, 38 24, 36 8 C 28 18, 22 30, 20 44z" fill="#5fb574" />
      <path d="M20 46 C 14 34, 16 20, 22 6 C 26 20, 25 34, 20 46z" fill="#3f8a52" />
      <path d="M20 46 C 10 44, 4 40, 0 32 C 10 32, 16 38, 20 46z" fill="#6cc083" />
      <path d="M10 46 h20 l-3 22 h-14z" fill="#f4f4f6" stroke="#dcdee4" strokeWidth="0.8" />
    </svg>
  );
}

/* Replaces the free-standing logo: the logo waits at the top of the climb. */
function CareerClimb() {
  return (
    <>
      <span className="bs-cr bs-cr-glass" style={{ left: cqv(3), top: cqv(1), width: cqv(9), height: cqv(42) }} />
      <span className="bs-cr bs-cr-glass" style={{ left: cqv(14), top: cqv(8), width: cqv(6), height: cqv(30) }} />
      <span className="bs-cr bs-cr-plant ch-anim" style={{ left: cqv(88), top: cqv(20), width: cqv(12), height: cqv(22) }}>
        <Plant />
      </span>

      <svg className="bs-cr bs-cr-trail" viewBox="0 0 100 75" aria-hidden="true">
        <path className="bs-cr-glow" d="M16 73 C 6 67, 12 60, 22 64 S 40 60, 36 53 S 42 44, 50 45 S 62 38, 58 32 S 62 25, 72 25" />
        <path className="bs-cr-core ch-anim" d="M16 73 C 6 67, 12 60, 22 64 S 40 60, 36 53 S 42 44, 50 45 S 62 38, 58 32 S 62 25, 72 25" />
      </svg>

      <div className="bs-disc bs-disc--soft" style={{ left: cqv(58), top: cqv(22), width: cqv(46), "--h": cqv(12), "--s": cqv(3) }}>
        <span className="bs-disc-side" />
        <span className="bs-disc-top" />
      </div>
      <div className="bs-disc bs-disc--neon" style={{ left: cqv(58), top: cqv(16), width: cqv(36), "--h": cqv(9), "--s": cqv(5) }}>
        <span className="bs-disc-side ch-anim" />
        <span className="bs-disc-top" />
      </div>
      <div className="bs-cr bs-cr-logo ch-anim">
        <div className="bs-cr-logo-size">
          <div className="bs-cr-logo-move ch-anim">
            <Logo />
          </div>
        </div>
      </div>

      {CAREER_STEPS.map(({ word, sub, Icon, x, y, w, d }) => (
        <div key={word} className="bs-cr bs-cr-step ch-anim" style={{ "--x": cqv(x), "--y": cqv(y), "--w": cqv(w), "--d": d }}>
          <span className="bs-cr-top" />
          <span className="bs-cr-front">
            <Icon aria-hidden="true" />
            <span>
              {word}
              {sub && <small>{sub}</small>}
            </span>
          </span>
        </div>
      ))}

      <div className="bs-cr bs-cr-student ch-anim">
        <div className="ch-anim">
          <Student />
        </div>
      </div>
      <svg className="bs-cr bs-cr-arrow" viewBox="0 0 100 75" aria-hidden="true">
        <path className="ch-anim" d="M45 43 C 48 39, 50 34, 52 30 S 56 23, 60 21" />
        <polygon className="ch-anim" points="61.6,20.2 60.1,22.5 58.9,20.1" />
      </svg>

      {CAREER_CARDS.map(({ lines, Icon, c, left, top, d, f }) => (
        <div key={lines.join(" ")} className="bs-cr-card-float ch-anim" style={{ left: cqv(left), top: cqv(top), "--f": f }}>
          <div className="bs-cr-card ch-anim" style={{ "--d": d, "--c": c }}>
            <Icon aria-hidden="true" />
            <span>
              <span style={{ display: "block" }}>{lines[0]}</span>
              <strong style={{ display: "block" }}>{lines[1]}</strong>
            </span>
          </div>
        </div>
      ))}

      <span className="bs-cr bs-cr-desk" />
      <div className="bs-cr bs-cr-books">
        <i>IDEAS</i>
        <i>PRODUCTS</i>
        <i>PEOPLE</i>
        <i>GROWTH</i>
      </div>
      <span className="bs-cr bs-cr-pens" />
      <div className="bs-cr bs-cr-laptop">
        <img src={logo3d} alt="" draggable="false" />
      </div>
      <span className="bs-cr bs-cr-plant ch-anim" style={{ left: cqv(0), top: cqv(52), width: cqv(13), height: cqv(23) }}>
        <Plant />
      </span>
    </>
  );
}

/* ---- About: studio showcase ---------------------------------------- */

const SHOWCASE_TILES = [
  { label: "Web Development", Icon: Code, left: 22, top: 5, d: "0.9s", f: "0s" },
  { label: "Mobile Apps", Icon: Smartphone, left: 6, top: 22, d: "1.05s", f: "-1.2s" },
  { label: "Cloud Solutions", Icon: Cloud, left: 68, top: 6, d: "1.2s", f: "-2.4s" },
  { label: "Digital Marketing", Icon: BarChart3, left: 86, top: 18, d: "1.35s", f: "-3.3s" },
];
/* Podiums, drawn back to front: centre x, top, width, ellipse height, side depth. */
const SHOWCASE_DISCS = [
  { x: 50, top: 51, w: 64, h: 12, s: 4, kind: "soft" },
  { x: 50, top: 48.5, w: 52, h: 10, s: 3, kind: "neon" },
  { x: 50, top: 46, w: 38, h: 8, s: 3 },
  { x: 17, top: 58, w: 32, h: 8, s: 2.5, kind: "soft" },
  { x: 84.5, top: 56, w: 22, h: 7, s: 2.5, kind: "soft" },
];
const SHOWCASE_SPHERES = [
  { left: 36, top: 2, size: 2.6, f: "0s" },
  { left: 64, top: 22, size: 2, f: "-1.5s" },
  { left: 22, top: 36, size: 2.2, f: "-2.6s" },
  { left: 60, top: 67, size: 2.4, f: "-0.8s" },
  { left: 94, top: 50, size: 1.8, f: "-3.4s" },
  { left: 45, top: 16, size: 1.4, f: "-2s" },
];
const SHOWCASE_CUBES = [
  { left: 34, top: 64, f: "0s" },
  { left: 55, top: 67, f: "-3s" },
  { left: 70, top: 64, f: "-6s" },
];
const cqw = (n) => `${n}cqw`;

/* Everything flat that sits behind the 3D logo. */
function ShowcaseBack() {
  return (
    <>
      <span className="bs-sc bs-sc-orbit ch-anim" />
      <svg className="bs-sc bs-sc-arcs" viewBox="0 0 100 75" aria-hidden="true">
        <path className="bs-arc ch-anim" d="M13 21 Q14 12 21 10" />
        <path className="bs-arc ch-anim" d="M34 10 Q51 -1 68 11" />
        <path className="bs-arc ch-anim" d="M80 12 Q89 11 91 17" />
      </svg>
      {SHOWCASE_TILES.map(({ label, Icon, left, top, d, f }) => (
        <div key={label} className="bs-sc bs-tile ch-anim" style={{ left: cqw(left), top: cqw(top), "--d": d }}>
          <div className="bs-tile-float ch-anim" style={{ "--f": f }}>
            <span className="bs-tile-box">
              <Icon aria-hidden="true" />
            </span>
            <span className="bs-tile-label">{label}</span>
          </div>
        </div>
      ))}
      {SHOWCASE_DISCS.map((disc, k) => (
        <div
          key={k}
          className={`bs-disc${disc.kind ? ` bs-disc--${disc.kind}` : ""}`}
          style={{ left: cqw(disc.x), top: cqw(disc.top), width: cqw(disc.w), "--h": cqw(disc.h), "--s": cqw(disc.s) }}
        >
          <span className="bs-disc-side ch-anim" />
          <span className="bs-disc-top" />
        </div>
      ))}
    </>
  );
}

/* The devices and drifting shapes, in front of the podium. */
function ShowcaseFront() {
  return (
    <>
      <div className="bs-sc bs-laptop ch-anim">
        <div className="bs-laptop-screen" />
        <div className="bs-laptop-deck" />
      </div>
      <div className="bs-sc bs-phone ch-anim" />
      {SHOWCASE_SPHERES.map((sphere, k) => (
        <span
          key={k}
          className="bs-sc bs-sphere ch-anim"
          style={{ left: cqw(sphere.left), top: cqw(sphere.top), width: cqw(sphere.size), height: cqw(sphere.size), "--f": sphere.f }}
        />
      ))}
      {SHOWCASE_CUBES.map((cube, k) => (
        <span key={k} className="bs-sc bs-cubelet ch-anim" style={{ left: cqw(cube.left), top: cqw(cube.top), "--f": cube.f }}>
          {Array.from({ length: 6 }, (_, n) => (
            <i key={n} />
          ))}
        </span>
      ))}
    </>
  );
}

const ENVIRONMENTS = {
  warp: null,
  work: null,
  hub: null,
  success: null,
  journey: null,
  showcase: null,
  career: null,
};

export function BrandVisual({ variant = "warp", className = "max-w-md" }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const Environment = ENVIRONMENTS[variant];

  /* Pointer parallax through custom properties, not state: pointermove fires
     dozens of times a second and a re-render each time would drop frames. */
  const lean = (x, y) => {
    ref.current?.style.setProperty("--bs-x", `${x}deg`);
    ref.current?.style.setProperty("--bs-y", `${y}deg`);
  };
  const handlePointerMove = (event) => {
    if (reduced || event.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    lean(x * 14, -y * 8);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => lean(0, 0)}
      data-ch-static=""
      className={`bs bs--${variant} mx-auto w-full select-none ${className}`}
      style={{ "--bs-logo": `url(${logo3d})` }}
      aria-hidden="true"
    >
      {!["warp", "showcase", "work", "success", "hub", "journey", "career"].includes(variant) && <span className="bs-glow" />}
      {variant === "showcase" && <ShowcaseBack />}
      {variant === "work" && <Workbench />}
      {variant === "success" && <Success />}
      {variant === "hub" && <ServiceHub />}
      {variant === "journey" && <Journey />}
      {variant === "career" && <CareerClimb />}

      {!["work", "success", "hub", "journey", "career"].includes(variant) && (
      <div className="bs-3d bs-cam">
        <div className="bs-anchor">
          {Environment && <Environment />}

          <div className="bs-hero ch-anim">
            <div className="bs-move ch-anim">
              <Logo />
            </div>
            {variant === "warp" && (
              <div className="bs-chip">Websites · Apps · Web apps · Digital marketing</div>
            )}
          </div>
        </div>
      </div>
      )}

      {variant === "showcase" && <ShowcaseFront />}
    </div>
  );
}
