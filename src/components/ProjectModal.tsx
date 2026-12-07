"use client";

import { useEffect } from "react";
import Image from "next/image";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[var(--bg-surface-solid)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#090d1a]">
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            width={800}
            height={450}
            unoptimized
            className="h-52 w-full object-cover sm:h-64"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-300 [data-theme='light']_&:text-violet-700">
            {project.subtitle}
          </span>
          {project.highlight ? (
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 [data-theme='light']_&:text-emerald-700">
              {project.highlight}
            </span>
          ) : null}
        </div>

        <h3
          id="project-modal-title"
          className="mt-3 text-2xl font-bold text-[var(--text-primary)]"
        >
          {project.title}
        </h3>

        {project.contribution ? (
          <p className="mt-1.5 text-sm font-medium text-blue-400 [data-theme='light']_&:text-blue-700">
            My Contribution: {project.contribution}
          </p>
        ) : null}

        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {project.fullDescription}
        </p>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Key Features &amp; Outcomes
          </h4>
          <ul className="mt-3 space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Technologies Used
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {project.githubUrl || project.liveUrl ? (
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] sm:text-sm"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
