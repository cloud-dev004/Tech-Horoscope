import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, GitBranch, CheckCircle2 } from "lucide-react";
import { projectMap, projects } from "../data/projects";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projectMap[slug] || projects[0];

  const hasLive = project.liveUrl && project.liveUrl !== "#";
  const hasGithub = project.githubUrl && project.githubUrl !== "#";

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-mono text-zinc-400 hover:text-amber-400 transition-colors mb-8 group"
      >
        <ArrowLeft
          size={16}
          className="transition-transform group-hover:-translate-x-1"
        />
        <span>Back to all projects</span>
      </Link>

      {/* Hero Image */}
      {project.image ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full aspect-[21/9] md:aspect-[24/9] rounded-2xl overflow-hidden mb-12 bg-zinc-900 border border-zinc-800/80 shadow-2xl"
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </motion.div>
      ) : null}

      {/* Header Info */}
      <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-12 pb-12 border-b border-zinc-800/80">
        <div className="md:col-span-2 space-y-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-amber-400">
            {project.category}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-heading tracking-tight text-zinc-100"
          >
            {project.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-zinc-400 leading-relaxed"
          >
            {project.description}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-5 bg-zinc-900/60 backdrop-blur-sm p-6 rounded-xl border border-zinc-800/80 h-fit"
        >
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1">
              My Role
            </h4>
            <p className="font-medium text-sm text-zinc-200">{project.role}</p>
          </div>
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1">
              Year
            </h4>
            <p className="font-mono text-sm text-zinc-300">{project.year}</p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold rounded-lg text-xs md:text-sm transition-colors shadow-sm"
              >
                <ExternalLink size={14} />
                <span>Live Demo</span>
              </a>
            )}
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs md:text-sm transition-colors font-medium border border-zinc-700"
              >
                <GitBranch size={14} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Case Study Sections: Problem, Solution, Key Features, Outcome, Tech Stack */}
      <div className="space-y-12">
        {/* Problem */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Problem
          </div>
          <h2 className="text-2xl font-bold font-heading text-zinc-100">
            The Problem
          </h2>
          <p className="text-zinc-400 leading-relaxed text-base md:text-lg">
            {project.challenge}
          </p>
        </motion.section>

        {/* Implemented Solution */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Solution
          </div>
          <h2 className="text-2xl font-bold font-heading text-zinc-100">
            Implemented Solution
          </h2>
          <p className="text-zinc-400 leading-relaxed text-base md:text-lg">
            {project.solution}
          </p>
        </motion.section>

        {/* Key Features */}
        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400">
              Features
            </div>
            <h2 className="text-2xl font-bold font-heading text-zinc-100">
              Key Features
            </h2>
            <ul className="space-y-2.5 list-none pl-0">
              {project.keyFeatures.map((feature, fIdx) => (
                <li
                  key={fIdx}
                  className="flex items-start gap-3 text-base text-zinc-300 leading-relaxed"
                >
                  <CheckCircle2
                    size={18}
                    className="text-amber-400 shrink-0 mt-1"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        )}

        {/* Outcome */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Outcome
          </div>
          <h2 className="text-2xl font-bold font-heading text-zinc-100">
            Project Outcome
          </h2>
          <p className="text-zinc-400 leading-relaxed text-base md:text-lg">
            {project.outcome}
          </p>
        </motion.section>

        {/* Technology Stack */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4 pt-8 border-t border-zinc-800/80"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Tech Stack
          </div>
          <h2 className="text-2xl font-bold font-heading text-zinc-100">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default ProjectDetail;
