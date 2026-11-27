"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { videos, getVideoByCourse } from "@/lib/data";
import CourseProgressBar from "@/components/CourseProgressBar";

const cloudVideos = getVideoByCourse("Azure Cloud");
const aiVideos = getVideoByCourse("Azure AI");
const careerVideos = getVideoByCourse("Career Mentorship");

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
    description:
      "Master Azure infrastructure from VMs, networking, and identity to AKS, DevOps pipelines, IaC with Bicep, and enterprise Landing Zones.",
  },
  {
    id: "Azure AI",
    title: "Azure AI Engineering",
    subtitle: "AI Foundry · OpenAI · ML · RAG · Copilot",
    cert: "AI-900 → AI-102",
    accent: "#8b5cf6",
    light: "#c4b5fd",
    episodes: aiVideos,
    icon: "🤖",
    description:
      "Build production AI applications with Azure AI Foundry, OpenAI, RAG, Copilot Studio, fine-tuning, and responsible AI — all on Azure.",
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
    description:
      "Complete IT career guide — programming, web, cloud, AI tools, interview prep, resume, LinkedIn, and freelancing. From fresher to ₹20 LPA.",
  },
];

export default function Home() {
  const totalSlides = videos.reduce((a, v) => a + v.slides.length, 0);

  return (
    <div className="flex-1 px-4 md:px-10 py-8 md:py-12 overflow-y-auto" style={{ background: "var(--canvas)" }}>

      {/* ── Hero ────────────────────────────────────────────── */}
      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 border"
          style={{ background: "#3b82f615", borderColor: "#3b82f630" }}
        >
          <div className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "#93c5fd" }} />
          <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: "#93c5fd" }}>
            Azure + AI + Career — 2026 Series
          </span>
        </div>
        <h1
          className="text-3xl md:text-5xl font-bold mb-3 leading-tight"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.035em", color: "var(--ink)" }}
        >
          Your Content{" "}
          <span className="gradient-text-azure">Studio</span>
        </h1>
        <p style={{ color: "var(--ink-subtle)" }} className="text-base md:text-lg max-w-xl leading-relaxed">
          Three complete courses — slides, speaker scripts, demo steps, and YouTube assets for every episode.
        </p>
      </motion.div>

      {/* ── Stats ───────────────────────────────────────────── */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10 max-w-xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {[
          { value: "3", label: "Courses", accent: "#3b82f6" },
          { value: videos.length, label: "Episodes", accent: "#8b5cf6" },
          { value: totalSlides, label: "Slides", accent: "#10b981" },
          { value: "2026", label: "Updated", accent: "#f59e0b" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="rounded-xl px-4 py-4 border"
            style={{ background: "var(--surface-1)", borderColor: "var(--hairline)" }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.15 + i * 0.06 }}
          >
            <div className="text-2xl font-bold" style={{ color: stat.accent, fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}>
              {stat.value}
            </div>
            <div className="text-xs mt-0.5" style={{ color: "var(--ink-subtle)" }}>{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Course cards ────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-5 md:gap-6 max-w-3xl mb-10">
        {COURSES.map((course, ci) => (
          <motion.div
            key={course.id}
            className="relative rounded-2xl border overflow-hidden"
            style={{
              background: "var(--surface-1)",
              borderColor: course.accent + "30",
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + ci * 0.1 }}
            whileHover={{ borderColor: course.accent + "70", scale: 1.005 }}
          >
            {/* Accent glow strip */}
            <div
              className="absolute inset-x-0 top-0 h-0.5"
              style={{ background: `linear-gradient(90deg, ${course.accent}00, ${course.accent}, ${course.accent}00)` }}
            />

            <div className="p-5 md:p-7">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span
                      className="text-2xl w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0"
                      style={{ background: course.accent + "15", borderColor: course.accent + "30" }}
                    >
                      {course.icon}
                    </span>
                    <h2
                      className="text-lg md:text-xl font-bold"
                      style={{ color: "var(--ink)", fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
                    >
                      {course.title}
                    </h2>
                  </div>
                  <p className="text-sm ml-13 mt-1" style={{ color: "var(--ink-subtle)", marginLeft: "52px" }}>
                    {course.subtitle}
                  </p>
                </div>
                <div
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border flex-shrink-0"
                  style={{ background: course.accent + "15", color: course.light, borderColor: course.accent + "30" }}
                >
                  {course.episodes.length} eps
                </div>
              </div>

              <p className="text-sm mb-5 leading-relaxed" style={{ color: "var(--ink-subtle)" }}>
                {course.description}
              </p>

              {/* Cert path */}
              <div className="flex items-center gap-2 mb-5">
                <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: "var(--ink-tertiary)" }}>
                  Cert path
                </span>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-lg border"
                  style={{ background: "var(--surface-2)", color: "var(--ink-muted)", borderColor: "var(--hairline)" }}
                >
                  {course.cert}
                </span>
              </div>

              {/* Episode preview */}
              <div className="space-y-1 mb-5">
                {course.episodes.slice(0, 5).map((video, i) => (
                  <Link
                    key={video.id}
                    href={`/video/${video.id}`}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all group"
                    style={{}}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-2)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                      style={{ background: course.accent + "20", color: course.accent }}
                    >
                      {i + 1}
                    </span>
                    <span
                      className="text-sm truncate transition-colors"
                      style={{ color: "var(--ink-subtle)" }}
                    >
                      {video.title}
                    </span>
                  </Link>
                ))}
                {course.episodes.length > 5 && (
                  <p className="text-xs px-3 py-1" style={{ color: "var(--ink-tertiary)" }}>
                    + {course.episodes.length - 5} more episodes in sidebar →
                  </p>
                )}
              </div>

              {/* Progress */}
              <CourseProgressBar
                course={course.id as "Azure Cloud" | "Azure AI" | "Career Mentorship"}
                episodeIds={course.episodes.map((e) => e.id)}
              />

              {/* CTA */}
              <div className="mt-4">
                <Link
                  href={`/video/${course.episodes[0]?.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: course.accent }}
                >
                  Start Course
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
