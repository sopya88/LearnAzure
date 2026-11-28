"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { videos, getVideoByCourse } from "@/lib/data";
import CourseProgressBar from "@/components/CourseProgressBar";

const cloudVideos  = getVideoByCourse("Azure Cloud");
const aiVideos     = getVideoByCourse("Azure AI");
const careerVideos = getVideoByCourse("Career Mentorship");
const archVideos   = getVideoByCourse("Software Architecture");

const COURSES = [
  {
    id: "Azure Cloud",
    title: "Azure Cloud Engineering",
    subtitle: "Infrastructure · DevOps · Security · Architecture",
    cert: "AZ-900 → AZ-104 → AZ-204",
    accent: "#3b82f6",
    light: "#93c5fd",
    episodes: cloudVideos,
    icon: "☁",
    emoji: "🔷",
    description:
      "Master Azure infrastructure from VMs, networking, and identity to AKS, DevOps pipelines, IaC with Bicep, and enterprise Landing Zones.",
    highlights: ["AZ-900", "AZ-104", "AZ-204", "DevOps", "Kubernetes", "Bicep IaC"],
  },
  {
    id: "Azure AI",
    title: "Azure AI Engineering",
    subtitle: "AI Foundry · OpenAI · ML · RAG · Copilot",
    cert: "AI-901 → AZ-204",
    accent: "#8b5cf6",
    light: "#c4b5fd",
    episodes: aiVideos,
    icon: "🤖",
    emoji: "🔮",
    description:
      "Build production AI applications with Azure AI Foundry, OpenAI, RAG, Copilot Studio, fine-tuning, and responsible AI — all on Azure.",
    highlights: ["AI-901", "Microsoft Foundry", "OpenAI", "RAG", "Copilot Studio", "Fine-tuning"],
  },
  {
    id: "Career Mentorship",
    title: "IT Career Mentorship",
    subtitle: "Programming · Web · Databases · AI · Interview · Freelancing",
    cert: "Fresher → Mid · PL-300 · AZ-900",
    accent: "#10b981",
    light: "#6ee7b7",
    episodes: careerVideos,
    icon: "🚀",
    emoji: "🌟",
    description:
      "Complete IT career guide — programming, web, cloud, AI tools, interview prep, resume, LinkedIn, and freelancing. From fresher to ₹20 LPA.",
    highlights: ["17 Modules", "Resume", "LinkedIn", "Interview", "Freelancing", "₹20 LPA"],
  },
  {
    id: "Software Architecture",
    title: "Software Architecture & Design",
    subtitle: "Clean Code · SOLID · Design Patterns · System Design",
    cert: "No cert required → FAANG interviews",
    accent: "#f59e0b",
    light: "#fcd34d",
    episodes: archVideos,
    icon: "🏗️",
    emoji: "⚙️",
    description:
      "Master software architecture from clean code and SOLID principles to all 23 GoF design patterns, UML diagrams, system design fundamentals, and scalable architectural styles.",
    highlights: ["Clean Code", "SOLID", "Design Patterns", "UML", "System Design", "Microservices"],
  },
];

