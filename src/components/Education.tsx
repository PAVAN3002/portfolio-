import { Award, BadgeCheck, GraduationCap, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { MotionReveal, SectionHeading } from "./MotionReveal";

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Credentials"
          title="Academic Background & Course Completions"
          subtitle="Formal engineering education paired with verified coursework and internship credentials."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-4 lg:col-span-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <GraduationCap className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>Academic Qualifications</span>
            </h3>

            {EDUCATION.map((edu, idx) => (
              <MotionReveal key={edu.id} delay={idx * 0.05}>
                <article className="glass-card surface-hover rounded-2xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      {edu.degree}
                    </h4>
                    <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 text-xs font-semibold text-violet-400 [data-theme='light']_&:text-violet-700">
                      {edu.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>

                  {edu.grade ? (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-400 [data-theme='light']_&:text-emerald-700">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{edu.grade}</span>
                    </div>
                  ) : null}

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {edu.details}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="space-y-4 lg:col-span-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <BadgeCheck className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Certifications &amp; Course Completion</span>
            </h3>

            {CERTIFICATIONS.map((cert, idx) => (
              <MotionReveal key={cert.id} delay={idx * 0.05}>
                <article className="glass-card surface-hover rounded-2xl p-5 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-400">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base font-bold text-[var(--text-primary)]">
                          {cert.title}
                        </h4>
                        <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300 [data-theme='light']_&:text-blue-700">
                          {cert.credentialType}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-[var(--text-secondary)]">
                        {cert.issuer}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                        {cert.note}
                      </p>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
