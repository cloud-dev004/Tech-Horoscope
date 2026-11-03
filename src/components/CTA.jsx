import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import ResumeButton from "./ResumeButton";
import { personalInfo } from "../data/profile";

const CTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative w-full py-20 sm:py-28 border-t border-[#111111]/10 overflow-hidden flex items-center justify-center"
    >
      {/* Subtle ambient red glow behind CTA */}
      <div
        className="absolute w-[500px] h-[300px] rounded-full opacity-[0.12] blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, #D72638 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        ref={ref}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center space-y-6"
      >
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100 max-w-2xl leading-[1.1]">
          Interested in working{" "}
          <span className="text-amber-400">together?</span>
        </h2>

        <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          I am actively looking for full-time Full Stack Developer roles in
          India (hybrid/on-site) and remote. Feel free to reach out directly or
          check out my resume.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <motion.div
            whileHover={prefersReducedMotion ? {} : { scale: 1.03, y: -2 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
          >
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 px-7 py-3.5 rounded-xl font-semibold transition-colors text-sm shadow-sm"
            >
              <span>Get in Touch</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1.5 transition-transform duration-200"
              />
            </Link>
          </motion.div>

          <ResumeButton label="Download Resume" />

          <motion.a
            href={`mailto:${personalInfo.email}`}
            whileHover={prefersReducedMotion ? {} : { scale: 1.03, y: -2 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 border-2 border-zinc-700 hover:border-amber-400 text-zinc-300 hover:text-amber-400 px-6 py-3.5 rounded-xl font-semibold transition-colors text-sm"
            aria-label="Send direct email"
          >
            <Mail size={16} />
            <span>Email Me</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
