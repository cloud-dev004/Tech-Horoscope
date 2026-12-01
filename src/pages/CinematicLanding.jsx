import { useState, useEffect } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Github, Linkedin } from "../components/icons/SocialIcons";
import { personalInfo } from "../data/profile";
import profileImg from "../assets/profile7.webp";

// Unified cubic-bezier easing token: cubic-bezier(0.22, 1, 0.36, 1)
const EASE_OUT_CUBIC = [0.22, 1, 0.36, 1];

const CinematicLanding = ({ isHomeEntrance = false }) => {
  const prefersReducedMotion = useReducedMotion();
  const [introComplete, setIntroComplete] = useState(
    Boolean(prefersReducedMotion),
  );
  const [canHover, setCanHover] = useState(false);

  const firstName = "PERATCHI";
  const lastName = "MANIKANDAN";

  // Enable hover/parallax only on fine-pointer desktop devices
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      setCanHover(true);
    }
  }, []);

  // Remove will-change hints once orchestrated intro completes (~2.4s)
  useEffect(() => {
    if (prefersReducedMotion) {
      setIntroComplete(true);
      return;
    }
    const timer = setTimeout(() => {
      setIntroComplete(true);
    }, 2400);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  // Subtle mouse parallax physics on portrait layers (damped spring, no re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 32, stiffness: 80, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const echoX = useTransform(smoothX, [-0.5, 0.5], [6, -6]);
  const echoY = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handleMouseMove = (e) => {
    if (!canHover || prefersReducedMotion) return;
    const { innerWidth, innerHeight } = window;
    mouseX.set(e.clientX / innerWidth - 0.5);
    mouseY.set(e.clientY / innerHeight - 0.5);
  };

  const scrollToNextSection = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  // ── Orchestrated Timeline Animation Variants (GPU transform + opacity only) ──
  // 1. Diagonal ribbons & double-exposure echo
  const backdropRibbonVariant = {
    hidden: { opacity: 0, x: 28 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1.0, delay: 0.1, ease: EASE_OUT_CUBIC },
    },
  };

  const echoVariant = {
    hidden: { opacity: 0, x: 20, scale: 1.03 },
    visible: {
      opacity: 0.24,
      x: 0,
      scale: 1,
      transition: { duration: 1.2, delay: 0.25, ease: EASE_OUT_CUBIC },
    },
  };

  // 2. Foreground portrait: rises & scales subtly into place
  const portraitVariant = {
    hidden: {
      opacity: 0,
      y: 24,
      scale: 1.04,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.15,
        ease: EASE_OUT_CUBIC,
      },
    },
  };

  // 3. Tagline above name
  const taglineVariant = {
    hidden: {
      opacity: 0,
      y: 14,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay: 0.25,
        ease: EASE_OUT_CUBIC,
      },
    },
  };

  // 4. Name: kinetic letter-by-letter reveal inside vertical clip mask
  const nameContainerVariant = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.35,
      },
    },
  };

  const lineVariant = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const letterVariant = {
    hidden: {
      opacity: 0,
      y: "45%",
    },
    visible: {
      opacity: 1,
      y: "0%",
      transition: {
        duration: 0.8,
        ease: EASE_OUT_CUBIC,
      },
    },
  };

  // 5. Tapered crimson brush underline
  const underlineVariant = {
    hidden: { opacity: 0, scaleX: 0 },
    visible: {
      opacity: 1,
      scaleX: 1,
      transition: {
        duration: 0.7,
        delay: 1.05,
        ease: EASE_OUT_CUBIC,
      },
    },
  };

  // 6. Pill CTA buttons & social icons
  const buttonsVariant = {
    hidden: {
      opacity: 0,
      y: 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 1.3,
        ease: EASE_OUT_CUBIC,
      },
    },
  };

  // 7. Scroll cue at bottom-center
  const scrollCueVariant = {
    hidden: {
      opacity: 0,
      y: 10,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 1.6,
        ease: EASE_OUT_CUBIC,
      },
    },
  };

  const willChangeStyle = {
    willChange: introComplete ? "auto" : "transform, opacity",
  };

  // Smooth letter hover without instant flicker
  const getLetterHover = (isInitial) =>
    prefersReducedMotion
      ? {}
      : {
          y: -3,
          color: isInitial ? "#111111" : "#D72638",
          transition: { duration: 0.3, ease: EASE_OUT_CUBIC },
        };

  // Full-bleed 100svh hero: content starts below the 4rem transparent header while ribbons extend to y=0
  const heightClasses = isHomeEntrance
    ? "min-h-[100svh] lg:h-[100svh] lg:max-h-[100svh] pt-16"
    : "min-h-[100svh] lg:h-[100svh] lg:max-h-[100svh] pt-6 lg:pt-0";

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className={`relative w-full ${heightClasses} flex flex-col justify-between overflow-hidden bg-[#FFF3E0] text-[#111111] select-none pb-14 lg:pb-0 px-5 sm:px-8 lg:px-14`}
    >
      {/* ── FULL-BLEED AMBIENT & DIAGONAL RIBBON BACKDROP STAGE ────────── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Warm radial glow on left canvas */}
        <div
          className="absolute -left-[10%] top-[15%] w-[480px] h-[480px] rounded-full opacity-[0.06]"
          style={{
            background:
              "radial-gradient(circle, #D72638 0%, rgba(215, 38, 56, 0) 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Right-side Diagonal Crimson Speed Ribbons & Hairline Frame (Desktop/Landscape lg+) */}
        <motion.div
          variants={backdropRibbonVariant}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 66%, transparent 98%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 66%, transparent 98%)",
            ...willChangeStyle,
          }}
          className="hidden lg:block absolute inset-y-0 right-0 w-[56%] pointer-events-none"
        >
          {/* Thin hairline tilted rounded outline frame behind left shoulder */}
          <div className="absolute left-[14%] bottom-[12%] w-[42%] h-[60%] rounded-[2rem] border border-[#D72638]/30 -skew-x-[16deg]" />

          {/* Primary diagonal crimson gradient ribbon extending cleanly to top-right */}
          <div
            className="absolute right-[18%] -top-[18%] w-[18%] h-[130%] -skew-x-[28deg]"
            style={{
              background:
                "linear-gradient(180deg, rgba(215, 38, 56, 0.88) 0%, rgba(215, 38, 56, 0.44) 55%, rgba(215, 38, 56, 0) 94%)",
            }}
          />

          {/* Secondary wider diagonal soft crimson wash */}
          <div
            className="absolute -right-[8%] -top-[10%] w-[36%] h-[125%] -skew-x-[28deg]"
            style={{
              background:
                "linear-gradient(180deg, rgba(215, 38, 56, 0.24) 0%, rgba(215, 38, 56, 0.1) 60%, rgba(215, 38, 56, 0) 95%)",
            }}
          />
        </motion.div>

        {/* Ghosted Double-Exposure Secondary Portrait (Desktop/Landscape lg+) */}
        <motion.div
          variants={echoVariant}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          style={{
            x: canHover && !prefersReducedMotion ? echoX : 0,
            y: canHover && !prefersReducedMotion ? echoY : 0,
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.65) 60%, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.65) 60%, transparent 95%)",
            ...willChangeStyle,
          }}
          className="hidden lg:flex absolute right-[3%] xl:right-[6%] bottom-0 h-[88%] max-h-[82svh] items-end justify-end z-[2] pointer-events-none"
        >
          <img
            src={profileImg}
            alt=""
            loading="eager"
            decoding="async"
            width="816"
            height="1224"
            className="h-full w-auto object-contain object-bottom grayscale contrast-[1.06] select-none"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 20%, black 82%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 20%, black 82%, transparent 100%)",
            }}
          />
        </motion.div>
      </div>

      {/* ── MAIN 2-COLUMN ASYMMETRIC SPLIT CONTAINER ───────────────────── */}
      <main className="relative z-10 w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-3 sm:gap-5 lg:gap-8 min-h-0">
        {/* ── LEFT COLUMN: TAGLINE, SLANTED KINETIC NAME, UNDERLINE, CTAS ── */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-center lg:items-start justify-center text-center lg:text-left pb-2 lg:pb-8 z-20">
          {/* Tagline with leading crimson rule */}
          <motion.div
            variants={taglineVariant}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            style={willChangeStyle}
            className="flex items-center justify-center lg:justify-start gap-3 mb-2 sm:mb-3"
          >
            <span
              className="hidden sm:inline-block w-7 lg:w-9 h-[2px] bg-[#D72638] shrink-0"
              aria-hidden="true"
            />
            <p
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 sm:gap-x-2.5 gap-y-0.5 text-[#111111]/85 uppercase tracking-[0.2em] sm:tracking-[0.24em] m-0"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: "normal",
                fontSynthesis: "none",
                fontSize: "clamp(0.75rem, 1.05vw, 0.98rem)",
                lineHeight: 1.25,
              }}
            >
              <span className="whitespace-nowrap">FULL STACK DEVELOPER</span>
              <span className="text-[#D72638] opacity-80" aria-hidden="true">
                ·
              </span>
              <span className="whitespace-nowrap">MERN</span>
              <span className="text-[#D72638] opacity-80" aria-hidden="true">
                ·
              </span>
              <span className="whitespace-nowrap">AWS</span>
            </p>
          </motion.div>

          {/* Slanted Two-Line Display Name (P + ERATCHI / M + ANIKANDAN) */}
          <motion.h1
            variants={nameContainerVariant}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            aria-label="PERATCHI MANIKANDAN"
            className="flex flex-col items-center lg:items-start m-0 p-0 -skew-x-[7deg] select-none"
            style={{
              fontFamily: "var(--font-hero)",
              fontWeight: "normal",
              fontSynthesis: "none",
            }}
          >
            {/* Line 1: PERATCHI */}
            <motion.div
              variants={lineVariant}
              className="flex items-baseline justify-center lg:justify-start leading-[0.88] pr-1"
            >
              {firstName.split("").map((letter, idx) => {
                const isInitial = idx === 0;
                return (
                  <div
                    key={`first-${idx}`}
                    className="overflow-y-hidden inline-flex px-[0.015em]"
                  >
                    <motion.span
                      variants={letterVariant}
                      whileHover={getLetterHover(isInitial)}
                      className={`inline-block cursor-default font-normal tracking-[0.02em] ${
                        isInitial ? "text-[#D72638]" : "text-[#111111]"
                      }`}
                      style={{
                        fontSize: isInitial
                          ? "clamp(2.75rem, 7vw, 6.2rem)"
                          : "clamp(2.4rem, 6.1vw, 5.4rem)",
                        lineHeight: 0.9,
                        ...willChangeStyle,
                      }}
                    >
                      {letter}
                    </motion.span>
                  </div>
                );
              })}
            </motion.div>

            {/* Line 2: MANIKANDAN */}
            <motion.div
              variants={lineVariant}
              className="flex items-baseline justify-center lg:justify-start leading-[0.88] mt-1 sm:mt-1.5 pr-1"
            >
              {lastName.split("").map((letter, idx) => {
                const isInitial = idx === 0;
                return (
                  <div
                    key={`last-${idx}`}
                    className="overflow-y-hidden inline-flex px-[0.015em]"
                  >
                    <motion.span
                      variants={letterVariant}
                      whileHover={getLetterHover(isInitial)}
                      className={`inline-block cursor-default font-normal tracking-[0.02em] ${
                        isInitial ? "text-[#D72638]" : "text-[#111111]"
                      }`}
                      style={{
                        fontSize: isInitial
                          ? "clamp(2.75rem, 7vw, 6.2rem)"
                          : "clamp(2.4rem, 6.1vw, 5.4rem)",
                        lineHeight: 0.9,
                        ...willChangeStyle,
                      }}
                    >
                      {letter}
                    </motion.span>
                  </div>
                );
              })}
            </motion.div>
          </motion.h1>

          {/* Tapered Crimson Brush Underline */}
          <motion.div
            variants={underlineVariant}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            style={willChangeStyle}
            className="w-48 sm:w-64 lg:w-80 mt-1.5 sm:mt-2 mb-4 sm:mb-6 origin-center lg:origin-left"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 360 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-2.5 sm:h-3 overflow-visible"
            >
              <path
                d="M2 8.5C92 3.2 214 2.5 358 5.2C242 5.4 115 7.4 2 10.5Z"
                fill="#D72638"
              />
            </svg>
          </motion.div>

          {/* Pill CTA Buttons & Social Links */}
          <motion.div
            variants={buttonsVariant}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            style={willChangeStyle}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 font-['Plus_Jakarta_Sans'] font-semibold text-xs sm:text-sm"
          >
            {/* Button 1: Selected Work (Crimson Pill) */}
            <motion.div
              whileHover={prefersReducedMotion ? {} : { scale: 1.03, y: -2 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 bg-[#D72638] hover:bg-[#b81d2d] text-[#FFF3E0] px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full shadow-[0_6px_22px_rgba(215,38,56,0.32)] hover:shadow-[0_8px_28px_rgba(215,38,56,0.45)] transition-all"
              >
                <span>Selected Work</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            </motion.div>

            {/* Button 2: Get in Touch (Outlined Pill) */}
            <motion.div
              whileHover={prefersReducedMotion ? {} : { scale: 1.03, y: -2 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#FFF3E0]/85 backdrop-blur-sm hover:bg-[#111111] text-[#111111] hover:text-[#FFF3E0] border-[1.75px] border-[#111111] px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full transition-all shadow-sm"
              >
                <span>Get in Touch</span>
              </Link>
            </motion.div>

            {/* Social Links: GitHub & LinkedIn */}
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-xl bg-[#FFF3E0]/80 backdrop-blur-sm border border-[#111111]/25 hover:border-[#D72638] text-[#111111] hover:text-[#D72638] transition-colors shadow-sm"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-xl bg-[#FFF3E0]/80 backdrop-blur-sm border border-[#111111]/25 hover:border-[#D72638] text-[#111111] hover:text-[#D72638] transition-colors shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN: MAIN FOREGROUND PORTRAIT + MOBILE/TABLET ACCENT ── */}
        <div className="order-1 lg:order-2 lg:col-span-6 relative w-full h-[32svh] min-h-[210px] max-h-[265px] sm:h-[38svh] sm:max-h-[370px] lg:h-full lg:max-h-none flex items-end justify-center lg:justify-end pointer-events-none">
          {/* Mobile & Tablet (< lg) soft diagonal crimson ribbon with top & bottom feathered mask */}
          <div
            className="lg:hidden absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 28%, black 66%, transparent 98%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 28%, black 66%, transparent 98%)",
            }}
            aria-hidden="true"
          >
            <div className="relative flex items-center justify-center w-64 sm:w-80 h-full">
              <div className="absolute left-2 sm:left-4 bottom-[14%] w-36 sm:w-44 h-[70%] rounded-3xl border border-[#D72638]/30 -skew-x-[14deg]" />
              <div
                className="w-28 sm:w-36 h-[92%] -skew-x-[24deg] translate-x-6 sm:translate-x-8 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(215, 38, 56, 0.72) 0%, rgba(215, 38, 56, 0.3) 65%, transparent 100%)",
                }}
              />
            </div>
          </div>

          {/* Main Foreground Portrait */}
          <motion.div
            variants={portraitVariant}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            style={{
              x: canHover && !prefersReducedMotion ? portraitX : 0,
              y: canHover && !prefersReducedMotion ? portraitY : 0,
              ...willChangeStyle,
            }}
            className="relative z-[5] h-full lg:h-[94%] max-h-[84svh] flex items-end justify-center lg:pr-20"
          >
            <div
              className="relative h-full w-auto flex items-end justify-center"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 70%, rgba(0,0,0,0.45) 88%, transparent 99%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 70%, rgba(0,0,0,0.45) 88%, transparent 99%)",
              }}
            >
              <img
                src={profileImg}
                alt="Peratchi Manikandan"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                width="816"
                height="1224"
                className="h-full w-auto max-h-full object-contain object-bottom pointer-events-none select-none filter contrast-[1.03] drop-shadow-[0_12px_28px_rgba(17,17,17,0.12)]"
              />
            </div>
          </motion.div>
        </div>
      </main>

      {/* ── BOTTOM CENTER SCROLL CUE ──────────────────────────────────── */}
      {isHomeEntrance && (
        <motion.div
          variants={scrollCueVariant}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          style={willChangeStyle}
          className="relative lg:absolute lg:bottom-4 lg:left-1/2 lg:-translate-x-1/2 z-20 mt-2 lg:mt-0 flex justify-center"
        >
          {/* <button
            onClick={scrollToNextSection}
            className="group flex flex-col items-center gap-1 font-['Plus_Jakarta_Sans'] text-[#111111]/75 hover:text-[#D72638] transition-colors cursor-pointer"
            aria-label="Scroll to exploration sections"
          >
            <span className="tracking-[0.26em] uppercase text-[9px] sm:text-[10px] font-semibold">
              Scroll to explore
            </span>
            <span
              className="w-[1px] h-2.5 sm:h-3 bg-[#111111]/30 group-hover:bg-[#D72638]/60 transition-colors"
              aria-hidden="true"
            />
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, 4, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ChevronDown size={15} className="text-[#D72638]" />
            </motion.div>
          </button> */}
        </motion.div>
      )}
    </section>
  );
};

export default CinematicLanding;
