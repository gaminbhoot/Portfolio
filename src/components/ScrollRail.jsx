import React, { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import "./ScrollRail.css";

const scaleTicks = Array.from({ length: 21 }, (_, index) => index * 5);
const allTicks = Array.from({ length: 101 }, (_, index) => index);
const focusSpan = 24;
const spring = { type: "spring", stiffness: 190, damping: 27, mass: 0.75 };
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const labelStep = 24;

function SectionLabel({ section, index, active, marker, height, projectPosition, labelPositions, overview, reducedMotion }) {
  const wasActive = useRef(active);
  const bend = useMotionValue(0);
  const transition = reducedMotion ? { duration: 0 } : spring;

  useEffect(() => {
    const entering = active && !wasActive.current;
    wasActive.current = active;
    if (!entering || overview || reducedMotion) return;

    const animation = animate(bend, [0, 0.6, 0], { duration: 0.45, times: [0, 0.3, 1] });
    return () => {
      animation.stop();
      bend.set(0);
    };
  }, [active, bend, overview, reducedMotion]);

  const top = useTransform(() => labelPositions.get()[index] ?? 0);
  const connector = useTransform(() => `M0 0H4L12 ${(projectPosition(marker) * height - top.get()).toFixed(2)}`);

  return (
    <motion.li style={{ top }}>
      <a href={`#${section.id}`} aria-label={section.name} aria-current={active ? "location" : undefined}>
        <motion.span
          aria-hidden="true"
          className="page-rail__label"
          style={{ "--rail-bend": bend }}
          initial={false}
          animate={{ scale: active && !overview ? 1.5 : 1, opacity: active || overview ? 1 : 0.72 }}
          transition={transition}
        >
          {[...section.name].map((letter, letterIndex) => (
            <span key={letterIndex} style={{ "--rail-letter-distance": section.name.length - letterIndex - 1 }}>
              {letter === " " ? "\u00a0" : letter}
            </span>
          ))}
        </motion.span>
      </a>
      <svg aria-hidden="true" className="page-rail__connector" viewBox="0 0 12 1" preserveAspectRatio="none">
        <motion.path d={connector} vectorEffect="non-scaling-stroke" />
      </svg>
    </motion.li>
  );
}

function RulerNumber({ percentage, projectPosition, progress, height }) {
  const top = useTransform(() => `${projectPosition(percentage) * 100}%`);

  return (
    <motion.span className="page-rail__tick" style={{ top, opacity: Math.abs(progress - percentage) * height < 1150 ? 0 : undefined }}>
      {percentage}
    </motion.span>
  );
}

export default function ScrollRail({ sections, onScrub }) {
  const railRef = useRef(null);
  const [markers, setMarkers] = useState([]);
  const [height, setHeight] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reducedMotion = useReducedMotion();
  const overview = reducedMotion || hovered || keyboardFocus || dragging;
  const scrollPosition = useMotionValue(0);
  const overviewAmount = useSpring(overview ? 1 : 0, spring);

  // Zoom each side of the indicator independently so 0, the current percent, and 100 stay fixed.
  const projectPosition = percentage => {
    const pivot = scrollPosition.get();
    const strength = (1 - overviewAmount.get()) * 0.62;
    const distance = percentage - pivot;
    const span = distance < 0 ? pivot : 100 - pivot;
    const remaining = span > 0 ? 1 - Math.abs(distance) / span : 0;
    return (percentage + distance * strength * remaining) / 100;
  };

  const indicatorTop = useTransform(scrollPosition, value => `${value}%`);
  const windowTop = useTransform(scrollPosition, value => `${clamp(value - focusSpan / 2, 0, 100 - focusSpan)}%`);
  const tickPath = useTransform(() => allTicks.map(tick => {
    const y = (projectPosition(tick) * 1000).toFixed(2);
    return `M${tick % 5 === 0 ? 32 : 39} ${y}H44`;
  }).join(" "));

  const labelPositions = useTransform(() => {
    const step = Math.min(labelStep, height / Math.max(1, markers.length - 1));
    const positions = [];
    for (const marker of markers) {
      const minimum = positions.length ? positions.at(-1) + step : 0;
      positions.push(Math.max(projectPosition(marker) * height, minimum));
    }
    for (let i = positions.length - 1; i >= 0; i--) {
      const maximum = i === positions.length - 1 ? height : positions[i + 1] - step;
      positions[i] = Math.min(positions[i], maximum);
    }
    return positions;
  });

  useEffect(() => {
    if (reducedMotion) overviewAmount.jump(1);
    else overviewAmount.set(overview ? 1 : 0);
  }, [overview, overviewAmount, reducedMotion]);

  const updatePosition = useCallback((percentage) => {
    scrollPosition.set(percentage);
    setProgress(Math.round(percentage));
  }, [scrollPosition]);

  useEffect(() => {
    if (!dragging) return;
    const finishDrag = () => setDragging(false);
    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);
    window.addEventListener("blur", finishDrag);
    return () => {
      window.removeEventListener("pointerup", finishDrag);
      window.removeEventListener("pointercancel", finishDrag);
      window.removeEventListener("blur", finishDrag);
    };
  }, [dragging]);

  useEffect(() => {
    let scrollLimit = 0;
    let offsets = [];

    const syncScroll = () => {
      const top = Math.max(0, window.scrollY);
      const percentage = scrollLimit > 0 ? Math.min(100, top / scrollLimit * 100) : 0;
      updatePosition(percentage);

      const readingInset = Math.min(window.innerHeight * 0.4, 350);
      const lastVisible = offsets.findLast(({ offset, margin }) => offset <= top + Math.max(readingInset, margin) + 1);
      const current = top >= scrollLimit - 1 && scrollLimit > 0 ? offsets.at(-1) : lastVisible;
      setActiveSection(current?.id ?? sections[0].id);
    };

    const measure = () => {
      const top = window.scrollY;
      setHeight(railRef.current?.clientHeight ?? 0);
      scrollLimit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      offsets = sections.flatMap(({ id }) => {
        const section = document.getElementById(id);
        if (!section) return [];
        return [{
          id,
          offset: section.getBoundingClientRect().top + top,
          margin: Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0,
        }];
      });
      setMarkers(offsets.map(({ offset, margin }) => scrollLimit > 0 ? Math.min(100, Math.max(0, offset - margin) / scrollLimit * 100) : 0));
      syncScroll();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(document.getElementById("main"));
    observer.observe(railRef.current);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", syncScroll, { passive: true });
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", syncScroll);
    };
  }, [sections, updatePosition]);

  const ready = markers.length === sections.length;
  const transition = reducedMotion ? { duration: 0 } : spring;

  return (
    <motion.div
      ref={railRef}
      className="page-rail"
      data-view={overview ? "overview" : "detail"}
      data-dragging={dragging || undefined}
      style={{ "--page-progress": `${progress}%`, visibility: ready ? "visible" : "hidden" }}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.25 }}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocus={event => setKeyboardFocus(event.target.matches(":focus-visible"))}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false); }}
    >
      <nav aria-label="Page sections" className="page-rail__links">
        <ol>
          {ready && sections.map((section, index) => (
            <SectionLabel
              key={section.id}
              section={section}
              index={index}
              active={section.id === activeSection}
              marker={markers[index]}
              height={height}
              projectPosition={projectPosition}
              labelPositions={labelPositions}
              overview={overview}
              reducedMotion={reducedMotion}
            />
          ))}
        </ol>
      </nav>
      <div aria-hidden="true" className="page-rail__scale">
        <div className="page-rail__ticks">
          <svg viewBox="0 0 44 1000" preserveAspectRatio="none">
            <motion.path d={tickPath} vectorEffect="non-scaling-stroke" />
          </svg>
          {scaleTicks.map(tick => (
            <RulerNumber
              key={tick}
              percentage={tick}
              projectPosition={projectPosition}
              progress={progress}
              height={height}
            />
          ))}
        </div>
        <motion.div
          className="page-rail__window"
          initial={false}
          animate={{ opacity: overview && !reducedMotion ? 1 : 0 }}
          style={{ top: windowTop, height: `${focusSpan}%` }}
          transition={transition}
        />
        <motion.span className="page-rail__marker" style={{ top: indicatorTop }} />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={progress}
        aria-label="Scroll page"
        aria-controls="main"
        aria-orientation="vertical"
        aria-valuetext={`${progress}%`}
        className="page-rail__control"
        onPointerDown={() => setDragging(true)}
        onChange={event => {
          const next = event.currentTarget.valueAsNumber;
          updatePosition(next);
          onScrub(next);
        }}
      />
      <motion.span
        className="page-rail__percentage"
        style={{ top: indicatorTop }}
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        {progress}%
      </motion.span>
    </motion.div>
  );
}
