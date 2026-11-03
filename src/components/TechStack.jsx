import { motion, useReducedMotion } from "framer-motion";
import { skills } from "../data/profile";

const DOMAIN_GROUPS = [
  {
    category: "Languages",
    description:
      "Core programming languages for application and systems logic.",
    items: skills.languages,
  },
  {
    category: "Frontend Development",
    description: "Responsive user interfaces, component state, and styling.",
    items: skills.frontend,
  },
  {
    category: "Backend & APIs",
    description:
      "RESTful API development, server middleware, and authentication.",
    items: skills.backend,
  },
  {
    category: "Databases",
    description:
      "Relational and document databases, data modeling, and queries.",
    items: skills.databases,
  },
  {
    category: "Cloud (AWS)",
    description:
      "Deploying and managing web applications and databases on AWS.",
    items: skills.cloud,
  },
  {
    category: "Tools & Core Concepts",
    description: "Version control, API testing tools, and data structures.",
    items: [...skills.tools, ...skills.core],
  },
];

const TechStack = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-label="Skills & Technologies"
      className="relative w-full py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-12 space-y-3"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-100">
            Skills &amp; Technologies
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            Languages, libraries, databases, and cloud services I use to build
            full-stack web applications.
          </p>
        </motion.div>

        {/* 6-Category Grid (3 cols on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOMAIN_GROUPS.map((domain, colIdx) => (
            <motion.div
              key={domain.category}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: colIdx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? {}
                  : { y: -3, transition: { duration: 0.2 } }
              }
              className="p-6 rounded-2xl bg-zinc-900/60 border border-white/[0.08] flex flex-col hover:border-amber-400/35 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 h-full"
            >
              <div className="mb-5 sm:min-h-[58px]">
                <h3 className="text-lg font-semibold text-zinc-100 mb-1.5">
                  {domain.category}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {domain.description}
                </p>
              </div>

              <div className="space-y-2.5 flex-1">
                {domain.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="p-3 rounded-xl bg-zinc-950/70 border border-white/[0.05] flex items-center gap-3.5 group hover:border-amber-500/30 transition-all duration-200 cursor-default"
                  >
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center shrink-0 p-1.5 border border-white/[0.06] group-hover:border-amber-400/20 transition-colors">
                      <img
                        src={tech.icon}
                        alt={tech.name}
                        className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                        loading="lazy"
                        decoding="async"
                        width={24}
                        height={24}
                        onError={(e) => {
                          e.currentTarget.style.visibility = "hidden";
                        }}
                      />
                    </div>
                    <div className="min-w-0 flex-grow">
                      <div className="text-sm font-medium text-zinc-200 group-hover:text-amber-400 transition-colors truncate">
                        {tech.name}
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        {tech.focus}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
