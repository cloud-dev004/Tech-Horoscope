import { Briefcase } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { experience } from "../data/profile";

const ExperienceTimeline = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-label="Work Experience"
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
            Work Experience
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            Professional developer internship experience building full-stack
            applications and deploying to AWS.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-white/10 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-10 sm:space-y-12">
          {experience.map((m, idx) => (
            <motion.div
              key={m.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative group"
            >
              {/* Node on vertical rail */}
              <div
                className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-zinc-950 border-2 transition-colors flex items-center justify-center ${
                  m.isCurrent
                    ? "border-amber-400 shadow-[0_0_12px_rgba(222,155,82,0.4)]"
                    : "border-zinc-700 group-hover:border-amber-400"
                }`}
              >
                {m.isCurrent ? (
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
                  </span>
                ) : (
                  <span className="w-2 h-2 rounded-full bg-zinc-500 group-hover:bg-amber-400 transition-colors" />
                )}
              </div>

              <motion.div
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : { y: -3, transition: { duration: 0.2 } }
                }
                className="p-6 sm:p-7 rounded-2xl bg-zinc-900/60 border border-white/[0.08] hover:border-amber-400/35 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 text-xs font-mono rounded-md bg-zinc-800 text-amber-400 border border-white/[0.06]">
                    {m.period}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    {m.roleType}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Briefcase size={18} className="text-amber-400 shrink-0" />
                    <h3 className="text-lg sm:text-xl font-bold text-zinc-100 group-hover:text-amber-400/90 transition-colors">
                      {m.title}
                    </h3>
                  </div>
                  <div className="text-sm font-medium text-zinc-400">
                    {m.organization}
                  </div>
                </div>

                {/* Bullet points for experience */}
                <ul className="space-y-2.5 list-none pl-0">
                  {m.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-400 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
