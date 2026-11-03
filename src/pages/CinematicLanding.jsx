import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Github, Linkedin } from "../components/icons/SocialIcons";
import { personalInfo } from "../data/profile";
import profileImg from "../assets/profile7.webp";
import HeroName from "../components/HeroName";
import {
  heroContainerVariants,
  heroItemVariants,
  heroPortraitVariants,
} from "../lib/motion";

const CinematicLanding = ({ isHomeEntrance = false }) => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToNextSection = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <div
      className="relative w-full min-h-[100dvh] flex flex-col justify-center items-center overflow-hidden bg-[#FFF3E0] text-[#111111] select-none px-4 sm:px-6 py-12"
      style={{ fontFamily: "'Bebas Neue', 'Plus Jakarta Sans', sans-serif" }}
    >
      {/* ── 1. ATMOSPHERIC BACKGROUND (Static CSS radial gradients, GPU-friendly) ── */}
      <div
        className="absolute inset-0 pointer-events-none -z-10 overflow-hidden"
        aria-hidden="true"
      >
        {/* Soft background portrait watermark */}
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-multiply pointer-events-none overflow-hidden"
          style={{ contain: "strict" }}
        >
          <img
            src={profileImg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top pointer-events-none"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Ambient Warm Radial Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 20%, rgba(255, 243, 224, 0.85) 65%, #FFF3E0 100%)",
          }}
        />

        {/* Static soft red glow behind stage */}
        <div
          className="absolute -top-36 left-1/2 -translate-x-1/2 w-[680px] h-[480px] rounded-full pointer-events-none opacity-20"
          style={{
            background: "radial-gradient(circle, #D72638 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── 2. CENTER STAGE CONTENT (Single Orchestrated Timeline, Zero Layout Shift) ── */}
      <motion.main
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
        custom={prefersReducedMotion}
        className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center"
      >
        {/* REVEALED PORTRAIT: Preserves exact layout dimensions from first frame */}
        <motion.div
          variants={heroPortraitVariants}
          custom={prefersReducedMotion}
          className="relative flex items-center justify-center mb-3 sm:mb-4"
        >
          {/* Static Soft Glow Halo behind portrait */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 sm:w-60 h-48 sm:h-60 rounded-full pointer-events-none opacity-40"
            style={{
              background:
                "radial-gradient(circle, rgba(215, 38, 56, 0.6) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />

          {/* Frameless Silhouette Portrait with fixed container aspect ratio */}
          <div className="relative z-10 w-36 sm:w-44 md:w-52 h-[190px] sm:h-[230px] md:h-[260px] flex items-center justify-center">
            <img
              src={profileImg}
              alt="Peratchi Manikandan"
              width="208"
              height="260"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="w-full h-full object-contain drop-shadow-[0_14px_28px_rgba(215,38,56,0.32)] filter contrast-[1.04] pointer-events-none"
            />
          </div>
        </motion.div>

        {/* HERO NAME: Word-level GPU reveal, zero line-wrapping or sideways jitter */}
        <HeroName />

        {/* ROLE SUBTITLE: Balanced chips, prevents orphaned "| AWS" on any viewport */}
        <motion.div
          variants={heroItemVariants}
          custom={prefersReducedMotion}
          className="mt-4 sm:mt-5 max-w-xl mx-auto"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1 text-sm sm:text-lg md:text-xl font-bold text-[#111111] uppercase tracking-[0.18em] font-['Plus_Jakarta_Sans']">
            <span className="whitespace-nowrap">Full Stack Developer</span>
            <span className="text-[#D72638] select-none" aria-hidden="true">
              •
            </span>
            <span className="whitespace-nowrap">MERN</span>
            <span className="text-[#D72638] select-none" aria-hidden="true">
              •
            </span>
            <span className="whitespace-nowrap">AWS</span>
          </div>
        </motion.div>

        {/* ACTION BUTTONS & SOCIALS: Usable immediately from frame 0 */}
        <motion.div
          variants={heroItemVariants}
          custom={prefersReducedMotion}
          className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 font-['Plus_Jakarta_Sans'] font-bold text-sm sm:text-base"
        >
          {/* Button 1: Selected Work (Primary Red) */}
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 bg-[#D72638] hover:bg-[#b81d2d] text-[#FFF3E0] px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl shadow-[0_4px_20px_rgba(215,38,56,0.3)] hover:shadow-[0_6px_26px_rgba(215,38,56,0.45)] transition-all"
          >
            <span>Selected Work</span>
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1.5 transition-transform duration-200"
            />
          </Link>

          {/* Button 2: Get in Touch (Secondary Outline) */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-transparent hover:bg-black/5 text-[#111111] border-2 border-[#111111] hover:border-[#D72638] hover:text-[#D72638] px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl transition-all"
          >
            <span>Get in Touch</span>
          </Link>

          {/* Social Links: GitHub & LinkedIn */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 sm:p-3.5 rounded-xl border-2 border-[#111111]/30 hover:border-[#D72638] text-[#111111] hover:text-[#D72638] transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 sm:p-3.5 rounded-xl border-2 border-[#111111]/30 hover:border-[#D72638] text-[#111111] hover:text-[#D72638] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator: Integrated into single layout flow, zero layout jump */}
        {isHomeEntrance && (
          <motion.div
            variants={heroItemVariants}
            custom={prefersReducedMotion}
            className="pt-6 sm:pt-8 flex justify-center"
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
                animate={prefersReducedMotion ? {} : { y: [0, 5, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ChevronDown size={18} className="text-[#D72638]" />
              </motion.div>
            </button>
          </motion.div>
        )}
      </motion.main>
    </div>
  );
};

export default CinematicLanding;
