import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Shared 3D motion                                                   */
/* ------------------------------------------------------------------ */

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return reduced;
}

function useInView(active) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!active) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return [ref, inView];
}

export function Reveal({
  children,
  index = 0,
  as: Tag = "div",
  className = "",
  stagger = 80,
  ...rest
}) {
  const motionOk = !usePrefersReducedMotion();
  const [ref, inView] = useInView(motionOk);

  return (
    <Tag
      ref={ref}
      style={motionOk ? { animationDelay: `${index * stagger}ms` } : undefined}
      className={`${className} ${motionOk ? "ch-anim" : ""} ${
        motionOk ? (inView ? "ch-card-in" : "opacity-0") : ""
      }`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const NUMBER_SPLIT = /(\d+(?:\.\d+)?)/g;
const IS_NUMBER = /^\d+(?:\.\d+)?$/;
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

export function CountUp({
  value,
  duration = 1400,
  index = 0,
  stagger = 110,
  as: Tag = "span",
  className = "",
  children,
  ...rest
}) {
  const motionOk = !usePrefersReducedMotion();
  const [ref, inView] = useInView(motionOk);
  const [progress, setProgress] = useState(0);
  const text = String(value);
  const parts = useMemo(() => text.split(NUMBER_SPLIT).filter((part) => part !== ""), [text]);
  const delay = index * stagger;

  useEffect(() => {
    if (!motionOk || !inView || typeof requestAnimationFrame === "undefined") return undefined;

    let frame = 0;
    let started = 0;

    const tick = (now) => {
      if (!started) started = now;
      const elapsed = now - started - delay;
      const t = elapsed <= 0 ? 0 : Math.min(1, elapsed / duration);
      setProgress(easeOutCubic(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [motionOk, inView, duration, delay]);

  const settled = !motionOk || progress >= 1;
  const rendered = settled
    ? text
    : parts
        .map((part) => {
          if (!IS_NUMBER.test(part)) return part;
          const decimals = part.includes(".") ? part.split(".")[1].length : 0;
          return (Number(part) * progress).toFixed(decimals);
        })
        .join("");

  return (
    <Tag ref={ref} className={`tabular-nums ${className}`} {...rest}>
      {settled ? (
        rendered
      ) : (
        <>
          <span aria-hidden="true">{rendered}</span>
          <span className="sr-only">{text}</span>
        </>
      )}
      {children}
    </Tag>
  );
}

const NEUTRAL = { "--ch-rx": "0deg", "--ch-ry": "0deg", "--ch-mx": "50%", "--ch-my": "50%" };

export function TiltCard({
  children,
  className = "",
  as: Tag = "article",
  maxTilt = 8,
  glare = "rgba(217,45,32,0.22)",
  ...rest
}) {
  const motionOk = !usePrefersReducedMotion();
  const ref = useRef(null);

  const setVars = (vars) => {
    const node = ref.current;
    if (!node) return;
    Object.entries(vars).forEach(([key, value]) => node.style.setProperty(key, value));
  };

  const handlePointerMove = (event) => {
    if (!motionOk || event.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    setVars({
      "--ch-ry": `${(x - 0.5) * 2 * maxTilt}deg`,
      "--ch-rx": `${(0.5 - y) * 2 * maxTilt}deg`,
      "--ch-mx": `${x * 100}%`,
      "--ch-my": `${y * 100}%`,
    });
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setVars(NEUTRAL)}
      style={NEUTRAL}
      className={`ch-tilt group/tilt relative ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        style={{
          background: `radial-gradient(340px circle at var(--ch-mx) var(--ch-my), ${glare}, transparent 62%)`,
        }}
      />
      <div className="relative z-20 flex h-full flex-col">{children}</div>
    </Tag>
  );
}

export function TiltStage({ children, className = "", as: Tag = "div", ...rest }) {
  return (
    <Tag className={`ch-tilt-stage ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

const SCENE_SKIP =
  ".ch-anim, .ch-tilt, .ch-tilt-stage, .ch-logo-stage, .ch-plate-stage, .product-card, [data-ch-static]";
const SCENE_CARDS =
  'article, form, details, li[class*="rounded-2xl"], li[class*="rounded-3xl"], div[class*="rounded-3xl"][class*="border"]';
const SCENE_TEXT = [
  ":is(h1, h2)",
  ":is(h1, h2) ~ *",
  '.flex:has(> a[class*="rounded-full"])',
  "*:has(+ :is(h1, h2))",
  "[data-ch-text]",
];
const NO_TILT = "input, textarea, select, iframe";

function queryAll(root, selectors) {
  return selectors.flatMap((selector) => {
    try {
      return Array.from(root.querySelectorAll(selector));
    } catch {
      return [];
    }
  });
}

export function useCinematicScene(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined") return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (typeof IntersectionObserver === "undefined") return undefined;

    const firstSection = root.querySelector("section");
    const marked = new Set();
    const siblingCount = new Map();

    const mark = (el, kind) => {
      if (marked.has(el) || el.closest(SCENE_SKIP)) return;
      if (el.parentElement?.closest(".ch-auto") || el.querySelector(".ch-auto")) return;
      const parent = el.parentElement;
      const i = siblingCount.get(parent) ?? 0;
      siblingCount.set(parent, i + 1);
      el.style.setProperty("--ch-d", `${Math.min(i, 7) * 90}ms`);
      if (kind === "card") el.style.setProperty("--ch-swing", i % 2 ? "12deg" : "-12deg");
      el.classList.add("ch-auto", `ch-auto-${kind}`);
      if (firstSection?.contains(el)) el.classList.add("ch-auto-hero");
      marked.add(el);
    };

    queryAll(root, [SCENE_CARDS]).forEach((el) => mark(el, "card"));
    queryAll(root, SCENE_TEXT).forEach((el) => mark(el, "text"));

    const finish = (event) => {
      const el = event.currentTarget;
      if (event.target !== el) return;
      el.removeEventListener("animationend", finish);
      el.classList.remove("ch-auto", "ch-auto-in", "ch-auto-hero");
      el.style.removeProperty("--ch-d");
      el.style.removeProperty("--ch-swing");
      if (el.classList.contains("ch-auto-card") && !el.querySelector(NO_TILT)) {
        if (getComputedStyle(el).position === "static") el.style.position = "relative";
        el.classList.add("ch-auto-tilt");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          el.addEventListener("animationend", finish);
          el.classList.add("ch-auto-in");
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    marked.forEach((el) => observer.observe(el));

    let active = null;
    const reset = () => {
      if (!active) return;
      active.style.setProperty("--ch-rx", "0deg");
      active.style.setProperty("--ch-ry", "0deg");
      active = null;
    };
    const onPointerMove = (event) => {
      if (event.pointerType === "touch") return;
      const card = event.target.closest?.(".ch-auto-tilt");
      if (card !== active) reset();
      if (!card) return;
      active = card;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--ch-ry", `${(x - 0.5) * 12}deg`);
      card.style.setProperty("--ch-rx", `${(0.5 - y) * 12}deg`);
      card.style.setProperty("--ch-mx", `${x * 100}%`);
      card.style.setProperty("--ch-my", `${y * 100}%`);
    };
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerleave", reset);

    let frame = 0;
    const onScroll = () => {
      if (frame || !firstSection) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const top = firstSection.offsetTop;
        const height = firstSection.offsetHeight || 1;
        const tall = top + height > window.innerHeight + 1;
        const start = tall ? top + height - window.innerHeight * 0.5 : 0;
        const span = Math.max(1, tall ? window.innerHeight * 0.5 : height);
        const p = Math.min(1, Math.max(0, (window.scrollY - start) / span));
        firstSection.style.setProperty("--ch-hero-p", p.toFixed(3));
      });
    };

    if (firstSection) {
      firstSection.classList.add("ch-hero-scene");
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    return () => {
      observer.disconnect();
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [rootRef]);
}
