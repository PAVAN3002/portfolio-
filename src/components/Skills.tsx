import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Network,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { MotionReveal, SectionHeading } from "./MotionReveal";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  analytics: BarChart3,
  aiml: BrainCircuit,
  tools: Wrench,
  networking: Network,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Languages & Core Capabilities"
          subtitle="Practical skills developed across academic coursework, full-stack projects, data analytics dashboards, and virtual internships."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <MotionReveal key={category.id} delay={idx * 0.04}>
                <article className="glass-card surface-hover flex h-full flex-col rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/18 to-blue-500/18 text-violet-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {category.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
