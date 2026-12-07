import { Briefcase, Calendar, CheckCircle2, Clock } from "lucide-react";
import { INTERNSHIPS } from "@/data/portfolio";
import { MotionReveal, SectionHeading } from "./MotionReveal";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Internship Experience"
          title="Applied Learning Through Industry-Aligned Internships"
          subtitle="Hands-on virtual internships in Artificial Intelligence, Machine Learning, NLP, and Cybersecurity."
        />

        <div className="relative space-y-6 before:absolute before:left-4 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-blue-500/40 before:to-transparent md:before:left-6">
          {INTERNSHIPS.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.06}>
              <article className="relative pl-12 md:pl-16">
                {/* Timeline Dot */}
                <div
                  aria-hidden="true"
                  className="absolute left-1.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-violet-400 bg-[var(--bg-primary)] md:left-3.5"
                >
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                </div>

                <div className="glass-card surface-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-400 [data-theme='light']_&:text-violet-700">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.organization}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                        {item.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 font-medium">
                        <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 font-medium">
                        <Clock className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                        {item.duration}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
