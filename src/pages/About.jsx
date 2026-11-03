import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { personalInfo, experience, education } from "../data/profile";

const commitments = [
  "Writing clean, readable, and maintainable code with clear naming and structure",
  "Building robust REST APIs with JWT authentication, consistent error shapes, and input validation",
  "Developing responsive, accessible user interfaces using semantic HTML and Tailwind CSS",
  "Designing normalized relational and document schemas for MySQL and MongoDB",
  "Deploying and managing cloud infrastructure on AWS using EC2, S3, and RDS",
];

const About = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Back Link */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-mono text-zinc-400 hover:text-white transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded p-1"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1.5 transition-transform duration-200"
          />
          <span>Return to Home</span>
        </Link>
      </motion.div>

      {/* Header Bio */}
      <motion.section
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-amber-400">
          About Me
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100 leading-tight">
          {personalInfo.name}
        </h1>

        <p className="text-lg text-zinc-300 leading-relaxed font-medium">
          {personalInfo.headline}
        </p>

        <div className="space-y-4 text-zinc-400 leading-relaxed text-base">
          <p>{personalInfo.summary}</p>
          <p>
            Currently pursuing a Master of Computer Applications (MCA) at
            Francis Xavier Engineering College, Tirunelveli (2025 – 2027), while
            actively building full-stack personal projects and expanding
            practical AWS cloud deployment skills.
          </p>
        </div>
      </motion.section>

      {/* Engineering Commitments */}
      <motion.section
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="p-8 rounded-2xl bg-zinc-900/60 border border-white/[0.08] space-y-6"
      >
        <h2 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span>Development Approach</span>
        </h2>
        <ul className="space-y-3" role="list">
          {commitments.map((p) => (
            <li
              key={p}
              className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
            >
              <CheckCircle2
                size={18}
                className="text-amber-400 shrink-0 mt-0.5"
              />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </motion.section>

      {/* Experience & Education */}
      <section className="space-y-8">
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold tracking-tight text-zinc-100"
        >
          Experience &amp; Education
        </motion.h2>

        <div className="space-y-6">
          {/* Work Experience */}
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? {}
                  : { y: -3, transition: { duration: 0.2 } }
              }
              className="p-6 rounded-2xl bg-zinc-900/60 border border-white/[0.08] hover:border-amber-400/35 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Briefcase size={18} className="text-amber-400 shrink-0" />
                  <h3 className="font-bold text-lg text-zinc-100">
                    {exp.title}
                  </h3>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-zinc-800 text-amber-400 border border-white/[0.06]">
                  {exp.period}
                </span>
              </div>
              <div className="text-sm font-medium text-zinc-400">
                {exp.organization}
              </div>
              <ul className="space-y-2 list-none pl-0 pt-1">
                {exp.bullets.map((b, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2 text-sm text-zinc-400 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Education */}
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.55,
                delay: (experience.length + idx) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? {}
                  : { y: -3, transition: { duration: 0.2 } }
              }
              className="p-6 rounded-2xl bg-zinc-900/60 border border-white/[0.08] hover:border-amber-400/35 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GraduationCap
                    size={18}
                    className="text-amber-400 shrink-0"
                  />
                  <h3 className="font-bold text-lg text-zinc-100">
                    {edu.degree}
                  </h3>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-zinc-800 text-amber-400 border border-white/[0.06]">
                  {edu.period}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between text-sm text-zinc-400">
                <span>{edu.institution}</span>
                <span className="font-mono text-xs text-amber-400/90">
                  {edu.grade}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.5 }}
          className="flex justify-center pt-8"
        >
          <motion.div
            whileHover={prefersReducedMotion ? {} : { scale: 1.03, y: -2 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold px-6 py-3 rounded-xl transition-colors text-sm shadow-sm"
            >
              <span>Explore Projects</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1.5 transition-transform duration-200"
              />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
