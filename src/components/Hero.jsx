import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "./icons/SocialIcons";
import { personalInfo } from "../data/profile";
import profileScrolledImg from "../assets/profile7.webp";

const Hero = () => {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll Transforms
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);


  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative w-full min-h-[calc(100dvh-4rem)] flex items-center py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Subtle Cream & Red Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full opacity-[0.14]"
          style={{ background: "radial-gradient(circle, #D72638 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-[440px] h-[440px] rounded-full opacity-[0.08]"
          style={{ background: "radial-gradient(circle, #111111 0%, transparent 65%)" }}
        />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: ONLY Name & Roles + Action CTAs */}
          <motion.div
            className="space-y-6 sm:space-y-8 origin-left text-left"
            style={prefersReducedMotion ? {} : {
              scale: textScale,
              y: textY,
              opacity: textOpacity,
            }}
          >
            <div className="space-y-3 sm:space-y-4">
              {/* Role */}
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="text-[#D72638] font-bold text-sm sm:text-base lg:text-lg tracking-wide uppercase font-mono"
              >
                Full Stack Developer | MERN | AWS
              </motion.p>

              {/* Name as Hero Display */}
              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111111] leading-[1.06]"
              >
                Peratchi Manikandan
              </motion.h1>
            </div>

            {/* Action CTAs: Preserves Cinematic button + Work + Contact */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <motion.div
                whileHover={prefersReducedMotion ? {} : { scale: 1.03, y: -2 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
              >
                <Link
                  to="/projects"
                  className="group inline-flex items-center justify-center gap-2 bg-[#D72638] hover:bg-[#b81d2d] text-[#FFF3E0] font-bold px-7 py-3.5 rounded-xl transition-colors text-sm sm:text-base shadow-[0_4px_20px_rgba(215,38,56,0.25)]"
                >
                  <span>View Selected Work</span>
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1.5 transition-transform duration-200"
                  />
                </Link>
              </motion.div>

              <motion.div
                whileHover={prefersReducedMotion ? {} : { scale: 1.03, y: -2 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-black/5 text-[#111111] border-2 border-[#111111] hover:border-[#D72638] hover:text-[#D72638] px-7 py-3.5 rounded-xl font-bold transition-colors text-sm sm:text-base"
                >
                  <span>Get in Touch</span>
                </Link>
              </motion.div>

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


            </motion.div>
          </motion.div>

          {/* Right Column: Frameless Portrait (No box frame, no location tag, glowing background aura) */}
          <div className="flex justify-center lg:justify-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-full max-w-[320px] sm:max-w-[370px] flex items-center justify-center"
            >
              {/* Backlit Glowing Effect behind Portrait */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] rounded-full blur-3xl opacity-75 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(215, 38, 56, 0.5) 0%, rgba(215, 38, 56, 0.18) 50%, transparent 72%)",
                }}
                aria-hidden="true"
              />

              <motion.div
                style={prefersReducedMotion ? {} : { y: portraitY }}
                whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="relative z-10 w-full flex items-center justify-center"
              >
                <img
                  src={profileScrolledImg}
                  alt="Peratchi Manikandan, Full-Stack Developer"
                  width={945}
                  height={1260}
                  loading="eager"
                  className="relative z-10 w-full h-auto max-h-[480px] object-contain drop-shadow-[0_16px_36px_rgba(215,38,56,0.35)] drop-shadow-[0_4px_14px_rgba(17,17,17,0.25)] pointer-events-none"
                />
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
