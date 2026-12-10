import React, { forwardRef, useImperativeHandle, useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowDownRight, Download } from "lucide-react";
import { projectsSummary } from "../data/projectsSummary.js";
import { usePageMeta } from "../lib/usePageMeta";
import CurveWipe from "../components/CurveWipe";
import Preloader from "../components/Preloader";

// Interactive kinetic marquee row with drag scrolling. Auto-play pause and
// wheel control live in the parent skills zone (whole section), which drives
// rows imperatively via ref.
const InteractiveMarqueeRow = forwardRef(function InteractiveMarqueeRow(
  {
    items,
    direction = "left",
    speed = 0.5,
    fontClass = "khula-regular",
    textOpacity = "text-black/85",
    paused = false,
    onSecretClick,
  },
  ref
) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollPosRef = useRef(0);
  const singleWidthRef = useRef(0);
  const xPos = useMotionValue(0);
  const [inView, setInView] = useState(false);
  const [docHidden, setDocHidden] = useState(() =>
    typeof document !== "undefined" ? document.hidden : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const applyOffset = (offset) => {
    const w = singleWidthRef.current;
    if (w === 0) return;
    scrollPosRef.current += offset;
    if (scrollPosRef.current <= -w * 2) {
      scrollPosRef.current += w;
    } else if (scrollPosRef.current >= 0) {
      scrollPosRef.current -= w;
    }
    xPos.set(scrollPosRef.current);
  };

  useEffect(() => {
    const updateWidth = () => {
      if (trackRef.current) {
        singleWidthRef.current = trackRef.current.scrollWidth / 4;
        if (direction === "right" && scrollPosRef.current === 0) {
          scrollPosRef.current = -singleWidthRef.current;
          xPos.set(scrollPosRef.current);
        }
      }
    };
    updateWidth();
    let ro;
    if (typeof ResizeObserver !== "undefined" && trackRef.current) {
      ro = new ResizeObserver(updateWidth);
      ro.observe(trackRef.current);
    } else {
      window.addEventListener("resize", updateWidth, { passive: true });
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", updateWidth);
    };
  }, [items, direction, xPos]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry && entry.isIntersecting));
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMotionChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      mq.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (paused || !inView || docHidden || reducedMotion) return;
    let animId = 0;
    const step = () => {
      if (!isDraggingRef.current && singleWidthRef.current > 0) {
        applyOffset(direction === "left" ? -speed : speed);
      }
      animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, direction, speed, inView, docHidden, reducedMotion]);

  useImperativeHandle(ref, () => ({
    scrollBy(delta) {
      applyOffset((direction === "left" ? -1 : 1) * delta * 0.7);
    },
  }));

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || singleWidthRef.current === 0) return;
    const dx = e.clientX - startXRef.current;
    startXRef.current = e.clientX;
    applyOffset(dx);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const fullItems = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      onMouseLeave={() => {
        isDraggingRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: "pan-y" }}
      className="relative w-full overflow-hidden flex whitespace-nowrap py-3 cursor-grab active:cursor-grabbing select-none touch-pan-y"
    >
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-l from-white to-transparent" />

      <motion.div
        ref={trackRef}
        style={{ x: xPos }}
        className="flex items-center gap-8 md:gap-12 whitespace-nowrap shrink-0 will-change-transform"
      >
        {fullItems.map((item, i) => (
          <span
            key={i}
            onClick={onSecretClick}
            className={`inline-flex items-center gap-8 md:gap-12 text-2xl sm:text-3xl md:text-4xl ${fontClass} ${textOpacity} hover:text-black transition-colors cursor-grab active:cursor-grabbing`}
          >
            <span>{item}</span>
            <span className="text-black/20 text-lg md:text-xl select-none">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
});

const technicalSkills = [
  "PyTorch",
  "Python",
  "YOLOv8",
  "Computer Vision",
  "Deep SORT",
  "LLM Diagnostics & vLLM",
  "Scikit-Learn & NumPy",
  "SafeTensors",
  "FastAPI",
  "React",
  "Docker",
  "SQLite & Telemetry",
  "Git & GitHub",
];

const executionSkills = [
  "Project Planning & Roadmapping",
  "Technical Communication",
  "AI Product Discovery",
  "Problem Framing",
  "Rapid Prototyping",
  "Engineering Leadership",
  "Presentation & Demos",
];

export default function MinimalHome() {
  // Skills zone: while the cursor is anywhere inside #skills, wheel input
  // scrolls the marquees only. Non-passive native listener (React wheel
  // handlers are passive, so preventDefault there can't stop page scroll).
  // Leaving the section resumes normal page scrolling.
  const skillsZoneRef = useRef(null);
  const techRowRef = useRef(null);
  const execRowRef = useRef(null);
  const [skillsHovered, setSkillsHovered] = useState(false);
  useEffect(() => {
    const el = skillsZoneRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) <= 1) return;
      e.preventDefault();
      techRowRef.current?.scrollBy(delta);
      execRowRef.current?.scrollBy(delta);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);
  usePageMeta({
    title: "Portfolio | Jay Joshi",
    description: "Explore my projects, skills, and professional journey. Available for new opportunities and collaborations.",
    path: "/",
    image: "/jay1.webp",
  });

  const [formStatus, setFormStatus] = useState("idle");
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState("idle");
  const [hovered, setHovered] = useState(null);
  const [wipeActive, setWipeActive] = useState(false);
  const navigate = useNavigate();
  const [direction, setDirection] = useState(0);
  const prevHoveredRef = useRef(null);
  const hoveredRef = useRef(hovered);
  hoveredRef.current = hovered;
  const projectsListRef = useRef(null);
  const projectsInViewRef = useRef(false);
  const mousePosRef = useRef({ x: -1000, y: -1000 });
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30, mass: 0.8 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30, mass: 0.8 });
  const [secretClicks, setSecretClicks] = useState([]);
  const secretCode = ["hero", "projects", "skill-0", "skill-2", "skill-1"];

  const setHoveredState = (nextIdx) => {
    hoveredRef.current = nextIdx;
    setHovered(nextIdx);
  };

  const updateCoordinates = (clientX, clientY, immediate = false) => {
    if (typeof clientX !== "number" || typeof clientY !== "number") return;
    mousePosRef.current = { x: clientX, y: clientY };

    const targetX = Math.min(window.innerWidth - 410, Math.max(20, clientX + 24));
    const targetY = Math.min(window.innerHeight - 240, Math.max(20, clientY - 140));

    if (immediate || mouseX.get() < -500 || (mouseX.get() === 0 && mouseY.get() === 0)) {
      mouseX.set(targetX);
      mouseY.set(targetY);
      if (springX.jump) springX.jump(targetX);
      if (springY.jump) springY.jump(targetY);
    } else {
      mouseX.set(targetX);
      mouseY.set(targetY);
    }
  };

  const handleMouseMove = (e) => {
    if (hoveredRef.current !== null) {
      updateCoordinates(e.clientX, e.clientY);
    } else {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
    }
  };

  // Track pointer position cheaply; only drive preview springs when a project row is hovered
  useEffect(() => {
    const onGlobalMouseMove = (e) => {
      if (hoveredRef.current !== null) {
        updateCoordinates(e.clientX, e.clientY);
      } else {
        mousePosRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    window.addEventListener("mousemove", onGlobalMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onGlobalMouseMove);
  }, []);

  const handleHover = (idx, e) => {
    if (e && typeof e.clientX === "number" && typeof e.clientY === "number") {
      updateCoordinates(
        e.clientX,
        e.clientY,
        hoveredRef.current === null || mouseX.get() < -500
      );
    }
    if (idx !== hoveredRef.current) {
      const prev = prevHoveredRef.current;
      if (prev !== null && idx !== null) {
        setDirection(idx > prev ? 1 : -1);
      } else {
        setDirection(0);
      }
      prevHoveredRef.current = idx;
      setHoveredState(idx);
    }
  };

  // Detect project row when scrolling with stationary cursor (throttled & scoped to #projects-list)
  useEffect(() => {
    const listEl = projectsListRef.current;
    let io;
    if (listEl && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          projectsInViewRef.current = Boolean(entry && entry.isIntersecting);
        },
        { rootMargin: "120px 0px" }
      );
      io.observe(listEl);
    } else {
      projectsInViewRef.current = true;
    }

    let rafId = 0;
    const evaluateScrollHover = () => {
      rafId = 0;
      const { x, y } = mousePosRef.current;
      if (x < 0 || y < 0) return;
      const currentHovered = hoveredRef.current;
      if (!projectsInViewRef.current && currentHovered === null) return;

      if (listEl) {
        const rect = listEl.getBoundingClientRect();
        const inside =
          x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
        if (!inside) {
          if (currentHovered !== null) {
            prevHoveredRef.current = null;
            setHoveredState(null);
          }
          return;
        }
      }

      const el = document.elementFromPoint(x, y);
      const row = el?.closest("[data-project-index]");
      if (row) {
        const idx = parseInt(row.getAttribute("data-project-index"), 10);
        if (!isNaN(idx) && idx !== currentHovered) {
          updateCoordinates(x, y, currentHovered === null);
          handleHover(idx);
        }
      } else if (listEl && !listEl.contains(el) && currentHovered !== null) {
        prevHoveredRef.current = null;
        setHoveredState(null);
      }
    };

    const handleScrollHover = () => {
      if (!projectsInViewRef.current && hoveredRef.current === null) return;
      if (!rafId) rafId = requestAnimationFrame(evaluateScrollHover);
    };

    window.addEventListener("scroll", handleScrollHover, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScrollHover);
      if (rafId) cancelAnimationFrame(rafId);
      if (io) io.disconnect();
    };
  }, []);

  const handleProjectClick = (id) => {
    // Save scroll position to restore when coming back from project
    sessionStorage.setItem("projectsScrollY", String(window.scrollY));
    sessionStorage.setItem("shouldRestoreScroll", "true");
    setWipeActive(true);
    setTimeout(() => navigate(`/project/${id}`), 620);
  };

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const shouldRestore = sessionStorage.getItem("shouldRestoreScroll");
    const y = sessionStorage.getItem("projectsScrollY");

    if (shouldRestore === "true" && y) {
      sessionStorage.removeItem("shouldRestoreScroll");
      setTimeout(() => window.scrollTo(0, parseInt(y, 10)), 40);
    } else {
      sessionStorage.removeItem("projectsScrollY");
      sessionStorage.removeItem("shouldRestoreScroll");
      const section = document.getElementById(window.location.hash.slice(1));
      if (section) section.scrollIntoView();
      else window.scrollTo(0, 0);
    }
  }, []);

  const handleSecretClick = (id) => {
    setSecretClicks((prev) => {
      const next = [...prev, id].slice(-10);
      const recent = next.slice(-secretCode.length);
      if (JSON.stringify(recent) === JSON.stringify(secretCode)) {
        const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        sessionStorage.setItem("epoxyAccessToken", token);
        setTimeout(() => (window.location.href = `/${token}`), 300);
        return [];
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formStatus === "submitting") return;
    setFormStatus("submitting");
    const formData = new FormData(e.target);
    try {
      const res = await fetch("https://formspree.io/f/mnjgywzg", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (res.ok) { setFormStatus("success"); e.target.reset(); } else setFormStatus("error");
    } catch { setFormStatus("error"); }
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    if (modalStatus === "submitting") return;
    setModalStatus("submitting");
    const formData = new FormData(e.target);
    try {
      const res = await fetch("https://formspree.io/f/mnjgywzg", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (res.ok) { setModalStatus("success"); e.target.reset(); } else setModalStatus("error");
    } catch { setModalStatus("error"); }
  };

  // Age from DOB 24-06-2005 — auto-updates (same as intro page)
  const getAge = () => {
    const dob = new Date(2005, 5, 24);
    const now = new Date();
    let age = now.getFullYear() - dob.getFullYear();
    const m = now.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
    return age;
  };
  const AGE = getAge();

  // Close modal on Escape + lock scroll
  useEffect(() => {
    if (!emailModalOpen) {
      if (modalStatus !== "success" && modalStatus !== "error") return;
      const timer = setTimeout(() => setModalStatus("idle"), 300);
      return () => clearTimeout(timer);
    }

    const onKey = (e) => { if (e.key === "Escape") setEmailModalOpen(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [emailModalOpen, modalStatus]);

  // Clean mapped projects in minimal list style
  const rows = projectsSummary.map((p, i) => ({
    id: p.id,
    number: String(i + 1).padStart(2, "0"),
    title: p.title.replace(" - Secure Data Sanitization", "").replace(" - ", " ").replace("Real-Time AI Motion Detection & Tracking System", "AI Motion Tracker").replace("Abhisar: Groq-Powered LLM Product", "Abhisar"),
    category: p.id === "sysaware-ml-optimizer" ? "Distributed AI / ML" : p.id === "octawipe" ? "System Security" : p.id === "abhisar-llm" ? "Full-Stack AI Product" : "Computer Vision / Systems",
    image: p.thumbnail,
    full: p.category,
  }));

  // For exact screenshot match, override first 4 titles to match bencodes typography demo if you want 1:1
  // Keep your titles but style exactly like MeetMate/fishtrack/TCG-Home/Portfolio

  return (
    <div className="portfolio-home bg-white text-black overflow-x-hidden">
      <Preloader />
      {/* ——— HERO ——— clean monotone aesthetic */}
      <section id="hero" className="w-full min-h-screen flex flex-col justify-center items-center relative overflow-hidden" style={{ background: "var(--landing-bg-image)", backgroundColor: "var(--dark)" }}>
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0"
          aria-hidden="true"
        >
          <img
            src="/jay-hero.webp"
            alt=""
            width={1500}
            height={2000}
            fetchpriority="high"
            decoding="async"
            style={{
              left: "50%",
              top: "50%",
              transform: "translate(-48.5%, -41%)",
            }}
            className="absolute w-[max(214vw,128vh)] md:w-[max(90vw,138vh)] max-w-none h-auto opacity-[0.26] mix-blend-screen"
          />
        </div>
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.42)_0%,transparent_72%)] pointer-events-none z-[1]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/55 pointer-events-none z-[2]"
          aria-hidden="true"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          className="relative z-10 max-w-[1000px] px-4 w-full text-center mt-[16vh] md:mt-[26vh]"
        >
          <h1 className="khula-semibold text-6xl max-sm:text-[10vw] leading-[1.1] text-white cursor-pointer" onClick={() => handleSecretClick("hero")}>
            I build and experiment with
            <br />
            <span className="text-[var(--gray-1)]">AI products</span> for real-world use.
          </h1>
          <div className="mt-[4.5vh] md:mt-[5vh] max-w-[500px] mx-auto">
            <p className="text-[var(--gray-1)] poppins-light-italic mb-1 select-none text-sm">This is me.</p>
            <hr className="bg-[var(--gray-3)] origin-left w-full border-none h-px" />
            <p className="mt-4 text-[var(--gray-1)] poppins-light leading-[123%] text-sm text-center">
              {getAge()}-year-old CS student from Noida specializing in AI/ML.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10"
        >
          <span className="text-xs tracking-widest uppercase poppins-light text-white">Scroll</span>
          <div className="w-px h-12 bg-[var(--gray-3)]" />
        </motion.div>
      </section>

      {/* ——— ABOUT ——— whole page design from bencodes: white, large quote + This is me. + 2-col */}
      <section id="about" className="bg-white text-black w-full min-h-screen flex flex-col justify-center px-6 md:px-12 py-24">
        <div className="max-w-[1100px] mx-auto w-full">
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="khula-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight"
            style={{ color: "black" }}
          >
            I like to understand the problem first, then find a practical and technically sound way to build it, learning along the way.
          </motion.h2>
          <div className="mt-16">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="poppins-light-italic text-sm"
              style={{ color: "#666" }}
            >
              This is me.
            </motion.p>
            <motion.hr
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="mt-1 border-black/10 origin-left"
            />
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="mt-12 grid md:grid-cols-[420px_1fr] gap-12 items-start"
            >
              <div>
                <h3 className="khula-light text-4xl">Hi, I&apos;m Jay.</h3>
                <div className="mt-8 flex flex-col items-start gap-3">
                  <a
                    href="/jay-joshi-resume.pdf"
                    download="JAY_JOSHI_RESUME.pdf"
                    aria-label="Download Resume"
                    data-cursor-label="Download"
                    className="w-44 inline-flex items-center justify-between px-5 py-2.5 border border-black/15 text-black rounded-full poppins-regular text-sm hover:border-black hover:bg-black/5 transition-all hover:scale-[1.02] group"
                  >
                    <span>Resume</span>
                    <Download size={16} strokeWidth={1.75} className="transition-transform group-hover:translate-y-0.5" />
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-44 inline-flex items-center justify-between px-5 py-2.5 bg-black text-white rounded-full poppins-regular text-sm hover:bg-black/90 transition-all hover:scale-[1.02] group"
                  >
                    <span>Get in Touch</span>
                    <ArrowDownRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>
                </div>
              </div>
              <div className="space-y-6 poppins-light leading-relaxed" style={{ color: "#222" }}>
                <p>I&apos;m a computer science student interested in building software and understanding how things work under the hood. I enjoy working across different areas of technology, from systems and development to AI, with a focus on learning by building and experimenting.</p>
                <p>I enjoy working across the whole process, from figuring out what to build and exploring an approach to writing the code, testing it, and getting it into a usable state. I&apos;m particularly interested in real-time AI, practical LLM applications, and building tools that are simple, reliable, and useful.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ——— PROJECTS ——— EXACT bencodes: white, Selected Projects, text rows + hover preview */}
      <section id="projects" className="w-full bg-white text-black py-24 px-4">
        <div className="max-w-[900px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="poppins-light text-3xl tracking-[calc(3rem*0.02)] text-center mb-16"
            style={{ color: "black" }}
          >
            Selected Projects
          </motion.h2>

          <div id="projects-list" ref={projectsListRef} className="relative" onMouseMove={handleMouseMove} onMouseLeave={() => { prevHoveredRef.current = null; setHoveredState(null); }}>
            {/* Hover preview — window fixed, content pages inside like bencodes */}
            <AnimatePresence>
              {hovered !== null && (
                <motion.div
                  key="preview-window"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26, mass: 0.85 }}
                  className="pointer-events-none hidden md:[@media(hover:hover)]:block fixed left-0 top-0 z-10 w-[385px] aspect-[16/9] rounded-xl overflow-hidden shadow-2xl border border-black/5 bg-black will-change-transform"
                  style={{ x: springX, y: springY }}
                >
                  <div className="relative w-full h-full overflow-hidden">
                    <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                      <motion.img
                        key={hovered}
                        custom={direction}
                        variants={{
                          enter: (dir) => ({ y: dir > 0 ? -40 : dir < 0 ? 40 : 0, opacity: 0 }),
                          center: { y: 0, opacity: 1 },
                          exit: (dir) => ({ y: dir > 0 ? 40 : dir < 0 ? -40 : 0, opacity: 0 }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: "spring", stiffness: 360, damping: 30, mass: 0.9 }}
                        src={rows[hovered].image}
                        alt=""
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-0">
              {rows.map((r, idx) => (
                <motion.div
                  key={idx}
                  data-project-index={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: idx * 0.04 }}
                  onMouseEnter={(e) => handleHover(idx, e)}
                  onMouseMove={(e) => updateCoordinates(e.clientX, e.clientY)}
                  onClick={() => handleProjectClick(r.id)}
                  className="group relative flex flex-wrap items-center justify-between py-8 md:py-12 border-t border-black/20 last:border-b cursor-pointer"
                  style={{ borderColor: hovered === idx ? "black" : "rgba(0,0,0,0.2)" }}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm poppins-light" style={{ color: hovered === idx ? "black" : "#888" }}>{r.number}</span>
                    <h3 className={`text-5xl max-sm:text-[8vw] tracking-tight transition-all ${hovered !== null && hovered !== idx ? "opacity-30" : "opacity-100"}`} style={{ fontFamily: hovered === idx ? "Poppins, sans-serif" : "Khula, sans-serif", fontWeight: hovered === idx ? 500 : 400, color: hovered === idx ? "black" : hovered !== null ? "#888" : "black" }}>
                      {r.title}
                    </h3>
                  </div>
                  <span className={`hidden md:block text-sm poppins-light whitespace-nowrap ml-8 transition-colors ${hovered !== null && hovered !== idx ? "opacity-30" : "opacity-100"}`} style={{ color: hovered === idx ? "black" : "#666" }}>
                    {r.category}
                  </span>
                  {/* Mobile category below */}
                  <span className="md:hidden absolute bottom-3 right-0 text-xs poppins-light" style={{ color: "#888" }}>{r.category}</span>
                  <img
                    src={r.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="mt-4 aspect-video w-full rounded-lg object-cover md:[@media(hover:hover)]:hidden"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ——— SKILLS — KINETIC MONOTONE TICKER ——— */}
      {/* Whole section is the interactive zone: wheel input scrolls only the
          marquees (never the page), and the cursor ring expands with the
          "<- Scroll ->" label. data-lenis-prevent stops Lenis hijacking it. */}
      <section id="skills" className="w-full bg-white text-black py-20 overflow-hidden select-none">
        {/* Interactive zone — trimmed to ~80% width: wheel input here scrolls
            only the marquees (never the page) and the cursor ring expands with
            the "<- Scroll ->" label. data-lenis-prevent stops Lenis hijacking. */}
        <div
          ref={skillsZoneRef}
          data-cursor-label="<- Scroll ->"
          data-lenis-prevent
          onMouseEnter={() => setSkillsHovered(true)}
          onMouseLeave={() => setSkillsHovered(false)}
          className="w-[80%] mx-auto"
        >
        <div className="max-w-[900px] mx-auto px-4 mb-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold poppins-regular">
              Skills
            </span>
          </motion.div>
        </div>

        {/* Row 1: Technical & AI Stack (Left) */}
        <InteractiveMarqueeRow
          ref={techRowRef}
          items={technicalSkills}
          direction="left"
          speed={0.55}
          fontClass="khula-regular"
          textOpacity="text-black/85"
          paused={skillsHovered}
          onSecretClick={() => handleSecretClick("skill-0")}
        />

        {/* Row 2: Execution, Leadership & Strategy (Right / Reverse) */}
        <div className="mt-2">
          <InteractiveMarqueeRow
            ref={execRowRef}
            items={executionSkills}
            direction="right"
            speed={0.5}
            fontClass="khula-light"
            textOpacity="text-black/75"
            paused={skillsHovered}
            onSecretClick={() => handleSecretClick("skill-1")}
          />
        </div>

        {/* Secret easter-egg triggers preserved */}
        <div className="opacity-0 h-0 overflow-hidden" aria-hidden>
          <span onClick={() => handleSecretClick("skill-0")}>cert-0</span>
          <span onClick={() => handleSecretClick("skill-1")}>cert-1</span>
          <span onClick={() => handleSecretClick("skill-2")}>cert-2</span>
        </div>
        </div>
      </section>

      {/* ——— CONTACT ——— EXACT bencodes: Want to collaborate? Let's have a chat! + Email/LinkedIn pills + jj */}
      <section id="contact" className="relative w-full bg-white text-black py-24 px-4 overflow-hidden flex flex-col items-center justify-center min-h-[70vh]">
        {/* blurred blobs bottom */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-[600px] h-[400px] bg-[#b1afff]/30 blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[600px] h-[400px] bg-[#bbe9ff]/30 blur-[100px] rounded-full translate-y-1/3 translate-x-1/4" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[800px] mx-auto text-center"
        >
          <p className="poppins-semibold text-lg" style={{ color: "#666" }}>Want to collaborate?</p>
          <h2 className="khula-bold text-6xl md:text-7xl tracking-tight mt-2" style={{ color: "black" }}>Let&apos;s have a chat!</h2>
          <div className="mt-10 flex justify-center gap-4">
            <button onClick={() => setEmailModalOpen(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-black poppins-regular text-sm hover:bg-black hover:text-white transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7L22 6"/></svg>
              Email
            </button>
            <a href="https://linkedin.com/in/gaminbhoot" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-black poppins-regular text-sm hover:bg-black hover:text-white transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>
          </div>
          <div className="mt-16">
            <p className="poppins-light" style={{ color: "black" }}>Jay Joshi</p>
            <p className="text-xs poppins-light mt-1" style={{ color: "#888" }}>Portfolio — AI/ML & Frontend</p>
          </div>
        </motion.div>
      </section>

      <CurveWipe isVisible={wipeActive} />

      {/* ——— EMAIL MODAL ——— same Formspree fields, smooth pop like bencodes preview */}
      <AnimatePresence>
        {emailModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setEmailModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 26, mass: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setEmailModalOpen(false)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-black/10 overflow-hidden"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-black/10">
                  <h3 className="khula-semibold text-lg">Send a message</h3>
                  <button onClick={() => setEmailModalOpen(false)} className="h-8 w-8 inline-flex items-center justify-center rounded-full hover:bg-black/5 transition-colors" aria-label="Close">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className="p-6">
                  {modalStatus === "success" ? (
                    <div className="py-8 text-center">
                      <p className="khula-semibold text-lg">Message sent!</p>
                      <p className="poppins-light text-sm mt-2" style={{ color: "#666" }}>Thanks — I&apos;ll get back to you shortly.</p>
                      <button onClick={() => { setEmailModalOpen(false); setTimeout(() => setModalStatus("idle"), 300); }} className="mt-6 px-6 py-2.5 rounded-full bg-black text-white poppins-regular text-sm hover:bg-black/90 transition-colors">Close</button>
                    </div>
                  ) : modalStatus === "error" ? (
                    <div className="py-8 text-center">
                      <p className="khula-semibold">Something went wrong.</p>
                      <p className="poppins-light text-sm mt-2" style={{ color: "#666" }}>Please try again or email directly.</p>
                      <button onClick={() => setModalStatus("idle")} className="mt-6 px-6 py-2.5 rounded-full border border-black poppins-regular text-sm">Try again</button>
                    </div>
                  ) : (
                    <form onSubmit={handleModalSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <label className="space-y-1.5">
                          <span className="text-xs poppins-light" style={{ color: "#666" }}>Name</span>
                          <input name="name" required placeholder="Full Name" className="w-full rounded-xl border border-black/10 bg-[#f8f9fb] px-3.5 py-3 text-sm poppins-light placeholder:text-black/40 focus:outline-none focus:border-black focus:bg-white focus:ring-1 focus:ring-black" />
                        </label>
                        <label className="space-y-1.5">
                          <span className="text-xs poppins-light" style={{ color: "#666" }}>Email</span>
                          <input name="email" type="email" required placeholder="email@example.com" className="w-full rounded-xl border border-black/10 bg-[#f8f9fb] px-3.5 py-3 text-sm poppins-light placeholder:text-black/40 focus:outline-none focus:border-black focus:bg-white focus:ring-1 focus:ring-black" />
                        </label>
                      </div>
                      <label className="space-y-1.5 block">
                        <span className="text-xs poppins-light" style={{ color: "#666" }}>Subject</span>
                        <input name="subject" placeholder="Frontend Engineer @ Acme" className="w-full rounded-xl border border-black/10 bg-[#f8f9fb] px-3.5 py-3 text-sm poppins-light placeholder:text-black/40 focus:outline-none focus:border-black focus:bg-white focus:ring-1 focus:ring-black" />
                      </label>
                      <label className="space-y-1.5 block">
                        <span className="text-xs poppins-light" style={{ color: "#666" }}>Message</span>
                        <textarea name="message" required rows={4} placeholder="What are you building?" className="w-full rounded-xl border border-black/10 bg-[#f8f9fb] px-3.5 py-3 text-sm poppins-light placeholder:text-black/40 focus:outline-none focus:border-black focus:bg-white focus:ring-1 focus:ring-black resize-none" />
                      </label>
                      <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => setEmailModalOpen(false)} className="flex-1 h-11 rounded-full border border-black/15 poppins-regular text-sm hover:bg-black/5 transition-colors">Cancel</button>
                        <button disabled={modalStatus === "submitting"} className="flex-1 h-11 rounded-full bg-black text-white poppins-regular text-sm hover:bg-black/90 transition-colors disabled:opacity-60">
                          {modalStatus === "submitting" ? "Sending…" : "Send Message"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
