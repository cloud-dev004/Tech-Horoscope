import { GraduationCap, Award, Code2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { education, certifications, achievements } from "../data/profile";

const EducationCerts = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-label="Education & Certifications"
      className="relative w-full py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-3"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-100">
            Education &amp; Certifications
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            Academic qualifications, verified cloud certifications, and technical problem solving.
          </p>
        </motion.div>

        {/* Two-column layout: Education on Left, Certifications & Achievements on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Education Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-zinc-200 flex items-center gap-2 mb-4">
              <GraduationCap size={20} className="text-amber-400" />
              <span>Education</span>
            </h3>

            <div className="space-y-4">
              {education.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : { y: -2, transition: { duration: 0.2 } }
                  }
                  className="p-5 rounded-2xl bg-zinc-900/60 border border-white/[0.08] hover:border-amber-400/35 transition-all duration-300 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 text-xs font-mono rounded bg-zinc-800 text-amber-400 border border-white/[0.06]">
                      {item.period}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {item.grade}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-zinc-100">
                    {item.degree}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    {item.institution}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications & Achievements Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-zinc-200 flex items-center gap-2 mb-4">
              <Award size={20} className="text-amber-400" />
              <span>Certifications &amp; Achievements</span>
            </h3>

            <div className="space-y-4">
              {/* Certifications */}
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : { y: -2, transition: { duration: 0.2 } }
                  }
                  className="p-5 rounded-2xl bg-zinc-900/60 border border-white/[0.08] hover:border-amber-400/35 transition-all duration-300 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 text-xs font-mono rounded bg-zinc-800 text-amber-400 border border-white/[0.06]">
                      {cert.year}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {cert.issuer}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-zinc-100">
                    {cert.title}
                  </h4>
                </motion.div>
              ))}

              {/* Achievements: LeetCode */}
              {achievements.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{
                    duration: 0.45,
                    delay: (certifications.length + idx) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : { y: -2, transition: { duration: 0.2 } }
                  }
                >
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-5 rounded-2xl bg-zinc-900/60 border border-white/[0.08] hover:border-amber-400/35 transition-all duration-300 space-y-2 group"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 text-xs font-mono rounded bg-zinc-800 text-amber-400 border border-white/[0.06]">
                        {item.highlight}
                      </span>
                      <div className="flex items-center gap-1 text-xs font-mono text-zinc-400 group-hover:text-amber-400 transition-colors">
                        <Code2 size={14} />
                        <span>View Profile &rarr;</span>
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationCerts;
