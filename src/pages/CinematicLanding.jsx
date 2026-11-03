import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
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

// Ambient floating light particles to give continuous living atmosphere
const PARTICLE_CONFIGS = [
  { id: 1, left: "18%", size: 6, delay: 0, duration: 6 },
  { id: 2, left: "32%", size: 4, delay: 1.5, duration: 7.5 },
  { id: 3, left: "68%", size: 5, delay: 0.8, duration: 6.8 },
  { id: 4, left: "82%", size: 7, delay: 2.2, duration: 8 },
  { id: 5, left: "50%", size: 4, delay: 3, duration: 7 },
];

const CinematicLanding = ({ isHomeEntrance = false }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isNameComplete, setIsNameComplete] = useState(prefersReducedMotion);

  const firstName = "PERATCHI";
  const lastName = "MANIKANDAN";
  const totalLetters = firstName.length + lastName.length;

  // Stagger calculations based on motion-design easing tokens
  const letterDelay = 0.048;
  const initialDelay = 0.25;
  const totalDuration = prefersReducedMotion
    ? 0
    : (initialDelay + totalLetters * letterDelay + 0.3) * 1000;

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsNameComplete(true);
      return;
    }
    const timer = setTimeout(() => {
      setIsNameComplete(true);
    }, totalDuration);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion, totalDuration]);

  // Mouse parallax physics using useMotionValue & useSpring (no React re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 90 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const portraitTiltX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const portraitTiltY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const auraShiftX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const auraShiftY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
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

  // Kinetic typography variants --ease-out-expo
  const letterContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: letterDelay,
        delayChildren: initialDelay,
      },
    },
  };

  const letterVariant = {
    hidden: {
      opacity: 0,
      y: 45,
      scale: 1.25,
      filter: "blur(12px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.55,
        ease: [0.19, 1, 0.22, 1], // --ease-out-expo
      },
    },
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[100dvh] flex flex-col justify-center items-center overflow-hidden bg-[#FFF3E0] text-[#111111] select-none px-4 sm:px-6 py-12"
      style={{ fontFamily: "'Bebas Neue', 'Plus Jakarta Sans', sans-serif" }}
    >
      {/* ── 1. LIVING ATMOSPHERIC BACKGROUND ─────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none -z-10 overflow-hidden"
        aria-hidden="true"
      >
        {/* Soft background portrait watermark with gentle slow breath */}
        <motion.div
          animate={
            prefersReducedMotion
              ? {}
              : { scale: [1, 1.03, 1], opacity: [0.09, 0.13, 0.09] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 mix-blend-multiply filter blur-[1px]"
        >
          <img
            src={profileImg}
            alt="Peratchi Manikandan Atmosphere"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Ambient Red & Warm Radial Gradients */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 20%, rgba(255, 243, 224, 0.85) 65%, #FFF3E0 100%)",
          }}
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? {}
              : { scale: [1, 1.1, 1], opacity: [0.22, 0.32, 0.22] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-36 left-1/2 -translate-x-1/2 w-[760px] h-[540px] rounded-full blur-3xl pointer-events-none"
          style={{
            background: "radial-gradient(circle, #D72638 0%, transparent 70%)",
          }}
        />

        {/* Floating gentle light particles */}
        {!prefersReducedMotion &&
          PARTICLE_CONFIGS.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-[#D72638] pointer-events-none"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                bottom: "-20px",
              }}
              animate={{
                y: [0, -800],
                opacity: [0, 0.35, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "linear",
              }}
            />
          ))}
      </div>

      {/* ── 2. CENTER STAGE CONTENT ────────────────────────────────────────── */}
      <main className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
        {/* REVEALED PORTRAIT: Appears above name when animation completes */}
        {/* FRAMELESS: Completely cut-out silhouette with dynamic glowing backlit halo */}
        <div className="min-h-[220px] sm:min-h-[260px] flex items-center justify-center mb-3 sm:mb-5">
          <AnimatePresence>
            {isNameComplete && (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.82, y: -24 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.82 }}
                transition={{
                  duration: 0.7,
                  ease: [0.23, 1, 0.32, 1], // --ease-out-quint
                }}
                className="relative flex items-center justify-center group"
              >
                {/* Dynamic Backlit Glowing Halo (Pulses continuously & reacts to mouse parallax) */}
                <motion.div
                  style={
                    prefersReducedMotion
                      ? {
                          background:
                            "radial-gradient(circle, rgba(215, 38, 56, 0.58) 0%, rgba(215, 38, 56, 0.22) 48%, transparent 72%)",
                        }
                      : {
                          x: auraShiftX,
                          y: auraShiftY,
                          background:
                            "radial-gradient(circle, rgba(215, 38, 56, 0.58) 0%, rgba(215, 38, 56, 0.22) 48%, transparent 72%)",
                        }
                  }
                  animate={
                    prefersReducedMotion
                      ? {}
                      : {
                          scale: [1, 1.09, 1],
                          opacity: [0.65, 0.9, 0.65],
                        }
                  }
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] rounded-full blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* Frameless Silhouette Portrait with Subtle Living Idle Float */}
                <motion.div
                  style={
                    prefersReducedMotion
                      ? {}
                      : {
                          rotateX: portraitTiltX,
                          rotateY: portraitTiltY,
                        }
                  }
                  animate={
                    prefersReducedMotion
                      ? {}
                      : {
                          y: [0, -7, 0],
                        }
                  }
                  transition={{
                    duration: 4.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 w-40 sm:w-48 md:w-56 h-auto flex items-center justify-center"
                >
                  <img
                    src={profileImg}
                    alt="Peratchi Manikandan"
                    className="w-full h-auto max-h-[270px] object-contain drop-shadow-[0_18px_36px_rgba(215,38,56,0.42)] drop-shadow-[0_4px_12px_rgba(17,17,17,0.28)] filter contrast-[1.04] pointer-events-none"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* NETFLIX-STYLE LETTER-BY-LETTER KINETIC NAME */}
        <motion.h1
          variants={letterContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center cursor-default m-0 p-0 font-normal"
          aria-label="PERATCHI MANIKANDAN"
        >
          {/* First Name & Last Name row */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-7 leading-none">
            {/* First Name: PERATCHI */}
            <div className="flex items-center">
              {firstName.split("").map((letter, idx) => (
                <motion.span
                  key={`first-${idx}`}
                  variants={letterVariant}
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : {
                          y: -8,
                          scale: 1.1,
                          color: "#111111",
                          transition: { duration: 0.15, ease: "easeOut" },
                        }
                  }
                  className="inline-block text-4xl sm:text-7xl md:text-8xl lg:text-[7.6rem] font-black text-[#D72638] tracking-wider transition-colors"
                  style={{
                    textShadow:
                      "0 4px 22px rgba(215, 38, 56, 0.38), 0 2px 4px rgba(17, 17, 17, 0.22)",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Last Name: MANIKANDAN */}
            <div className="flex items-center">
              {lastName.split("").map((letter, idx) => (
                <motion.span
                  key={`last-${idx}`}
                  variants={letterVariant}
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : {
                          y: -8,
                          scale: 1.1,
                          color: "#111111",
                          transition: { duration: 0.15, ease: "easeOut" },
                        }
                  }
                  className="inline-block text-4xl sm:text-7xl md:text-8xl lg:text-[7.6rem] font-black text-[#D72638] tracking-wider transition-colors"
                  style={{
                    textShadow:
                      "0 4px 22px rgba(215, 38, 56, 0.38), 0 2px 4px rgba(17, 17, 17, 0.22)",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.h1>

        {/* ROLE SUBTITLE & ONLY TWO BUTTONS: Revealed after name animation */}
        <AnimatePresence>
          {isNameComplete && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.15,
                ease: [0.165, 0.84, 0.44, 1], // --ease-out-quart
              }}
              className="mt-4 sm:mt-5 space-y-7 max-w-xl mx-auto"
            >
              {/* Role Title in Netflix Letter Style */}
              <motion.p
                initial={
                  prefersReducedMotion ? false : { letterSpacing: "0.15em" }
                }
                animate={{ letterSpacing: "0.32em" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-xl sm:text-2xl md:text-3xl font-bold text-[#111111] uppercase"
              >
                Full Stack Developer | MERN | AWS
              </motion.p>

              {/* ONLY TWO BUTTONS: Selected Work & Get in Touch */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-1 font-['Plus_Jakarta_Sans'] font-bold text-sm sm:text-base">
                {/* Button 1: Selected Work (Primary Red) */}
                <motion.div
                  whileHover={
                    prefersReducedMotion ? {} : { scale: 1.04, y: -2 }
                  }
                  whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link
                    to="/projects"
                    className="group inline-flex items-center gap-2 bg-[#D72638] hover:bg-[#b81d2d] text-[#FFF3E0] px-8 py-4 rounded-xl shadow-[0_6px_26px_rgba(215,38,56,0.35)] hover:shadow-[0_8px_32px_rgba(215,38,56,0.48)] transition-all"
                  >
                    <span>Selected Work</span>
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1.5 transition-transform duration-200"
                    />
                  </Link>
                </motion.div>

                {/* Button 2: Get in Touch (Secondary Black Outline) */}
                <motion.div
                  whileHover={
                    prefersReducedMotion ? {} : { scale: 1.04, y: -2 }
                  }
                  whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-transparent hover:bg-black/5 text-[#111111] border-2 border-[#111111] hover:border-[#D72638] hover:text-[#D72638] px-8 py-4 rounded-xl transition-all"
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
                    className="p-3.5 rounded-xl border-2 border-[#111111]/30 hover:border-[#D72638] text-[#111111] hover:text-[#D72638] transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl border-2 border-[#111111]/30 hover:border-[#D72638] text-[#111111] hover:text-[#D72638] transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Delicate living scroll indicator */}
              {isHomeEntrance && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="pt-6 flex justify-center"
                >
                  <button
                    onClick={scrollToNextSection}
                    className="group flex flex-col items-center gap-1.5 text-xs font-['Plus_Jakarta_Sans'] font-semibold text-[#555555] hover:text-[#D72638] transition-colors cursor-pointer"
                    aria-label="Scroll to exploration sections"
                  >
                    <span className="tracking-widest uppercase text-[10px]">
                      Scroll to explore
                    </span>
                    <motion.div
                      animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ChevronDown size={18} className="text-[#D72638]" />
                    </motion.div>
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default CinematicLanding;
