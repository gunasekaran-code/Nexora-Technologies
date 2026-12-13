import React, { useEffect, useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigationType } from "react-router-dom";

import NexoraTechnologiesLanding from "./NexoraTechnologiesLanding.jsx";
import About from "./About.jsx";
import Careers from "./Careers.jsx";
import Clients from "./Clients.jsx";
import Internships from "./Internships.jsx";
import Services from "./Services.jsx";
// import Team from "./Team.jsx";
import Work from "./Work.jsx";
import ProductDetail from "./ProductDetail.jsx";
import "./index.css";
import { blockDevTools } from "./protect.js";

blockDevTools();

/* A client-side route change keeps the old scroll position, so opening About
   from halfway down the home page used to land halfway down About. Every link
   click (a new history entry, even to the page you are already on) now starts
   at the hero. Links to a section ("#contact") keep their own jump, and
   Back/Forward is left to the browser so it can restore where you were. */
function ScrollToTop() {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (hash || navigationType === "POP") return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [key, hash, navigationType]);

  return null;
}

/* Links to a section now go through the router, so this finds the section once
   it exists. It re-aligns while images settle, and stops when the visitor
   scrolls on their own. */
function ScrollToHash() {
  const { key, hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const id = decodeURIComponent(hash.slice(1));
    let stopped = false;

    const align = () => {
      if (stopped) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    };
    const stop = () => {
      stopped = true;
    };

    const timers = [0, 120, 400, 900, 1600, 2700].map((ms) => setTimeout(align, ms));
    window.addEventListener("load", align, { once: true });
    const userScroll = ["wheel", "touchstart", "keydown"];
    userScroll.forEach((type) => window.addEventListener(type, stop, { once: true, passive: true }));

    return () => {
      stopped = true;
      timers.forEach(clearTimeout);
      window.removeEventListener("load", align);
      userScroll.forEach((type) => window.removeEventListener(type, stop));
    };
  }, [key, hash]);

  return null;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<NexoraTechnologiesLanding />} />
        <Route path="/about" element={<About />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/work" element={<Work />} />
        <Route path="/services" element={<Services />} />
        {/* <Route path="/team" element={<Team />} /> */}
        <Route path="/work/:slug" element={<ProductDetail />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/careers" element={<Careers />} />
        {/* Anything else lands back on the home page rather than a blank screen. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);

