import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import "./ProjectShowcase.css";
import { projects as PROJECTS } from "../../data/projects";

const featuredProjects = PROJECTS.filter((p) => !p.isMoreProject);
const moreProjects = PROJECTS.filter((p) => p.isMoreProject);

const ProjectShowcase = () => {
  const [modalProject, setModalProject] = useState(null);

  const openModal = useCallback((project) => setModalProject(project), []);
  const closeModal = useCallback(() => setModalProject(null), []);

  return (
    <>
      <section
        id="projects"
        className="ps-section py-16 sm:py-24 border-t border-white/[0.06]"
        style={{ minHeight: "auto" }}
        aria-label="Selected engineering projects"
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="w-full flex flex-col items-center text-center gap-3 mb-12 sm:mb-16 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-100">
              Featured Projects
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Full-stack applications built with MERN, Flask, and AWS.
            </p>
          </div>

          {/* Featured Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenModal={openModal}
              />
            ))}
          </div>

          {/* More Projects */}
          {moreProjects.length > 0 && (
            <div className="mt-16">
              <h3 className="text-xl font-semibold text-zinc-300 mb-6">
                More Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {moreProjects.map((project) => (
                  <div
                    key={project.id}
                    className="p-5 rounded-xl bg-zinc-900/40 border border-white/[0.06] hover:border-amber-400/25 transition-all duration-200 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="text-base font-semibold text-zinc-100 truncate">
                          {project.title}
                        </h4>
                        <p className="text-sm text-zinc-400 mt-1 leading-relaxed line-clamp-2">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="ps-card__tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2 flex-wrap pt-1">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="ps-card__btn ps-card__btn--ghost"
                      >
                        Case Study
                      </Link>
                      {project.liveUrl && project.liveUrl !== "#" && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ps-card__btn ps-card__btn--primary"
                        >
                          Live
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ps-card__btn ps-card__btn--ghost"
                        >
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Case Study Modal */}
      {modalProject && (
        <ProjectModal project={modalProject} onClose={closeModal} />
      )}
    </>
  );
};

export default ProjectShowcase;
