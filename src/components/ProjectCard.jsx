import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, GitBranch, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({ project, index }) => {
  const prefersReducedMotion = useReducedMotion();
  const hasLive = project.liveUrl && project.liveUrl !== "#";
  const hasGithub = project.githubUrl && project.githubUrl !== "#";

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        prefersReducedMotion ? {} : { y: -4, transition: { duration: 0.2 } }
      }
      className="group relative bg-zinc-900/60 rounded-2xl overflow-hidden border border-white/[0.08] hover:border-amber-400/35 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 flex flex-col justify-between h-full"
    >
      <div>
        {/* Thumbnail / Image Area */}
        <div className="aspect-[16/10] overflow-hidden bg-zinc-950 relative">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
              width={project.imgWidth}
              height={project.imgHeight}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-500 font-mono text-xs">
              Preview image coming soon
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7 space-y-3">
          <h3 className="text-xl font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
            {project.title}
          </h3>

          <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>
      </div>

      <div className="space-y-4 px-6 sm:px-7 pb-6 pt-2">
        {/* Tech Stack Tags with readable contrast */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-mono rounded-md bg-zinc-800 text-zinc-200 border border-white/[0.08]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons: Live, GitHub, Case Study */}
        <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-white/[0.06]">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white transition-colors"
            aria-label={`Read ${project.title} case study`}
          >
            <span>Case Study</span>
            <ArrowUpRight size={13} />
          </Link>

          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 text-zinc-950 hover:bg-amber-300 transition-colors"
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink size={13} />
              <span>Live Demo</span>
            </a>
          )}

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors"
              aria-label={`View ${project.title} source code`}
            >
              <GitBranch size={13} />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
