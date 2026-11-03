import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { projects as allProjects } from "../data/projects";

const categories = ["All", "Full-stack", "Cloud", "Frontend"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = allProjects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-4 max-w-3xl"
      >
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100">
          Projects
        </h1>

        <p className="text-zinc-400 text-base leading-relaxed">
          Full-stack web applications and cloud projects built with React,
          Node.js, Express, Flask, and AWS.
        </p>

        {/* Filter Chips */}
        <div
          className="flex flex-wrap gap-2.5 pt-4"
          role="tablist"
          aria-label="Filter projects"
        >
          {categories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <motion.button
                key={category}
                onClick={() => setActiveFilter(category)}
                whileHover={prefersReducedMotion ? {} : { scale: 1.04 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.96 }}
                role="tab"
                aria-selected={isActive}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                  isActive
                    ? "bg-amber-400 text-zinc-950 font-semibold shadow-sm"
                    : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-white/[0.08] hover:border-amber-400/25"
                }`}
              >
                {category}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Projects Grid with AnimatePresence */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="col-span-full py-16 text-center text-zinc-400 font-mono text-sm">
            No projects found in this category.
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Projects;
