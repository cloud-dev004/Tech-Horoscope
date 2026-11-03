import { memo } from "react";
import { ExternalLink, GitBranch, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = memo(({ project, onOpenModal }) => {
  const hasLive = project.liveUrl && project.liveUrl !== "#";
  const hasGithub = project.githubUrl && project.githubUrl !== "#";

  return (
    <div
      className="p-6 sm:p-7 rounded-2xl bg-zinc-900/60 border border-white/[0.08] hover:border-amber-400/35 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 flex flex-col justify-between h-full group"
      aria-label={`${project.title} - project card`}
    >
      <div className="space-y-4">
        {/* Image Area */}
        <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden bg-zinc-950 relative border border-white/[0.06]">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              decoding="async"
              width={project.imgWidth}
              height={project.imgHeight}
            />
          ) : (
            <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
              <span className="text-zinc-500 text-xs font-mono">
                No preview image
              </span>
            </div>
          )}

          {/* Quick Details Trigger */}
          {onOpenModal && (
            <button
              onClick={() => onOpenModal(project)}
              className="absolute top-3 right-3 p-2 rounded-lg bg-zinc-900/90 text-zinc-300 hover:text-amber-400 hover:bg-zinc-800 transition-colors backdrop-blur-sm cursor-pointer"
              aria-label={`Open details modal for ${project.title}`}
            >
              <ArrowUpRight size={16} />
            </button>
          )}
        </div>

        {/* Info Area */}
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>
      </div>

      <div className="space-y-4 pt-4 mt-2">
        {/* Technology Badges with good contrast */}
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

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-white/[0.06]">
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
    </div>
  );
});

ProjectCard.displayName = "ProjectCard";
export default ProjectCard;
