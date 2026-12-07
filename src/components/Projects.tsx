"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Eye } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { MotionReveal, SectionHeading } from "./MotionReveal";
import { ProjectModal } from "./ProjectModal";
import { GitHubIcon } from "./SocialIcons";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected Work Across Web, Analytics & AI"
          subtitle="Academic and internship projects demonstrating full-stack development, interactive Excel KPI dashboards, NLP classification, and secure data handling."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <MotionReveal
              key={project.id}
              delay={idx * 0.05}
              className={idx === 0 ? "md:col-span-2 lg:col-span-2" : ""}
            >
              <article className="glass-card surface-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                {/* Thumbnail */}
                <div className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#090d1a]">
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    width={800}
                    height={450}
                    unoptimized
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                      idx === 0 ? "h-56 sm:h-64" : "h-48"
                    }`}
                  />
                  <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-md">
                      {project.subtitle}
                    </span>
                    {project.highlight ? (
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-950/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                        {project.highlight}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                      {project.title}
                    </h3>
                  </div>

                  {project.contribution ? (
                    <p className="mt-1 text-xs font-semibold text-violet-400 [data-theme='light']_&:text-violet-700">
                      Contribution: {project.contribution}
                    </p>
                  ) : null}

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.shortDescription}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-500/15 px-3.5 py-2 text-xs font-semibold text-violet-300 transition-colors hover:bg-violet-500/25 [data-theme='light']_&:text-violet-700"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : null}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
