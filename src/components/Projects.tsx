"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types/project";
import { ProjectModal } from "./ProjectModal";
import { AnimateOnScroll } from "./AnimateOnScroll";
import { SectionHeading } from "./SectionHeading";

function ExternalLinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function isClickable(project: Project) {
  return (
    project.type === "physical" ||
    (project.images?.length ?? 0) > 0 ||
    (project.videos?.length ?? 0) > 0
  );
}

function getMediaBadge(project: Project) {
  const hasVideos = (project.videos?.length ?? 0) > 0;
  const hasImages = (project.images?.length ?? 0) > 0;

  if (hasVideos && hasImages) return "View gallery";
  if (hasVideos) return "View videos";
  if (hasImages) return "View photos";
  if (project.type === "physical") return "View photos";
  return null;
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="border-t border-border/60 px-6 py-20 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="Projects"
            title="Competitions, builds, and engineering work."
            subtitle="Click a project to view more details."
          />
        </AnimateOnScroll>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const clickable = isClickable(project);
            const coverImage = project.images?.[0];
            const mediaBadge = getMediaBadge(project);

            return (
              <AnimateOnScroll key={project.title} delay={index * 100}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-accent/40 hover:shadow-[0_20px_40px_-24px_rgba(59,130,246,0.45)] ${
                  clickable
                    ? "cursor-pointer hover:-translate-y-1"
                    : ""
                }`}
                onClick={() => clickable && setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (clickable && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                role={clickable ? "button" : undefined}
                tabIndex={clickable ? 0 : undefined}
              >
                <div
                  className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
                >
                  {coverImage ? (
                    <Image
                      src={coverImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-white/20 transition-transform duration-300 group-hover:scale-110">
                      {project.title.charAt(0)}
                    </span>
                  )}

                  {mediaBadge && (
                    <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {mediaBadge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-text transition-colors group-hover:text-accent">
                      {project.title}
                    </h3>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-text-muted transition-colors hover:text-accent"
                        aria-label={`${project.title} live link`}
                        onClick={(event) => event.stopPropagation()}
                      >
                        <ExternalLinkIcon />
                      </a>
                    )}
                  </div>

                  <p className="mb-5 flex-1 text-sm leading-relaxed text-text-muted">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-surface-elevated px-3 py-1 text-xs font-medium text-text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
