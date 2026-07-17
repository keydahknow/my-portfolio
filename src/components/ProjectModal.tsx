"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { Project } from "@/types/project";
import { getYouTubeEmbedUrl } from "@/types/project";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const images = project.images ?? [];
  const videos = project.videos ?? [];
  const hasMedia = images.length > 0 || videos.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border p-6">
          <div>
            <p className="mb-1 text-xs font-medium tracking-wide text-accent uppercase">
              {project.type === "physical" ? "Physical Project" : "Digital Project"}
            </p>
            <h3 id="project-modal-title" className="text-2xl font-bold text-text">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border p-2 text-text-muted transition-colors hover:border-text-muted hover:text-text"
            aria-label="Close project gallery"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="space-y-6 p-6">
          <p className="leading-relaxed text-text-muted">{project.description}</p>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Play / View Live
            </a>
          )}

          {videos.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold tracking-wide text-text uppercase">
                Videos
              </h4>
              <div className="grid gap-4">
                {videos.map((video, index) => {
                  const embedUrl = getYouTubeEmbedUrl(video.src);

                  return (
                    <div
                      key={`${video.src}-${index}`}
                      className="overflow-hidden rounded-xl border border-border bg-surface-elevated"
                    >
                      {embedUrl ? (
                        <iframe
                          src={embedUrl}
                          title={video.title ?? `${project.title} video ${index + 1}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="aspect-video w-full bg-black"
                        />
                      ) : (
                        <video
                          src={video.src}
                          controls
                          playsInline
                          preload="metadata"
                          className="aspect-video w-full bg-black"
                        >
                          Your browser does not support video playback.
                        </video>
                      )}
                      <p className="px-4 py-2 text-xs text-text-muted">
                        {video.title ?? `Video ${index + 1}`}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {images.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold tracking-wide text-text uppercase">
                Photos
              </h4>
              <div className="grid gap-4 sm:grid-cols-2">
                {images.map((image, index) => (
                  <div
                    key={image}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface-elevated"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} photo ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {!hasMedia && (
            <div className="rounded-xl border border-dashed border-border bg-surface-elevated p-8 text-center text-sm text-text-muted">
              Photos and videos coming soon.
            </div>
          )}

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
      </div>
    </div>
  );
}
