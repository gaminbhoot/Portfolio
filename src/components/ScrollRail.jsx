import React, { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import "./ScrollRail.css";

// 1:1 ArtCraft scroll-ruler geometry, motion, and look constants.
// TOP_CLEAR leaves room for MinimalLayout's floating menu trigger (top: 24..72px).
const TOP_CLEAR = 76;

const LAYOUT = {
  edgePad: 12,
  railW: 60,
  minorPct: 1,
  labelPct: 5,
  thresholdPct: 14,
  headingPx: 34,
  ridingPx: 20,
  queuePx: 16,
  topPad: 24,
  currentGap: 26,
  queueSlot: 20,
  queuePad: 36,
  textPad: 0,
};

const MOTION = {
  flipZone: 200,
  detachZone: 240,
  stagger: 0.16,
  arc: 28,
  jumpDur: 1.25,
  snapDelay: 400,
  snapDur: 0.7,
  introDur: 1,
  introStagger: 0.01,
  introDelay: 1.1,
  velRadius: 180,
  velMax: 0.6,
  zoomInDelay: 150,
  zoomOutDelay: 150,
  zoomLerp: 10,
  dragLerp: 0.18,
};

const LOOK = {
  minorAlpha: 0.4,
  majorAlpha: 0.8,
  labelAlpha: 0.5,
  minorLen: 10,
  majorLen: 20,
  ghostAlpha: 1,
  ghostThick: 3,
  queueAlpha: 0.35,
  yieldPad: 24,
  needleFadePct: 3,
  bracketAlpha: 0.1,
  mapAlpha: 0.85,
  poolAlpha: 1,
  frostSolid: 40,
  frostGamma: 2.2,
  poolPad: 64,
};

const DARK_THEME = {
  bg: "#000000",
  ink: "#f2f1ee",
  inkStrong: "#ffffff",
  accent: "#ffffff",
  accentInk: "#ffffff",
  accentGlow: "0 0 6px rgba(255, 255, 255, 0.45)",
};

const LIGHT_THEME = {
  bg: "#ffffff",
  ink: "#101014",
  inkStrong: "#000000",
  accent: "#000000",
  accentInk: "#000000",
  accentGlow: "0 0 4px rgba(0, 0, 0, 0.15)",
};

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function rulerMap(vh, edgePad) {
  const base = TOP_CLEAR + edgePad;
  const span = Math.max(1, vh - TOP_CLEAR - 2 * edgePad);
  return {
    base,
    span,
    drift: (p) => base - p * (TOP_CLEAR + 2 * edgePad),
  };
}

function frostMask(solidPct, gamma) {
  const stops = [`black ${solidPct.toFixed(0)}%`];
  for (let i = 1; i < 8; i++) {
    const t = i / 8;
    const alpha = Math.pow(1 - t, gamma);
    const pct = solidPct + t * (100 - solidPct);
    stops.push(`rgba(0,0,0,${alpha.toFixed(3)}) ${pct.toFixed(1)}%`);
  }
  stops.push("transparent 100%");
  return `linear-gradient(to left, ${stops.join(", ")})`;
}

function poolMask(originY) {
  return `radial-gradient(100% 100% at 100% ${originY}, black 38%, rgba(0,0,0,0.82) 56%, rgba(0,0,0,0.48) 72%, rgba(0,0,0,0.2) 86%, rgba(0,0,0,0.05) 94%, transparent 97%)`;
}

function seamMask(startY, height, bounds) {
  const bands = [];
  const pad = 34;
  for (const seam of [bounds.aboutTop, bounds.footerTop]) {
    const local = seam - startY;
    if (local > -pad && local < height + pad) {
      const a = Math.max(0, local - pad);
      const b = Math.max(0, Math.min(height, local - 8));
      const c = Math.max(0, Math.min(height, local + 8));
      const d = Math.min(height, local + pad);
      bands.push([a, b, c, d]);
    }
  }
  if (!bands.length) return "none";
  bands.sort((x, y) => x[0] - y[0]);
  const stops = ["black 0px"];
  for (const [a, b, c, d] of bands) {
    stops.push(`black ${a.toFixed(1)}px`, `transparent ${b.toFixed(1)}px`, `transparent ${c.toFixed(1)}px`, `black ${d.toFixed(1)}px`);
  }
  stops.push(`black ${height.toFixed(1)}px`);
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}

function splitSurfaceGradient(darkAlpha, lightAlpha, darkEnd, lightEnd) {
  const d = darkEnd.toFixed(1);
  const l = lightEnd.toFixed(1);
  return `linear-gradient(to bottom, rgba(0,0,0,${darkAlpha}) 0px, rgba(0,0,0,${darkAlpha}) ${d}px, rgba(255,255,255,${lightAlpha}) ${d}px, rgba(255,255,255,${lightAlpha}) ${l}px, rgba(0,0,0,${darkAlpha}) ${l}px)`;
}

function measureHeadingMetrics(labels) {
  const probe = document.createElement("div");
  probe.className = "ruler-heading-font";
  probe.style.cssText =
    "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre;font-size:100px;line-height:1;";
  document.body.appendChild(probe);

  const metrics = {};
  for (const label of labels) {
    probe.textContent = "";
    const spans = label.split("").map((ch) => {
      const span = document.createElement("span");
      span.textContent = ch;
      probe.appendChild(span);
      return span;
    });
    const adv = spans.map((el) => el.getBoundingClientRect().width / 100);
    const cum = [];
    let total = 0;
    for (const width of adv) {
      cum.push(total);
      total += width;
    }
    metrics[label] = { adv, cum, total };
  }

  probe.remove();
  return metrics;
}

const isDarkAt = (y, bounds) => y < bounds.aboutTop || y >= bounds.footerTop;

let hasPlayedRulerIntro = false;

export default function ScrollRail({ sections, lenisRef, hidden = false }) {
  const [mode, setMode] = useState(null);
  const [geom, setGeom] = useState({ docH: 0, vh: 0, vw: 0, aboutDocTop: 0, footerDocTop: 999999 });
  const [measuredSections, setMeasuredSections] = useState([]);
  const [metrics, setMetrics] = useState(null);

  const trackRef = useRef(null);
  const frostRef = useRef(null);
  const frostBlurRef = useRef(null);
  const scaleRef = useRef(null);
  const needleRef = useRef(null);
  const needleLineRef = useRef(null);
  const readoutRef = useRef(null);
  const bracketRef = useRef(null);
  const bracketFillRef = useRef(null);
  const bracketTopRef = useRef(null);
  const bracketBotRef = useRef(null);
  const ghostWrapRef = useRef(null);
  const ghostLineRef = useRef(null);

  const topPoolRef = useRef(null);
  const topPoolBlurRef = useRef(null);
  const bottomPoolRef = useRef(null);
  const bottomPoolBlurRef = useRef(null);
  const staticNavRef = useRef(null);
  const staticPoolRef = useRef(null);

  const tickWrapRefs = useRef([]);
  const tickLineRefs = useRef([]);
  const tickNumRefs = useRef([]);
  const digitColRefs = useRef([]);
  const headingRefs = useRef([]);

  const zoomRef = useRef({ target: 0, p: 0, dragging: false });
  const occupancyRef = useRef({ spans: [] });
  const hoveredIndexRef = useRef(-1);
  const hoverAmounts = useMemo(() => new Float32Array(measuredSections.length), [measuredSections.length]);
  const flashUntil = useMemo(() => new Float32Array(measuredSections.length), [measuredSections.length]);

  const stateRef = useRef({
    vel: 0,
    lastY: 0,
    introDone: false,
    prevDigits: [-1, -1, -1],
    prevPct: -1,
    readoutAbove: false,
    needleThemeDark: null,
    geom: { docH: 0, vh: 0, vw: 0, aboutDocTop: 0, footerDocTop: 999999 },
    sections: [],
    metrics: null,
    hidden: false,
    zoomIntent: false,
    keyboardFocus: false,
    zoomTimer: 0,
    zoomWrote: false,
    ghostActive: false,
    ghostVisible: false,
    ghostY: 0,
    ghostDark: null,
    dragStartY: 0,
    dragMoved: 0,
    snapSince: null,
    snapping: false,
    armed: true,
    jumping: false,
    dirty: true,
    running: false,
    frostKey: "",
    topPoolKey: "",
    botPoolKey: "",
    scaleTf: "",
    needleTf: "",
    needleOp: "",
    bracketVisible: false,
    tickCache: [],
    numCache: [],
    letterCache: [],
  });

  stateRef.current.geom = geom;
  stateRef.current.sections = measuredSections;
  stateRef.current.metrics = metrics;
  stateRef.current.hidden = hidden;

  const wakeRef = useRef(() => {});

  // Match ArtCraft eligibility: desktop fine pointer >= 1024px, full vs static reduced-motion.
  useEffect(() => {
    const isMobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const mqDesktop = window.matchMedia("(pointer: fine) and (hover: hover) and (min-width: 1024px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const updateMode = () => {
      setMode(!isMobileUA && mqDesktop.matches ? (mqMotion.matches ? "full" : "static") : null);
    };
    updateMode();
    mqDesktop.addEventListener("change", updateMode);
    mqMotion.addEventListener("change", updateMode);
    return () => {
      mqDesktop.removeEventListener("change", updateMode);
      mqMotion.removeEventListener("change", updateMode);
    };
  }, []);

  useEffect(() => {
    const st = stateRef.current;
    const zoom = zoomRef.current;
    return () => {
      window.clearTimeout(st.zoomTimer);
      zoom.target = 0;
      zoom.p = 0;
      zoom.dragging = false;
    };
  }, []);

  useEffect(() => {
    if (!mode) return undefined;
    const root = document.documentElement;
    root.dataset.ruler = mode === "full" ? "on" : "static";
    root.dataset.rulerSide = "right";
    root.style.setProperty("--ruler-rail", `${LAYOUT.railW}px`);
    return () => {
      delete root.dataset.ruler;
      delete root.dataset.rulerSide;
      root.style.removeProperty("--ruler-rail");
    };
  }, [mode]);

  // Measure page geometry, surface seams, and section anchors once per resize/layout change.
  useEffect(() => {
    if (!mode) return undefined;
    const measure = () => {
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const aboutEl = document.getElementById("about");
      const footerEl = document.querySelector("footer");
      const aboutDocTop = aboutEl ? aboutEl.getBoundingClientRect().top + scrollY : 0;
      const footerDocTop = footerEl ? footerEl.getBoundingClientRect().top + scrollY : docH + 1000;

      setGeom((prev) =>
        prev.docH === docH &&
        prev.vh === vh &&
        prev.vw === vw &&
        Math.abs(prev.aboutDocTop - aboutDocTop) < 0.5 &&
        Math.abs(prev.footerDocTop - footerDocTop) < 0.5
          ? prev
          : { docH, vh, vw, aboutDocTop, footerDocTop }
      );

      const nextSections = [];
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        nextSections.push({
          id: sec.id,
          name: sec.name,
          label: sec.name.toUpperCase(),
          index: nextSections.length,
          anchor: rect.top + scrollY,
          bottom: rect.bottom + scrollY,
        });
      }
      setMeasuredSections((prev) => {
        if (
          prev.length === nextSections.length &&
          prev.every((s, i) => Math.abs(s.anchor - nextSections[i].anchor) < 0.5 && Math.abs(s.bottom - nextSections[i].bottom) < 0.5)
        ) {
          return prev;
        }
        return nextSections;
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [mode, sections]);

  const labelKey = measuredSections.map((s) => s.label).join("|");
  useEffect(() => {
    if (mode !== "full" || !measuredSections.length) return undefined;
    let cancelled = false;
    const run = () => {
      if (!cancelled) setMetrics(measureHeadingMetrics(measuredSections.map((s) => s.label)));
    };
    const ready = document.fonts?.ready;
    if (ready) ready.then(run).catch(run);
    else run();
    document.fonts?.addEventListener?.("loadingdone", run);
    return () => {
      cancelled = true;
      document.fonts?.removeEventListener?.("loadingdone", run);
    };
  }, [mode, labelKey, measuredSections]);

  const poolDims = useMemo(() => {
    let maxHeadingWidth = 260;
    if (metrics) {
      for (const sec of measuredSections) {
        const m = metrics[sec.label];
        if (m) maxHeadingWidth = Math.max(maxHeadingWidth, m.total * LAYOUT.headingPx);
      }
    }
    const poolW = maxHeadingWidth + LAYOUT.railW + LAYOUT.textPad + LOOK.poolPad;
    const topPoolH =
      TOP_CLEAR +
      LAYOUT.topPad +
      Math.max(0, measuredSections.length - 1) * LAYOUT.queueSlot +
      LAYOUT.currentGap +
      LAYOUT.headingPx +
      LOOK.poolPad;
    const botPoolH = LAYOUT.queuePad + measuredSections.length * LAYOUT.queueSlot + LOOK.poolPad;
    return { poolW, topPoolH, botPoolH };
  }, [metrics, measuredSections]);
  const { poolW, topPoolH, botPoolH } = poolDims;

  const ticks = useMemo(() => {
    if (!mode || !geom.docH) return [];
    const list = [];
    for (let pct = 0; pct <= 100 + 1e-6; pct += LAYOUT.minorPct) {
      const rounded = Math.round(pct * 100) / 100;
      const major = Math.abs(rounded % LAYOUT.labelPct) < 1e-6;
      list.push({
        pct: rounded,
        docY: (rounded / 100) * geom.docH,
        major,
        alpha: major ? LOOK.majorAlpha : LOOK.minorAlpha,
      });
    }
    tickWrapRefs.current.length = list.length;
    tickLineRefs.current.length = list.length;
    tickNumRefs.current.length = list.length;
    stateRef.current.tickCache = list.map(() => ({ y: NaN, scaleX: NaN, opacity: NaN, dark: null }));
    stateRef.current.numCache = list.map(() => ({ opacity: NaN, dark: null }));
    return list;
  }, [mode, geom.docH]);

  // Intro tick cascade.
  useEffect(() => {
    if (mode !== "full" || !ticks.length) return undefined;
    const lines = tickLineRefs.current.filter(Boolean);
    if (!lines.length) return undefined;

    if (hasPlayedRulerIntro) {
      gsap.set(lines, { scaleX: 1 });
      lines.forEach((el, idx) => {
        el.style.opacity = String(ticks[idx]?.alpha ?? 0.4);
      });
      stateRef.current.introDone = true;
      stateRef.current.dirty = true;
      wakeRef.current();
      return undefined;
    }

    hasPlayedRulerIntro = true;
    stateRef.current.introDone = false;
    gsap.set(lines, { scaleX: 0, opacity: 0 });

    const tl = gsap.timeline();
    tl.to({}, { duration: MOTION.introDelay });
    tl.to(lines, {
      scaleX: 1,
      opacity: (i) => ticks[i]?.alpha ?? 0.4,
      duration: MOTION.introDur,
      stagger: MOTION.introStagger,
      ease: "power3.out",
      overwrite: true,
      onComplete: () => {
        stateRef.current.introDone = true;
        stateRef.current.dirty = true;
        wakeRef.current();
      },
    });

    const fastForward = () => tl.timeScale(6);
    window.addEventListener("wheel", fastForward, { passive: true });
    window.addEventListener("pointerdown", fastForward, { passive: true });
    window.addEventListener("keydown", fastForward);
    window.addEventListener("touchstart", fastForward, { passive: true });

    return () => {
      window.removeEventListener("wheel", fastForward);
      window.removeEventListener("pointerdown", fastForward);
      window.removeEventListener("keydown", fastForward);
      window.removeEventListener("touchstart", fastForward);
      tl.kill();
      stateRef.current.introDone = true;
    };
  }, [mode, ticks]);

  // Static reduced-motion mode surface contrast sync (zero ticker overhead).
  useEffect(() => {
    if (mode !== "static" || !geom.vh || !measuredSections.length) return undefined;
    const syncStaticTone = () => {
      const bounds = {
        aboutTop: geom.aboutDocTop - window.scrollY,
        footerTop: geom.footerDocTop - window.scrollY,
      };
      const dark = isDarkAt(geom.vh - LAYOUT.queuePad - 40, bounds);
      if (staticPoolRef.current) {
        staticPoolRef.current.style.backgroundColor = dark ? "rgba(0, 0, 0, 0.85)" : "rgba(255, 255, 255, 0.88)";
      }
      if (staticNavRef.current) {
        staticNavRef.current.style.color = dark ? "#f2f1ee" : "#101014";
      }
    };
    syncStaticTone();
    window.addEventListener("scroll", syncStaticTone, { passive: true });
    return () => window.removeEventListener("scroll", syncStaticTone);
  }, [mode, geom, measuredSections.length]);

  // Unified, idle-sleeping animation loop driving headings, ruler, ticks, and contrast pools.
  useEffect(() => {
    if (!mode || !geom.docH) return undefined;
    const isFull = mode === "full";

    const stopLoop = () => {
      if (stateRef.current.running) {
        stateRef.current.running = false;
        gsap.ticker.remove(tick);
      }
    };

    const tick = (_time, deltaMs) => {
      if (document.hidden) {
        stopLoop();
        return;
      }

      const st = stateRef.current;
      const { docH, vh, vw, aboutDocTop, footerDocTop } = st.geom;
      if (!vh) return;

      const dt = Math.min(deltaMs / 1000, 0.1) || 0.016;
      const scrollY = window.scrollY;
      const scrollMoved = Math.abs(scrollY - st.lastY) > 0.05;
      const rawVel = (scrollY - st.lastY) / dt;
      st.lastY = scrollY;
      const velRate = scrollMoved ? 6 : 14;
      st.vel += (rawVel - st.vel) * (1 - Math.exp(-velRate * dt));
      if (!scrollMoved && Math.abs(st.vel) < 12) st.vel = 0;

      const maxScroll = Math.max(1, docH - vh);
      const progress = clamp01(scrollY / maxScroll);
      const map = rulerMap(vh, LAYOUT.edgePad);
      const drift = map.drift(progress);
      const bounds = { aboutTop: aboutDocTop - scrollY, footerTop: footerDocTop - scrollY };
      const now = performance.now();

      if (isFull) {
        zoomRef.current.target = !st.hidden && (st.zoomIntent || st.keyboardFocus || zoomRef.current.dragging) ? 1 : 0;
        zoomRef.current.p += (zoomRef.current.target - zoomRef.current.p) * (1 - Math.exp(-MOTION.zoomLerp * dt));
        if (zoomRef.current.target === 0 && zoomRef.current.p < 5e-4) zoomRef.current.p = 0;
        if (zoomRef.current.target === 1 && zoomRef.current.p > 0.9995) zoomRef.current.p = 1;
      } else {
        zoomRef.current.p = 0;
      }

      const zoomP = isFull ? zoomRef.current.p : 0;
      const zoomEase = easeInOutCubic(zoomP);
      const zoomActive = isFull && zoomP !== zoomRef.current.target;

      // 1. Update section headings & rail occupancy spans (before tick proximity yield).
      let headingsSettled = true;
      const secs = st.sections;
      const met = st.metrics;

      if (isFull && met && secs.length) {
        const thresholdLine = Math.max(TOP_CLEAR + LAYOUT.topPad + 16, (LAYOUT.thresholdPct / 100) * vh);
        const topBase = TOP_CLEAR + LAYOUT.topPad;
        const queueBase = vh - LAYOUT.queuePad;
        const D = LAYOUT.headingPx;
        const ridingScale = LAYOUT.ridingPx / D;
        const queueScale = LAYOUT.queuePx / D;
        const railCenterX = vw - LAYOUT.railW / 2;

        const layout = secs.map((sec, idx) => {
          const m = met[sec.label];
          const rideLen = (m?.total ?? 0) * D * ridingScale;
          const v = sec.anchor - scrollY + drift;
          let flipP = 0;
          let detachP = 0;
          let scrollFlip = null;

          if (idx === 0) {
            flipP = 1;
            detachP = 1;
          } else {
            flipP = clamp01((thresholdLine + MOTION.flipZone - v) / MOTION.flipZone);
            if (sec.anchor - maxScroll > thresholdLine) {
              const start = Math.min(sec.bottom - vh, maxScroll - 24);
              const span = Math.max(24, maxScroll - start);
              flipP = Math.max(flipP, clamp01((scrollY - start) / span));
              scrollFlip = { start, end: maxScroll };
            }
          }

          return { v, rideLen, flipP, scrollFlip, detachP, yq: queueBase };
        });

        let queuedCount = 0;
        for (let i = secs.length - 1; i >= 1; i--) {
          const entry = layout[i];
          entry.yq = queueBase - LAYOUT.queueSlot * queuedCount;
          entry.detachP = clamp01((entry.yq + MOTION.detachZone - (entry.v + entry.rideLen)) / MOTION.detachZone);
          queuedCount += 1 - entry.detachP;
        }

        occupancyRef.current.spans.length = 0;

        let flippedCount = 0;
        let partialFlipSum = 0;
        for (const entry of layout) {
          if (entry.flipP >= 1) flippedCount++;
          else if (entry.flipP > 0) partialFlipSum += entry.flipP;
        }

        let maxTopPool = 0;
        let maxBottomPool = 0;
        for (let i = 0; i < layout.length; i++) {
          if (layout[i].flipP > maxTopPool) maxTopPool = layout[i].flipP;
          if (i > 0) {
            const queueStrength = 1 - layout[i].detachP;
            if (queueStrength > maxBottomPool) maxBottomPool = queueStrength;
          }
        }

        if (topPoolRef.current) {
          const op = LOOK.poolAlpha * maxTopPool * (1 - zoomEase);
          if (op <= 0.001) {
            if (st.topPoolKey !== "off") {
              st.topPoolKey = "off";
              topPoolRef.current.style.visibility = "hidden";
              topPoolRef.current.style.opacity = "0";
            }
          } else {
            const darkEnd = Math.max(0, Math.min(topPoolH, bounds.aboutTop));
            const lightEnd = Math.max(darkEnd, Math.min(topPoolH, bounds.footerTop));
            const key = `1|${op.toFixed(2)}|${Math.round(darkEnd)}|${Math.round(lightEnd)}`;
            if (key !== st.topPoolKey) {
              st.topPoolKey = key;
              topPoolRef.current.style.visibility = "visible";
              topPoolRef.current.style.opacity = String(op);
              topPoolRef.current.style.background = splitSurfaceGradient("0.82", "0.88", darkEnd, lightEnd);
              if (topPoolBlurRef.current) {
                const mask = seamMask(0, topPoolH, bounds);
                topPoolBlurRef.current.style.maskImage = mask;
                topPoolBlurRef.current.style.webkitMaskImage = mask;
              }
            }
          }
        }

        if (bottomPoolRef.current) {
          const op = LOOK.poolAlpha * maxBottomPool * (1 - zoomEase);
          if (op <= 0.001) {
            if (st.botPoolKey !== "off") {
              st.botPoolKey = "off";
              bottomPoolRef.current.style.visibility = "hidden";
              bottomPoolRef.current.style.opacity = "0";
            }
          } else {
            const botStart = vh - botPoolH;
            const darkEnd = Math.max(0, Math.min(botPoolH, bounds.aboutTop - botStart));
            const lightEnd = Math.max(darkEnd, Math.min(botPoolH, bounds.footerTop - botStart));
            const key = `1|${op.toFixed(2)}|${Math.round(darkEnd)}|${Math.round(lightEnd)}`;
            if (key !== st.botPoolKey) {
              st.botPoolKey = key;
              bottomPoolRef.current.style.visibility = "visible";
              bottomPoolRef.current.style.opacity = String(op);
              bottomPoolRef.current.style.background = splitSurfaceGradient("0.82", "0.88", darkEnd, lightEnd);
              if (bottomPoolBlurRef.current) {
                const mask = seamMask(botStart, botPoolH, bounds);
                bottomPoolBlurRef.current.style.maskImage = mask;
                bottomPoolBlurRef.current.style.webkitMaskImage = mask;
              }
            }
          }
        }

        const posHoriz = (m, letterIdx, y, scale, alpha) => {
          const centerOffset = (m.cum[letterIdx] + m.adv[letterIdx] / 2) * D * scale;
          const fromRight = LAYOUT.railW + LAYOUT.textPad + (m.total * D * scale - centerOffset);
          return { x: vw - fromRight, y, rot: 0, scale, alpha };
        };

        const posVert = (m, letterIdx, topY) => ({
          x: railCenterX,
          y: topY + (m.total - m.cum[letterIdx] - m.adv[letterIdx] / 2) * D * ridingScale,
          rot: -90,
          scale: ridingScale,
          alpha: LOOK.queueAlpha,
        });

        for (let i = 0; i < secs.length; i++) {
          const sec = secs[i];
          const m = met[sec.label];
          const refEntry = headingRefs.current[i];
          if (!m || !refEntry) continue;

          const { v, rideLen, flipP, detachP, yq } = layout[i];
          const letterCount = m.adv.length;
          const hoverTarget = hoveredIndexRef.current === i ? 1 : 0;
          hoverAmounts[i] += (hoverTarget - hoverAmounts[i]) * (1 - Math.exp(-dt / 0.08));
          if (Math.abs(hoverTarget - hoverAmounts[i]) < 0.002) {
            hoverAmounts[i] = hoverTarget;
          } else {
            headingsSettled = false;
          }
          const hoverAmt = hoverAmounts[i];
          const flashAmt = clamp01((flashUntil[i] - now) / 350);
          if (flashUntil[i] > now - 32) headingsSettled = false;

          let t;
          let fromFn;
          let toFn;
          let reverseOrder = false;

          if (flipP > 0) {
            t = flipP;
            reverseOrder = true;
            fromFn = (li) => posVert(m, li, v);
            if (flipP >= 1) {
              const settle = i === flippedCount - 1 ? partialFlipSum : 1;
              const targetY = topBase + i * LAYOUT.queueSlot + LAYOUT.currentGap * (1 - settle);
              const targetScale = 1 - (1 - queueScale) * settle;
              const targetAlpha = 1 - (1 - LOOK.queueAlpha) * settle;
              toFn = (li) => posHoriz(m, li, targetY, targetScale, targetAlpha);
            } else {
              toFn = (li) => posHoriz(m, li, topBase + i * LAYOUT.queueSlot + LAYOUT.currentGap, 1, 1);
            }
          } else if (detachP < 1) {
            t = detachP;
            reverseOrder = true;
            const slotRailTop = yq - rideLen;
            fromFn = (li) => posHoriz(m, li, yq, queueScale, LOOK.queueAlpha);
            toFn = (li) => posVert(m, li, slotRailTop);
          } else {
            t = 1;
            fromFn = (li) => posVert(m, li, v);
            toFn = fromFn;
          }

          const stag = MOTION.stagger;
          const totalWindow = 1 + (letterCount - 1) * stag;
          const overviewY = map.base + (i === 0 ? 0 : sec.anchor / docH) * map.span;

          let minX = Infinity;
          let maxX = -Infinity;
          let minY = Infinity;
          let maxY = -Infinity;
          let maxAlpha = 0;

          const lCache = (st.letterCache[i] ??= []);

          for (let li = 0; li < letterCount; li++) {
            const el = refEntry.letters[li];
            if (!el) continue;

            const orderIdx = reverseOrder ? letterCount - 1 - li : li;
            const localP = clamp01(t * totalWindow - orderIdx * stag);
            const eased = easeInOutCubic(localP);
            const p0 = fromFn(li);
            const p1 = toFn(li);

            const ctrlX = (p0.x + p1.x) / 2 - MOTION.arc;
            const ctrlY = (p0.y + p1.y) / 2;
            const inv = 1 - eased;

            let x = inv * inv * p0.x + 2 * inv * eased * ctrlX + eased * eased * p1.x;
            let y = inv * inv * p0.y + 2 * inv * eased * ctrlY + eased * eased * p1.y;
            let rot = p0.rot + (p1.rot - p0.rot) * eased;
            let scale = p0.scale + (p1.scale - p0.scale) * eased;
            let alpha = p0.alpha + (p1.alpha - p0.alpha) * eased;

            if (zoomEase > 0) {
              const ov = posHoriz(m, li, overviewY, queueScale, LOOK.mapAlpha);
              x += (ov.x - x) * zoomEase;
              y += (ov.y - y) * zoomEase;
              rot *= 1 - zoomEase;
              scale += (ov.scale - scale) * zoomEase;
              alpha += (ov.alpha - alpha) * zoomEase;
            }

            const cache = (lCache[li] ??= { tf: "", color: "", dark: null, op: "" });
            const tf = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${rot.toFixed(
              2
            )}deg) scale(${scale.toFixed(4)})`;
            if (cache.tf !== tf) {
              cache.tf = tf;
              el.style.transform = tf;
            }
            if (cache.op !== "1") {
              cache.op = "1";
              el.style.opacity = "1";
            }

            const dark = isDarkAt(y, bounds);
            const theme = dark ? DARK_THEME : LIGHT_THEME;
            const finalAlpha = clamp01(alpha + (1 - alpha) * hoverAmt);
            const baseColor =
              finalAlpha >= 0.995
                ? theme.inkStrong
                : `color-mix(in srgb, ${theme.inkStrong} ${(100 * finalAlpha).toFixed(1)}%, ${theme.bg})`;
            const color =
              flashAmt > 0.01
                ? `color-mix(in srgb, ${theme.accentInk} ${(70 * flashAmt).toFixed(0)}%, ${baseColor})`
                : baseColor;

            if (cache.color !== color) {
              cache.color = color;
              el.style.color = color;
            }
            if (cache.dark !== dark) {
              cache.dark = dark;
              el.style.textShadow = `0 0 4px ${theme.bg}, 0 0 10px ${theme.bg}`;
            }

            if (alpha > maxAlpha) maxAlpha = alpha;

            const halfW = (m.adv[li] * D * scale) / 2 + 2;
            const halfH = (D * scale) / 2 + 2;
            const vertical = Math.abs(rot) > 45;
            const bx = vertical ? halfH : halfW;
            const by = vertical ? halfW : halfH;
            if (x - bx < minX) minX = x - bx;
            if (x + bx > maxX) maxX = x + bx;
            if (y - by < minY) minY = y - by;
            if (y + by > maxY) maxY = y + by;
          }

          const railOcc = i === 0 ? 0 : detachP * (1 - flipP);
          if (railOcc > 0.02) {
            occupancyRef.current.spans.push({
              top: v,
              bottom: v + rideLen,
              k: railOcc,
            });
          }

          if (refEntry.hit && Number.isFinite(minX)) {
            const left = `${(minX - 2).toFixed(1)}px`;
            const top = `${(minY - 2).toFixed(1)}px`;
            const width = `${(maxX - minX + 4).toFixed(1)}px`;
            const height = `${(maxY - minY + 4).toFixed(1)}px`;
            const pe = maxAlpha > 0.05 && !st.hidden ? "auto" : "none";
            if (refEntry.lastBox !== `${left}|${top}|${width}|${height}|${pe}`) {
              refEntry.lastBox = `${left}|${top}|${width}|${height}|${pe}`;
              refEntry.hit.style.left = left;
              refEntry.hit.style.top = top;
              refEntry.hit.style.width = width;
              refEntry.hit.style.height = height;
              refEntry.hit.style.pointerEvents = pe;
            }
          }
        }

        // Auto-snap half-finished flips when scroll settles.
        const lenis = lenisRef?.current;
        const halfIdx = layout.findIndex((entry) => entry.flipP > 0.04 && entry.flipP < 0.96);

        if (zoomRef.current.dragging) st.armed = true;

        if (st.snapping) {
          if (halfIdx < 0) st.snapping = false;
          else headingsSettled = false;
        } else if (
          !st.hidden &&
          halfIdx >= 0 &&
          st.armed &&
          !st.jumping &&
          Math.abs(st.vel) < 30 &&
          lenis &&
          !zoomRef.current.dragging &&
          zoomRef.current.p < 0.3
        ) {
          headingsSettled = false;
          if (st.snapSince === null) {
            st.snapSince = now;
          } else if (now - st.snapSince > MOTION.snapDelay) {
            const entry = layout[halfIdx];
            const sec = secs[halfIdx];
            let target;
            if (entry.scrollFlip) {
              target = entry.flipP >= 0.5 ? entry.scrollFlip.end + 4 : entry.scrollFlip.start - 4;
            } else {
              const desiredV = entry.flipP >= 0.5 ? thresholdLine - 4 : thresholdLine + MOTION.flipZone + 4;
              target = sec.anchor + drift - desiredV;
            }

            const flipRange = (s, l) => {
              const yFlip = s.anchor + drift - thresholdLine - 0.04 * MOTION.flipZone;
              const yUnflip = s.anchor + drift - thresholdLine - 0.96 * MOTION.flipZone;
              if (!l.scrollFlip) return { yFlip, yUnflip };
              const span = l.scrollFlip.end - l.scrollFlip.start;
              return {
                yFlip: Math.min(yFlip, l.scrollFlip.start + 0.96 * span),
                yUnflip: Math.min(yUnflip, l.scrollFlip.start + 0.04 * span),
              };
            };

            let clamped = target;
            for (let j = 0; j < layout.length; j++) {
              if (j === halfIdx || j === 0) continue;
              const range = flipRange(secs[j], layout[j]);
              if (layout[j].flipP >= 0.96) clamped = Math.max(clamped, range.yFlip + 2);
              else if (layout[j].flipP <= 0.04) clamped = Math.min(clamped, range.yUnflip - 2);
            }

            const selfRange = flipRange(sec, entry);
            const fits = entry.flipP >= 0.5 ? clamped >= selfRange.yFlip : clamped <= selfRange.yUnflip;
            const finalTarget = Math.max(0, Math.min(maxScroll, fits ? clamped : target));

            st.snapping = true;
            st.armed = false;
            st.snapSince = null;
            lenis.scrollTo(finalTarget, {
              duration: MOTION.snapDur,
              easing: easeInOutCubic,
              onComplete: () => {
                st.snapping = false;
              },
            });
          }
        } else {
          st.snapSince = null;
        }
      }

      // 2. Update frosted rail, scale, needle, bracket, ghost, and ticks.
      if (frostRef.current) {
        const frostStart = TOP_CLEAR - 8;
        const frostH = vh - frostStart;
        const darkEnd = Math.max(0, Math.min(frostH, bounds.aboutTop - frostStart));
        const lightEnd = Math.max(darkEnd, Math.min(frostH, bounds.footerTop - frostStart));
        const key = `${Math.round(darkEnd)}|${Math.round(lightEnd)}`;
        if (key !== st.frostKey) {
          st.frostKey = key;
          frostRef.current.style.background = splitSurfaceGradient("0.55", "0.6", darkEnd, lightEnd);
          if (frostBlurRef.current) {
            const mask = seamMask(frostStart, frostH, bounds);
            frostBlurRef.current.style.maskImage = mask;
            frostBlurRef.current.style.webkitMaskImage = mask;
          }
        }
      }

      if (isFull && scaleRef.current) {
        const scaleTf = `translate3d(0, ${(-scrollY + drift).toFixed(2)}px, 0)`;
        if (st.scaleTf !== scaleTf) {
          st.scaleTf = scaleTf;
          scaleRef.current.style.transform = scaleTf;
        }
      }

      const needleY = map.base + progress * map.span;
      const needleDark = isDarkAt(needleY, bounds);
      const needleTheme = needleDark ? DARK_THEME : LIGHT_THEME;
      if (needleRef.current) {
        const needleTf = `translate3d(0, ${needleY.toFixed(2)}px, 0)`;
        const needleOp = String(clamp01(progress / Math.max(0.001, LOOK.needleFadePct / 100)));
        if (st.needleTf !== needleTf) {
          st.needleTf = needleTf;
          needleRef.current.style.transform = needleTf;
        }
        if (st.needleOp !== needleOp) {
          st.needleOp = needleOp;
          needleRef.current.style.opacity = needleOp;
        }
      }
      if (needleDark !== st.needleThemeDark) {
        st.needleThemeDark = needleDark;
        if (needleLineRef.current) {
          needleLineRef.current.style.backgroundColor = needleTheme.accent;
          needleLineRef.current.style.boxShadow = needleTheme.accentGlow;
        }
        if (readoutRef.current) {
          readoutRef.current.style.color = needleTheme.accentInk;
        }
      }
      if (readoutRef.current) {
        const above = needleY > vh - 26;
        if (above !== st.readoutAbove) {
          st.readoutAbove = above;
          readoutRef.current.style.top = above ? "-18px" : "4px";
        }
      }

      const pct = Math.round(100 * progress);
      if (pct !== st.prevPct) {
        st.prevPct = pct;
        trackRef.current?.setAttribute("aria-valuenow", String(pct));
        const padded = String(pct).padStart(3, "0");
        for (let d = 0; d < 3; d++) {
          const digit = padded.charCodeAt(d) - 48;
          if (digit !== st.prevDigits[d]) {
            st.prevDigits[d] = digit;
            const col = digitColRefs.current[d];
            if (col) col.style.transform = `translateY(${-digit}em)`;
          }
        }
      }

      if (bracketRef.current) {
        if (zoomP <= 0.001) {
          if (st.bracketVisible) {
            st.bracketVisible = false;
            bracketRef.current.style.visibility = "hidden";
            bracketRef.current.style.opacity = "0";
          }
        } else {
          if (!st.bracketVisible) {
            st.bracketVisible = true;
            bracketRef.current.style.visibility = "visible";
          }
          const bTop = map.base + (scrollY / docH) * map.span;
          const bHeight = (vh / docH) * map.span;
          const bTheme = isDarkAt(bTop + bHeight / 2, bounds) ? DARK_THEME : LIGHT_THEME;
          bracketRef.current.style.transform = `translate3d(0, ${bTop.toFixed(2)}px, 0)`;
          bracketRef.current.style.height = `${bHeight.toFixed(2)}px`;
          bracketRef.current.style.opacity = String(zoomP);
          if (bracketFillRef.current) bracketFillRef.current.style.backgroundColor = bTheme.ink;
          if (bracketTopRef.current) {
            bracketTopRef.current.style.backgroundColor = (isDarkAt(bTop, bounds) ? DARK_THEME : LIGHT_THEME).ink;
          }
          if (bracketBotRef.current) {
            bracketBotRef.current.style.backgroundColor = (
              isDarkAt(bTop + bHeight, bounds) ? DARK_THEME : LIGHT_THEME
            ).ink;
          }
        }
      }

      if (ghostWrapRef.current) {
        if (st.ghostActive && !st.hidden) {
          if (!st.ghostVisible) {
            st.ghostVisible = true;
            ghostWrapRef.current.style.visibility = "visible";
          }
          const gDark = isDarkAt(st.ghostY, bounds);
          ghostWrapRef.current.style.transform = `translate3d(0, ${st.ghostY.toFixed(2)}px, 0)`;
          ghostWrapRef.current.style.opacity = String(LOOK.ghostAlpha * (0.2 + 0.8 * zoomP));
          if (gDark !== st.ghostDark && ghostLineRef.current) {
            st.ghostDark = gDark;
            ghostLineRef.current.style.backgroundColor = (gDark ? DARK_THEME : LIGHT_THEME).ink;
          }
        } else if (st.ghostVisible) {
          st.ghostVisible = false;
          ghostWrapRef.current.style.visibility = "hidden";
          ghostWrapRef.current.style.opacity = "0";
        }
      }

      if (ticks.length && (!isFull || st.introDone)) {
        const needleDocY = progress * docH;
        const velStrength = clamp01(Math.abs(st.vel) / 3000);
        const updateTransform = isFull && (zoomP > 0 || st.zoomWrote);
        const spans = occupancyRef.current.spans;

        for (let i = 0; i < ticks.length; i++) {
          const tickItem = ticks[i];
          const docScreenY = tickItem.docY - scrollY + drift;
          const linearY = map.base + (tickItem.pct / 100) * map.span;
          const visualY = isFull ? docScreenY + zoomP * (linearY - docScreenY) : linearY;
          const dark = isDarkAt(visualY, bounds);
          const theme = dark ? DARK_THEME : LIGHT_THEME;

          if (updateTransform) {
            const wrap = tickWrapRefs.current[i];
            const tc = st.tickCache[i];
            const dy = zoomP > 0 ? Math.round((zoomP * (linearY - docScreenY)) * 100) / 100 : 0;
            if (wrap && tc && tc.y !== dy) {
              tc.y = dy;
              wrap.style.transform = dy !== 0 ? `translate3d(0, ${dy}px, 0)` : "";
            }
          }

          const numEl = tickNumRefs.current[i];
          if (numEl) {
            let yieldMul = 1;
            if (isFull && LOOK.yieldPad > 0 && zoomP < 1) {
              for (const span of spans) {
                const dist = visualY < span.top ? span.top - visualY : visualY > span.bottom ? visualY - span.bottom : 0;
                if (dist < LOOK.yieldPad) {
                  const candidate = 1 - span.k * (1 - dist / LOOK.yieldPad);
                  if (candidate < yieldMul) yieldMul = candidate;
                }
              }
            }
            const nextOp = Math.round(LOOK.labelAlpha * (1 - (1 - yieldMul) * (1 - zoomP)) * 1000) / 1000;
            const nc = st.numCache[i];
            if (nc) {
              if (nc.dark !== dark) {
                nc.dark = dark;
                numEl.style.color = theme.ink;
              }
              if (nc.opacity !== nextOp) {
                nc.opacity = nextOp;
                numEl.style.opacity = String(nextOp);
              }
            }
          }

          const lineEl = tickLineRefs.current[i];
          const tc = st.tickCache[i];
          if (!lineEl || !tc) continue;
          if (tc.dark !== dark) {
            tc.dark = dark;
            lineEl.style.backgroundColor = theme.ink;
          }

          if (isFull) {
            const docDist = Math.abs(tickItem.docY - needleDocY);
            let nextScale = 1;
            let nextOp = tickItem.alpha;
            if (docDist < MOTION.velRadius && MOTION.velRadius > 0) {
              const falloff = 1 - docDist / MOTION.velRadius;
              const stretch = velStrength * falloff * falloff;
              nextScale = Math.round((1 + MOTION.velMax * stretch) * 1000) / 1000;
              nextOp = Math.round(Math.min(1, tickItem.alpha + 0.6 * stretch) * 1000) / 1000;
            }
            if (tc.scaleX !== nextScale) {
              tc.scaleX = nextScale;
              lineEl.style.transform = `scaleX(${nextScale})`;
            }
            if (tc.opacity !== nextOp) {
              tc.opacity = nextOp;
              lineEl.style.opacity = String(nextOp);
            }
          }
        }

        if (isFull) st.zoomWrote = zoomP > 0;
      }

      st.dirty = false;

      if (
        !st.dirty &&
        !scrollMoved &&
        st.vel === 0 &&
        !zoomActive &&
        !zoomRef.current.dragging &&
        headingsSettled
      ) {
        stopLoop();
      }
    };

    const wake = () => {
      stateRef.current.dirty = true;
      if (!stateRef.current.running && !document.hidden) {
        stateRef.current.running = true;
        gsap.ticker.add(tick);
      }
    };
    wakeRef.current = wake;

    const armAndWake = () => {
      stateRef.current.armed = true;
      wake();
    };
    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else wake();
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("wheel", armAndWake, { passive: true });
    window.addEventListener("touchmove", armAndWake, { passive: true });
    window.addEventListener("keydown", armAndWake);
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      stopLoop();
      wakeRef.current = () => {};
      window.removeEventListener("scroll", wake);
      window.removeEventListener("wheel", armAndWake);
      window.removeEventListener("touchmove", armAndWake);
      window.removeEventListener("keydown", armAndWake);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [mode, geom, ticks, measuredSections, metrics, hoverAmounts, flashUntil, lenisRef, topPoolH, botPoolH]);

  useEffect(() => {
    stateRef.current.dirty = true;
    wakeRef.current();
  }, [hidden, geom, metrics, measuredSections]);

  const jumpToSection = useCallback(
    (sec, index) => {
      flashUntil[index] = performance.now() + 350;
      stateRef.current.armed = false;
      stateRef.current.jumping = true;
      wakeRef.current();

      const lenis = lenisRef?.current;
      const el = document.getElementById(sec.id);
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const rawTarget = index === 0 ? 0 : el ? el.getBoundingClientRect().top + window.scrollY : sec.anchor;
      const target = Math.min(maxScroll, Math.max(0, rawTarget));

      if (lenis) {
        lenis.scrollTo(target, {
          immediate: mode === "static",
          duration: MOTION.jumpDur,
          easing: easeOutExpo,
          onComplete: () => {
            stateRef.current.jumping = false;
            wakeRef.current();
          },
        });
      } else {
        window.scrollTo({ top: target });
        stateRef.current.jumping = false;
      }
    },
    [flashUntil, lenisRef, mode]
  );

  if (!mode || !geom.docH) return null;

  const isFull = mode === "full";

  const scrollToFraction = (fraction, durationOverride) => {
    const st = stateRef.current;
    const maxScroll = Math.max(1, st.geom.docH - st.geom.vh);
    const target = clamp01(fraction) * maxScroll;
    const lenis = lenisRef?.current;
    if (lenis) {
      const dist = Math.abs(target - window.scrollY);
      const dur = durationOverride ?? MOTION.jumpDur * (0.4 + 0.6 * Math.min(1, dist / (2.5 * st.geom.vh)));
      lenis.scrollTo(target, { duration: dur, easing: easeOutExpo });
    } else {
      window.scrollTo({ top: target });
    }
    wakeRef.current();
  };

  const setZoomIntent = (active) => {
    const st = stateRef.current;
    if (!active) st.ghostActive = false;
    window.clearTimeout(st.zoomTimer);
    st.zoomTimer = window.setTimeout(
      () => {
        st.zoomIntent = active;
        wakeRef.current();
      },
      active ? MOTION.zoomInDelay : MOTION.zoomOutDelay
    );
    wakeRef.current();
  };

  const handleRailPointerMove = (e) => {
    const st = stateRef.current;
    const map = rulerMap(st.geom.vh, LAYOUT.edgePad);
    const y = Math.max(map.base, Math.min(map.base + map.span, e.clientY));
    const frac = clamp01((y - map.base) / map.span);
    st.ghostActive = true;
    st.ghostY = y;
    if (zoomRef.current.dragging) {
      st.dragMoved = Math.max(st.dragMoved, Math.abs(e.clientY - st.dragStartY));
      const maxScroll = Math.max(1, st.geom.docH - st.geom.vh);
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(frac * maxScroll, { lerp: MOTION.dragLerp });
      } else {
        window.scrollTo({ top: frac * maxScroll });
      }
    }
    wakeRef.current();
  };

  const finishDrag = (e) => {
    if (!zoomRef.current.dragging) return;
    zoomRef.current.dragging = false;
    const rect = trackRef.current?.getBoundingClientRect();
    const inside =
      rect && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) {
      stateRef.current.ghostActive = false;
      setZoomIntent(false);
    }
    wakeRef.current();
  };

  const handleKeyDown = (e) => {
    const st = stateRef.current;
    const maxScroll = Math.max(1, st.geom.docH - st.geom.vh);
    const curPct = (window.scrollY / maxScroll) * 100;
    let nextPct = null;
    if (e.key === "ArrowDown") nextPct = curPct + 4;
    else if (e.key === "ArrowUp") nextPct = curPct - 4;
    else if (e.key === "PageDown") nextPct = curPct + 16;
    else if (e.key === "PageUp") nextPct = curPct - 16;
    else if (e.key === "Home") nextPct = 0;
    else if (e.key === "End") nextPct = 100;
    if (nextPct === null) return;
    e.preventDefault();
    scrollToFraction(nextPct / 100, 0.35);
  };

  return (
    <Fragment>
      <div
        ref={trackRef}
        role="scrollbar"
        tabIndex={hidden ? -1 : 0}
        aria-controls="main"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        aria-label="Page position"
        aria-hidden={hidden || undefined}
        className="ruler-track fixed inset-y-0 right-0 z-40 cursor-crosshair overflow-hidden"
        style={{
          width: LAYOUT.railW,
          visibility: hidden ? "hidden" : "visible",
          pointerEvents: hidden ? "none" : "auto",
        }}
        onFocus={(e) => {
          if (e.target.matches(":focus-visible")) {
            stateRef.current.keyboardFocus = true;
            wakeRef.current();
          }
        }}
        onBlur={() => {
          stateRef.current.keyboardFocus = false;
          wakeRef.current();
        }}
        onKeyDown={handleKeyDown}
        onClick={(e) => {
          if (stateRef.current.dragMoved > 4) return;
          const map = rulerMap(stateRef.current.geom.vh, LAYOUT.edgePad);
          scrollToFraction((e.clientY - map.base) / map.span);
          if (isFull && ghostLineRef.current) {
            gsap.fromTo(ghostLineRef.current, { opacity: 1 }, { opacity: LOOK.ghostAlpha, duration: 0.45 });
          }
        }}
        onPointerEnter={isFull ? () => setZoomIntent(true) : undefined}
        onPointerLeave={
          isFull
            ? (e) => {
                const toHit =
                  e.relatedTarget instanceof Element &&
                  e.relatedTarget.closest(".ruler-hit") &&
                  e.clientX >= window.innerWidth - LAYOUT.railW;
                if (toHit) return;
                stateRef.current.ghostActive = false;
                if (!zoomRef.current.dragging) setZoomIntent(false);
                wakeRef.current();
              }
            : undefined
        }
        onPointerMove={isFull ? handleRailPointerMove : undefined}
        onPointerDown={
          isFull
            ? (e) => {
                e.preventDefault();
                const st = stateRef.current;
                st.dragStartY = e.clientY;
                st.dragMoved = 0;
                zoomRef.current.dragging = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                wakeRef.current();
              }
            : undefined
        }
        onPointerUp={isFull ? finishDrag : undefined}
        onPointerCancel={isFull ? finishDrag : undefined}
      >
        <div
          ref={frostRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0"
          style={{
            top: TOP_CLEAR - 8,
            maskImage: frostMask(LOOK.frostSolid, LOOK.frostGamma),
            WebkitMaskImage: frostMask(LOOK.frostSolid, LOOK.frostGamma),
          }}
        >
          <div
            ref={frostBlurRef}
            className="absolute inset-0"
            style={{
              backdropFilter: "blur(9px)",
              WebkitBackdropFilter: "blur(9px)",
            }}
          />
        </div>

        <div
          ref={scaleRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0"
          style={{ height: isFull ? geom.docH : "100%" }}
        >
          {ticks.map((tickItem, idx) => (
            <div
              key={tickItem.pct}
              ref={(el) => {
                tickWrapRefs.current[idx] = el;
              }}
              className="absolute inset-x-0"
              style={{
                top: isFull
                  ? tickItem.docY
                  : rulerMap(geom.vh, LAYOUT.edgePad).base + (tickItem.pct / 100) * rulerMap(geom.vh, LAYOUT.edgePad).span,
                height: 0,
              }}
            >
              <span
                ref={(el) => {
                  tickLineRefs.current[idx] = el;
                }}
                className="absolute block"
                style={{
                  right: 0,
                  top: 0,
                  width: tickItem.major ? LOOK.majorLen : LOOK.minorLen,
                  height: 1,
                  opacity: isFull ? 0 : tickItem.alpha,
                  transformOrigin: "right center",
                }}
              />
              {tickItem.major && (
                <span
                  ref={(el) => {
                    tickNumRefs.current[idx] = el;
                  }}
                  className="ruler-mono absolute -translate-y-1/2"
                  style={{
                    right: LOOK.majorLen + 4,
                    top: 0,
                    fontSize: 9,
                    letterSpacing: "0.08em",
                    opacity: LOOK.labelAlpha,
                  }}
                >
                  {tickItem.pct}
                </span>
              )}
            </div>
          ))}
        </div>

        {isFull && (
          <div
            ref={bracketRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0"
            style={{ height: 0, opacity: 0, visibility: "hidden" }}
          >
            <div ref={bracketFillRef} className="absolute inset-0" style={{ opacity: LOOK.bracketAlpha }} />
            <span ref={bracketTopRef} className="absolute inset-x-0 top-0 block" style={{ height: 1, opacity: 0.5 }} />
            <span ref={bracketBotRef} className="absolute inset-x-0 bottom-0 block" style={{ height: 1, opacity: 0.5 }} />
          </div>
        )}

        <div ref={needleRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0" style={{ height: 0 }}>
          <span ref={needleLineRef} className="absolute inset-x-0 block" style={{ top: 0, height: 1 }} />
          <span
            ref={readoutRef}
            className="ruler-mono absolute whitespace-nowrap"
            style={{
              right: 2,
              top: 4,
              fontSize: 9,
              letterSpacing: "0.08em",
            }}
          >
            <span className="ruler-digits">
              {[0, 1, 2].map((colIdx) => (
                <span
                  key={colIdx}
                  ref={(el) => {
                    digitColRefs.current[colIdx] = el;
                  }}
                  className="ruler-digit-col"
                >
                  {"0123456789".split("").map((digit) => (
                    <span key={digit}>{digit}</span>
                  ))}
                </span>
              ))}
            </span>
            <span style={{ marginLeft: 2 }}>%</span>
          </span>
        </div>
      </div>

      {isFull && (
        <div
          ref={ghostWrapRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 right-0 z-40"
          style={{ width: LAYOUT.railW, height: 0, opacity: 0, top: 0, visibility: "hidden" }}
        >
          <div
            ref={ghostLineRef}
            className="absolute right-0 block"
            style={{
              top: -LOOK.ghostThick / 2,
              width: LAYOUT.railW,
              height: LOOK.ghostThick,
              opacity: LOOK.ghostAlpha,
            }}
          />
        </div>
      )}

      {measuredSections.length > 0 && mode === "static" && (
        <nav
          ref={staticNavRef}
          aria-label="Sections"
          className="fixed z-40"
          style={{
            bottom: LAYOUT.queuePad,
            right: LAYOUT.railW + LAYOUT.textPad,
            textAlign: "right",
            visibility: hidden ? "hidden" : "visible",
            pointerEvents: hidden ? "none" : "auto",
          }}
          aria-hidden={hidden || undefined}
        >
          <div
            ref={staticPoolRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-16 -inset-y-10"
            style={{
              opacity: LOOK.poolAlpha,
              backdropFilter: "blur(9px)",
              WebkitBackdropFilter: "blur(9px)",
              backgroundColor: "rgba(255, 255, 255, 0.85)",
              maskImage: "radial-gradient(closest-side, black 55%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(closest-side, black 55%, transparent 100%)",
            }}
          />
          <ul className="relative flex flex-col gap-1.5">
            {measuredSections.map((sec, idx) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  data-cursor-label={sec.name}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpToSection(sec, idx);
                  }}
                  className="ruler-heading-font opacity-75 hover:opacity-100 transition-opacity"
                  style={{ fontSize: LAYOUT.queuePx + 2, color: "inherit" }}
                >
                  {sec.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {measuredSections.length > 0 && isFull && metrics && (
        <Fragment>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[39]"
            style={{ visibility: hidden ? "hidden" : "visible" }}
          >
            <div
              ref={topPoolRef}
              className="absolute top-0 right-0"
              style={{
                width: poolW,
                height: topPoolH,
                opacity: 0,
                visibility: "hidden",
                maskImage: poolMask("0%"),
                WebkitMaskImage: poolMask("0%"),
              }}
            >
              <div
                ref={topPoolBlurRef}
                className="absolute inset-0"
                style={{
                  backdropFilter: "blur(9px)",
                  WebkitBackdropFilter: "blur(9px)",
                }}
              />
            </div>
            <div
              ref={bottomPoolRef}
              className="absolute bottom-0 right-0"
              style={{
                width: poolW,
                height: botPoolH,
                opacity: 0,
                visibility: "hidden",
                maskImage: poolMask("100%"),
                WebkitMaskImage: poolMask("100%"),
              }}
            >
              <div
                ref={bottomPoolBlurRef}
                className="absolute inset-0"
                style={{
                  backdropFilter: "blur(9px)",
                  WebkitBackdropFilter: "blur(9px)",
                }}
              />
            </div>
          </div>

          <nav
            aria-label="Page sections"
            className="pointer-events-none fixed inset-0 z-40"
            style={{ visibility: hidden ? "hidden" : "visible" }}
            aria-hidden={hidden || undefined}
          >
            {measuredSections.map((sec, idx) => {
              const entry = (headingRefs.current[idx] ??= { letters: [], hit: null, lastBox: "" });
              return (
                <Fragment key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    ref={(el) => {
                      entry.hit = el;
                    }}
                    tabIndex={hidden ? -1 : 0}
                    aria-label={`Jump to ${sec.name}`}
                    data-cursor-label={sec.name}
                    className="ruler-hit pointer-events-auto absolute cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      jumpToSection(sec, idx);
                    }}
                    onPointerEnter={(e) => {
                      hoveredIndexRef.current = idx;
                      if (e.clientX >= window.innerWidth - LAYOUT.railW) {
                        setZoomIntent(true);
                        handleRailPointerMove(e);
                      }
                      wakeRef.current();
                    }}
                    onPointerMove={(e) => {
                      if (e.clientX >= window.innerWidth - LAYOUT.railW) {
                        setZoomIntent(true);
                        handleRailPointerMove(e);
                      } else {
                        setZoomIntent(false);
                      }
                    }}
                    onPointerLeave={(e) => {
                      if (hoveredIndexRef.current === idx) hoveredIndexRef.current = -1;
                      const toTrack = e.relatedTarget instanceof Element && e.relatedTarget.closest(".ruler-track");
                      if (!toTrack) setZoomIntent(false);
                      wakeRef.current();
                    }}
                  />
                  {sec.label.split("").map((ch, li) => (
                    <span
                      key={li}
                      ref={(el) => {
                        entry.letters[li] = el;
                      }}
                      aria-hidden="true"
                      className="ruler-heading-font pointer-events-none absolute top-0 left-0 whitespace-pre"
                      style={{
                        fontSize: LAYOUT.headingPx,
                        lineHeight: 1,
                        opacity: 0,
                      }}
                    >
                      {ch}
                    </span>
                  ))}
                </Fragment>
              );
            })}
          </nav>
        </Fragment>
      )}
    </Fragment>
  );
}
