import { Award, Building2, Calendar, GraduationCap, MapPin } from "lucide-react";
import { ABOUT_CARDS, SITE_CONFIG } from "@/data/portfolio";
import { MotionReveal, SectionHeading } from "./MotionReveal";

const ICON_MAP: Record<string, typeof GraduationCap> = {
  Degree: GraduationCap,
  College: Building2,
  Graduation: Calendar,
  CGPA: Award,
  Location: MapPin,
};

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building Practical Software & Turning Data into Clear Insights"
          subtitle="Combining computer science fundamentals with hands-on exposure across web development, relational databases, Excel KPI reporting, and machine learning."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative */}
          <MotionReveal className="lg:col-span-6">
            <div className="glass-card h-full rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {SITE_CONFIG.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  With strong analytical thinking, active listening, and clear written and verbal
                  communication, I am eager to collaborate with engineering, data analytics, and
                  technology consulting teams to deliver reliable solutions.
                </p>
              </div>
            </div>
          </MotionReveal>

          {/* Structured Info Cards */}
          <MotionReveal delay={0.08} className="lg:col-span-6">
            <div className="grid gap-3.5 sm:grid-cols-2">
              {ABOUT_CARDS.map((card, index) => {
                const Icon = ICON_MAP[card.label] ?? GraduationCap;
                const isWide = index === 0;
                return (
                  <div
                    key={card.label}
                    className={`glass-card surface-hover rounded-2xl p-5 ${
                      isWide ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-blue-500/15 text-violet-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          {card.label}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                          {card.value}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