export default function Home() {
  const totalSlides = videos.reduce((a, v) => a + v.slides.length, 0);
  const shouldReduce = useReducedMotion();

  return (
    <div className="flex-1 overflow-y-auto relative" style={{ background: "var(--canvas)" }}>

      {/* Scan line effect */}
      {!shouldReduce && <div className="scan-line" />}

      {/* ── Particle dot grid background ────────────────────── */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      {/* ── Cinematic glow orbs ─────────────────────────────── */}
      {!shouldReduce && (
        <>
          <div className="orb orb-azure" style={{ width: 600, height: 600, top: -200, left: -150 }} />
          <div className="orb orb-ai" style={{ width: 500, height: 500, top: 400, right: -100, animationDelay: "2s" }} />
          <div className="orb orb-career" style={{ width: 400, height: 400, bottom: 100, left: "30%", animationDelay: "4s" }} />
        </>
      )}

      <div className="relative z-10 px-4 md:px-10 py-10 md:py-16">

        {/* ── Hero ──────────────────────────────────────────── */}
        <motion.div
          className="mb-14 max-w-4xl"
          initial={shouldReduce ? false : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
            style={{ background: "#3b82f610", borderColor: "#3b82f625" }}
            initial={shouldReduce ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="w-2 h-2 rounded-full pulse-dot" style={{ background: "#93c5fd" }} />
            <span className="text-xs font-semibold tracking-[0.1em] uppercase" style={{ color: "#93c5fd" }}>
              Azure + AI + Career — 2026 Series
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-[1.05]"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.045em", color: "var(--ink)" }}
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Launch Your{" "}
            <span className="gradient-text-azure">IT Career</span>
            <br />
            <span style={{ color: "var(--ink-muted)" }}>with Confidence.</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl leading-relaxed max-w-2xl"
            style={{ color: "var(--ink-subtle)" }}
            initial={shouldReduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
          >
            Three complete courses — Azure Cloud, Azure AI, and IT Career Mentorship.
            Slide decks, speaker scripts, diagrams, demo steps, and YouTube assets for every episode across all four courses.
          </motion.p>
        </motion.div>

        {/* ── Stat tiles ──────────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-16 max-w-3xl"
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {[
            { value: "4",         label: "Courses",   accent: "#3b82f6", bg: "#3b82f6" },
            { value: `${videos.length}+`, label: "Episodes",  accent: "#8b5cf6", bg: "#8b5cf6" },
            { value: `${totalSlides}+`,   label: "Slides",    accent: "#10b981", bg: "#10b981" },
            { value: "2026",      label: "Updated",   accent: "#f59e0b", bg: "#f59e0b" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="rounded-2xl px-5 py-5 border relative overflow-hidden"
              style={{ background: "var(--surface-1)", borderColor: stat.bg + "25" }}
              initial={shouldReduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.35 + i * 0.07 }}
              whileHover={shouldReduce ? undefined : { borderColor: stat.bg + "55", scale: 1.03 }}
            >
              {/* Background glow */}
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 100%, ${stat.bg}, transparent 70%)` }} />
              <div className="text-3xl font-black mb-1" style={{ color: stat.accent, fontFamily: "var(--font-display)", letterSpacing: "-0.04em" }}>
                {stat.value}
              </div>
              <div className="text-xs font-medium uppercase tracking-[0.07em]" style={{ color: "var(--ink-tertiary)" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Course cards — cinematic ─────────────────────────── */}
        <div className="space-y-6 max-w-5xl mb-16">
          {COURSES.map((course, ci) => (
            <motion.div
              key={course.id}
              className="relative rounded-3xl border overflow-hidden"
              style={{ background: "var(--surface-1)", borderColor: course.accent + "20" }}
              initial={shouldReduce ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + ci * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={shouldReduce ? undefined : { borderColor: course.accent + "55", y: -2 }}
            >
              {/* Full-width gradient header with dot grid */}
              <div className="relative overflow-hidden px-6 md:px-10 pt-8 pb-6"
                style={{ background: `linear-gradient(135deg, ${course.accent}12, ${course.accent}06, transparent)` }}>
                <div className="absolute inset-0 dot-grid opacity-30" />
                <div className="absolute inset-x-0 bottom-0 h-px" style={{
                  background: `linear-gradient(90deg, transparent, ${course.accent}60, transparent)`,
                }} />

                <div className="relative z-10 flex items-start justify-between gap-6 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-4 mb-3">
                      {/* Icon badge */}
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border flex-shrink-0"
                        style={{
                          background: course.accent + "20",
                          borderColor: course.accent + "40",
                          boxShadow: `0 0 20px ${course.accent}20`,
                        }}>
                        {course.icon}
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.1em] mb-1" style={{ color: course.accent }}>
                          {course.cert}
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold leading-tight"
                          style={{ color: "var(--ink)", fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}>
                          {course.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed mb-4 max-w-xl" style={{ color: "var(--ink-subtle)" }}>
                      {course.description}
                    </p>
                    {/* Highlight tags */}
                    <div className="flex flex-wrap gap-2">
                      {course.highlights.map((h) => (
                        <span key={h} className="px-2.5 py-1 rounded-full text-[11px] font-semibold border"
                          style={{ background: course.accent + "10", borderColor: course.accent + "25", color: course.light }}>
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Episode count tile */}
                  <div className="flex-shrink-0 rounded-2xl border px-6 py-5 text-center hidden md:block"
                    style={{ background: course.accent + "10", borderColor: course.accent + "25" }}>
                    <div className="text-5xl font-black" style={{ color: course.accent, fontFamily: "var(--font-display)", letterSpacing: "-0.05em" }}>
                      {course.episodes.length}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.07em] mt-1" style={{ color: course.accent }}>
                      Episodes
                    </div>
                  </div>
                </div>
              </div>

              {/* Episode list */}
              <div className="p-4 md:p-5">
                <CourseProgressBar course={course.id as any} episodeIds={course.episodes.map(e => e.id)} />
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {course.episodes.slice(0, 6).map((ep, ei) => (
                    <motion.div
                      key={ep.id}
                      initial={shouldReduce ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + ci * 0.12 + ei * 0.04 }}
                    >
                      <Link href={`/video/${ep.id}`}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border transition-all group"
                        style={{ background: "var(--surface-2)", borderColor: "var(--hairline)" }}
                      >
                        <span className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold border flex-shrink-0"
                          style={{ background: course.accent + "15", borderColor: course.accent + "25", color: course.light }}>
                          {ep.episode}
                        </span>
                        <span className="text-sm font-medium line-clamp-1 flex-1 group-hover:text-white transition-colors"
                          style={{ color: "var(--ink-subtle)" }}>
                          {ep.title}
                        </span>
                        <svg className="w-3 h-3 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ color: course.light }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {course.episodes.length > 6 && (
                  <div className="mt-3 text-center">
                    <Link href={`/video/${course.episodes[6]?.id}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all"
                      style={{ background: course.accent + "10", borderColor: course.accent + "25", color: course.light }}>
                      View all {course.episodes.length} episodes →
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom feature strip ─────────────────────────────── */}
        <motion.div
          className="max-w-5xl rounded-3xl border p-6 md:p-10 mb-6"
          style={{ background: "var(--surface-1)", borderColor: "var(--hairline)" }}
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          <h3 className="text-lg font-bold mb-6" style={{ color: "var(--ink)", fontFamily: "var(--font-display)" }}>
            What&apos;s inside every episode
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "📖", label: "Slide Deck",      desc: "6 structured slides per episode with bullet points" },
              { icon: "🎙️", label: "Speaker Script",  desc: "Word-for-word narration script for recording" },
              { icon: "🔬", label: "Live Diagrams",   desc: "Interactive SVG diagrams — click to expand fullscreen" },
              { icon: "🎬", label: "YouTube Assets",  desc: "SEO title, description, chapters, and hashtags" },
            ].map((f) => (
              <motion.div key={f.label} className="rounded-2xl p-4 border"
                style={{ background: "var(--surface-2)", borderColor: "var(--hairline)" }}
                whileHover={shouldReduce ? undefined : { borderColor: "#3b82f640", y: -2 }}>
                <span className="text-2xl block mb-3">{f.icon}</span>
                <div className="text-sm font-semibold mb-1" style={{ color: "var(--ink)" }}>{f.label}</div>
                <div className="text-xs leading-relaxed" style={{ color: "var(--ink-tertiary)" }}>{f.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
