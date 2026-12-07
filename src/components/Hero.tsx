"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Code2,
  Cpu,
  Download,
  Terminal,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [interestIndex, setInterestIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % SITE_CONFIG.animatedInterests.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const currentInterest = SITE_CONFIG.animatedInterests[interestIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pt-24"
    >
      {/* Ambient subtle glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/6 h-80 w-80 rounded-full bg-blue-600/12 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>B.Tech CSE (AI &amp; ML) Graduate · Open to Entry-Level &amp; Intern Roles</span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">{SITE_CONFIG.name}</span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-base font-semibold text-[var(--text-secondary)] sm:text-lg"
          >
            {SITE_CONFIG.headline}
          </motion.p>

          {/* Animated Interests */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)]"
          >
            <span>Focused on</span>
            <div className="relative inline-flex h-8 min-w-[260px] items-center overflow-hidden rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 font-mono text-xs font-semibold text-violet-300 [data-theme='light']_&:text-violet-700 sm:text-sm">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentInterest}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="truncate"
                >
                  {currentInterest}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)]"
          >
            {SITE_CONFIG.heroIntro}
          </motion.p>

          {/* Primary Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.resumePath}
              download="Pavan_Sai_Polaboina_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)]"
            >
              <Download className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Secondary Social Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-7 flex items-center gap-4"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Connect
            </span>
            <span className="h-px w-6 bg-[var(--border-subtle)]" aria-hidden="true" />
            <a
              href={SITE_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-blue-400" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Developer Workspace Visual */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="glass-card relative rounded-2xl p-5 sm:p-6">
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <Terminal className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                <span>pavan.profile.ts</span>
              </div>
            </div>

            {/* Structured Code Preview */}
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-[var(--text-secondary)]">
              <code>
                <span className="text-violet-400">const</span>{" "}
                <span className="text-blue-400">graduate</span> = {"{\n"}
                {"  "}name:{" "}
                <span className="text-emerald-400">&quot;Pavan Sai Polaboina&quot;</span>,{"\n"}
                {"  "}degree:{" "}
                <span className="text-emerald-400">&quot;B.Tech CSE (AI &amp; ML)&quot;</span>,{"\n"}
                {"  "}focus: [
                <span className="text-amber-300 [data-theme='light']_&:text-amber-700">&quot;Full-Stack&quot;</span>,{" "}
                <span className="text-amber-300 [data-theme='light']_&:text-amber-700">&quot;Data Analytics&quot;</span>,{" "}
                <span className="text-amber-300 [data-theme='light']_&:text-amber-700">&quot;AI/ML&quot;</span>],{"\n"}
                {"  "}coreStack: [
                <span className="text-emerald-400">&quot;Python&quot;</span>,{" "}
                <span className="text-emerald-400">&quot;SQL&quot;</span>,{" "}
                <span className="text-emerald-400">&quot;JS/React&quot;</span>,{" "}
                <span className="text-emerald-400">&quot;Excel&quot;</span>],{"\n"}
                {"  "}internships: <span className="text-blue-400">3</span>,{"\n"}
                {"  "}projectsBuilt: <span className="text-blue-400">5</span>{"\n"}
                {"};"}
              </code>
            </pre>

            {/* Domain Pillars */}
            <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-[var(--border-subtle)] pt-4">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3 text-center">
                <Code2 className="mx-auto h-4 w-4 text-blue-400" aria-hidden="true" />
                <p className="mt-1.5 text-[11px] font-semibold text-[var(--text-primary)]">
                  Full-Stack
                </p>
                <p className="text-[10px] text-[var(--text-muted)]">Web &amp; APIs</p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3 text-center">
                <BarChart3 className="mx-auto h-4 w-4 text-violet-400" aria-hidden="true" />
                <p className="mt-1.5 text-[11px] font-semibold text-[var(--text-primary)]">
                  Analytics
                </p>
                <p className="text-[10px] text-[var(--text-muted)]">SQL &amp; Excel</p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3 text-center">
                <Cpu className="mx-auto h-4 w-4 text-cyan-400" aria-hidden="true" />
                <p className="mt-1.5 text-[11px] font-semibold text-[var(--text-primary)]">
                  AI &amp; ML
                </p>
                <p className="text-[10px] text-[var(--text-muted)]">Python &amp; NLP</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
