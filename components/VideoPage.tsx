"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Video, Slide, CourseType } from "@/lib/data";
import { useProgress } from "@/lib/useProgress";
import { ModuleDiagram } from "@/components/ModuleDiagram";
import { TechPills } from "@/components/TechLogo";
import { EPISODE_META } from "@/lib/episodeMeta";
import { sounds } from "@/lib/sounds";

/* ── Design tokens ───────────────────────────────────────────── */
const THEME: Record<CourseType, { accent: string; light: string; label: string }> = {
  "Azure Cloud":       { accent: "#3b82f6", light: "#93c5fd", label: "Azure Cloud"       },
  "Azure AI":          { accent: "#8b5cf6", light: "#c4b5fd", label: "Azure AI"          },
  "Career Mentorship": { accent: "#10b981", light: "#6ee7b7", label: "Career Mentorship" },
};

/* ── Confetti burst ──────────────────────────────────────────── */
function ConfettiBurst({ accent }: { accent: string }) {
  const colors = [accent, "#f59e0b", "#ec4899", "#10b981", "#3b82f6"];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="confetti-particle"
          style={{
            left: `${30 + Math.random() * 40}%`,
            top: `${20 + Math.random() * 30}%`,
            background: colors[i % colors.length],
            animationDelay: `${Math.random() * 0.3}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
    </div>
  );
}

/* ── Slide card ──────────────────────────────────────────────── */
function SlideCard({
  slide, total, accent, light, index, episodeId,
}: {
  slide: Slide; total: number; accent: string; light: string;
  index: number; episodeId: number;
}) {
  const [scriptOpen, setScriptOpen] = useState(false);
  const shouldReduce = useReducedMotion();
  const epMeta = EPISODE_META[episodeId];
  const slideMeta = epMeta?.slides?.[slide.id] ?? {};
  const diagramId = slideMeta.diagram ?? epMeta?.slides?.[1]?.diagram;
  const techPills = slideMeta.tech ?? epMeta?.tech ?? [];

  return (
    <motion.div
      className="bg-[#0f1011] rounded-2xl border border-[#23252a] overflow-hidden print-slide relative"
      initial={shouldReduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={shouldReduce ? undefined : {
        scale: 1.003,
        borderColor: accent + "60",
        transition: { duration: 0.15 },
      }}
    >
      {/* Accent top line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}90, transparent)` }}
      />

      {/* Chrome bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#23252a] bg-[#141516] gap-3">
        <div className="flex items-center gap-2.5 flex-wrap min-w-0">
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
            style={{ background: accent }}
          >
            {slide.id}
          </div>
          <span className="text-[11px] font-medium tracking-[0.04em] uppercase text-[#62666d] flex-shrink-0">
            Slide {slide.id} / {total}
          </span>
          {/* Tech pills on every slide */}
          {techPills.length > 0 && <TechPills techs={techPills} />}
        </div>
        <span
          className="text-[11px] font-medium px-2 py-0.5 rounded-full border flex-shrink-0"
          style={{ background: accent + "15", color: light, borderColor: accent + "30" }}
        >
          {total} slides
        </span>
      </div>

      {/* ── 2-column body: content LEFT, diagram RIGHT ───────── */}
      <div className="flex flex-col md:flex-row">

        {/* Content column */}
        <div className="flex-1 px-6 py-6 md:px-8 md:py-8 flex flex-col justify-center">
          <motion.h2
            className="text-base md:text-xl font-semibold text-[#f7f8f8] mb-4 leading-tight"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
            initial={shouldReduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.07 + 0.05 }}
          >
            {slide.title}
          </motion.h2>
          <ul className="space-y-2.5">
            {slide.bullets.map((bullet, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3"
                initial={shouldReduce ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: index * 0.07 + 0.12 + i * 0.05 }}
              >
                <span
                  className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: accent }}
                />
                <span className="text-[#8a8f98] text-sm leading-relaxed">{bullet}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Diagram column — every slide */}
        {diagramId && (
          <motion.div
            className="md:w-[52%] border-t md:border-t-0 md:border-l border-[#23252a] bg-[#080909] flex items-center justify-center p-2"
            initial={shouldReduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.07 + 0.15 }}
          >
            <ModuleDiagram id={diagramId} className="border-0 rounded-none bg-transparent p-0" />
          </motion.div>
        )}
      </div>

      {/* Mobile script toggle */}
      <div className="md:hidden border-t border-[#23252a]" data-no-print>
        <button
          onClick={() => { setScriptOpen((o) => !o); sounds.pop(); }}
          className="w-full flex items-center justify-between px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.04em] transition-colors"
          style={{ color: "#62666d" }}
        >
          <div className="flex items-center gap-2">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
            Speaker Script
          </div>
          <svg
            className={`w-3.5 h-3.5 transition-transform duration-150 ${scriptOpen ? "rotate-180" : ""}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <AnimatePresence>
          {scriptOpen && (
            <motion.div
              className="px-5 py-4 bg-[#141516] border-t border-[#23252a]"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-[#62666d] text-sm leading-relaxed italic">&ldquo;{slide.script}&rdquo;</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ── YouTube asset card ──────────────────────────────────────── */
function AssetCard({ label, icon, content, onCopy, copied, multiline = false, accent, light }: {
  label: string; icon: string; content: string;
  onCopy: () => void; copied: boolean; multiline?: boolean; accent: string; light: string;
}) {
  return (
    <div className="bg-[#0f1011] rounded-xl border border-[#23252a] overflow-hidden">
      <div className="px-5 py-3.5 border-b border-[#23252a] bg-[#141516] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm">{icon}</span>
          <span className="text-[#f7f8f8] font-medium text-sm tracking-tight truncate">{label}</span>
        </div>
        <button
          onClick={onCopy}
          className="text-[11px] font-semibold px-3 py-1.5 rounded-md border transition-all flex-shrink-0"
          style={
            copied
              ? { background: "#16a34a20", color: "#4ade80", borderColor: "#16a34a40" }
              : { background: accent + "15", color: light, borderColor: accent + "25" }
          }
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <div className="px-5 py-4">
        {multiline
          ? <pre className="text-[#8a8f98] text-sm whitespace-pre-wrap font-sans leading-relaxed">{content}</pre>
          : <p className="text-[#8a8f98] text-sm leading-relaxed">{content}</p>}
      </div>
    </div>
  );
}

/* ── Main VideoPage ──────────────────────────────────────────── */
type Tab = "slides" | "youtube";

export default function VideoPage({ video, course = "Azure Cloud" }: {
  video: Video;
  course?: CourseType;
}) {
  const { accent, light, label } = THEME[course];
  const [activeTab, setActiveTab]     = useState<Tab>("slides");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [presentMode, setPresentMode] = useState(false);
  const [showScript, setShowScript]   = useState(true);
  const [justDone, setJustDone]       = useState(false);
  const { completed, toggleComplete } = useProgress();
  const isDone = completed.has(video.id);
  const shouldReduce = useReducedMotion();

  const copy = useCallback((text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    sounds.copy();
    setTimeout(() => setCopiedField(null), 2000);
  }, []);

  const handleMarkDone = useCallback(() => {
    toggleComplete(video.id);
    if (!isDone) {
      sounds.complete();
      setJustDone(true);
      setTimeout(() => setJustDone(false), 900);
    }
  }, [isDone, toggleComplete, video.id]);

  const handleTabSwitch = useCallback((tab: Tab) => {
    setActiveTab(tab);
    sounds.tab();
  }, []);

  const popOutScript = () => {
    const win = window.open("", "speaker-script", "width=460,height=880,left=1440,top=0");
    if (!win) return;
    const html = `<!DOCTYPE html><html><head><title>Script — ${video.title}</title>
<meta charset="utf-8">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#010102;color:#8a8f98;font-family:-apple-system,BlinkMacSystemFont,'Inter',system-ui,sans-serif;padding:20px;font-size:13px;line-height:1.6}
  h1{font-size:13px;font-weight:600;color:#f7f8f8;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #23252a;letter-spacing:-0.01em}
  .card{background:#0f1011;border:1px solid #23252a;border-radius:10px;margin-bottom:10px;overflow:hidden}
  .hdr{padding:8px 14px;background:#141516;border-bottom:1px solid #23252a;display:flex;align-items:center;gap:8px}
  .num{color:#fff;font-size:11px;font-weight:700;width:22px;height:22px;border-radius:5px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .ttl{font-size:12px;font-weight:500;color:#d0d6e0;letter-spacing:-0.01em}
  .body{padding:12px 14px;color:#62666d;font-style:italic;font-size:12.5px;line-height:1.7}
</style></head><body>
<h1 style="color:${light}">Speaker Script — ${video.title}</h1>
${video.slides.map((s) => `<div class="card">
  <div class="hdr"><div class="num" style="background:${accent}">${s.id}</div><div class="ttl">${s.title}</div></div>
  <div class="body">"${s.script}"</div>
</div>`).join("")}
</body></html>`;
    win.document.write(html);
    win.document.close();
  };

  return (
    <div className="flex-1" style={{ background: "var(--canvas)" }}>

      {/* ── Header ───────────────────────────────────────────── */}
      <motion.div
        className="border-b border-[#23252a] bg-[#0f1011] px-4 md:px-8 py-5 md:py-6"
        data-no-print
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Title row */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-2.5 flex-wrap">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border"
                style={{ background: accent + "15", color: light, borderColor: accent + "30" }}
              >
                {label}
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#141516] border border-[#34343a] text-[#8a8f98]">
                Ep {video.episode}
              </span>
              <span className="text-[#62666d] text-[11px] hidden sm:inline tracking-[0.03em] uppercase font-medium">
                {video.series}
              </span>
            </div>
            <h1
              className="text-lg md:text-[1.5rem] font-semibold text-[#f7f8f8] leading-tight"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
            >
              {video.title}
            </h1>
            <p className="text-[#8a8f98] text-sm mt-1.5 leading-relaxed line-clamp-2 md:line-clamp-none">
              {video.description}
            </p>
          </div>
          <div className="text-right flex-shrink-0 bg-[#141516] border border-[#23252a] rounded-xl px-4 py-3">
            <div className="text-xl md:text-2xl font-semibold" style={{ color: accent, fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}>
              {video.slides.length}
            </div>
            <div className="text-[11px] text-[#62666d] font-medium uppercase tracking-[0.04em]">slides</div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar flex-wrap">
          <div className="relative flex-shrink-0">
            <button
              onClick={handleMarkDone}
              className="flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] font-medium border transition-all"
              style={
                isDone
                  ? { background: "#16a34a20", color: "#4ade80", borderColor: "#16a34a40" }
                  : { background: "#141516", color: "#8a8f98", borderColor: "#23252a" }
              }
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {isDone ? "Completed" : "Mark done"}
            </button>
            {justDone && !shouldReduce && <ConfettiBurst accent={accent} />}
          </div>

          <button
            onClick={() => { setShowScript((s) => !s); sounds.pop(); }}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] font-medium border transition-all flex-shrink-0"
            style={
              showScript
                ? { background: accent + "20", color: light, borderColor: accent + "35" }
                : { background: "#141516", color: "#8a8f98", borderColor: "#23252a" }
            }
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
            {showScript ? "Hide script" : "Show script"}
          </button>

          <button
            onClick={popOutScript}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] font-medium border border-[#23252a] bg-[#141516] text-[#8a8f98] hover:text-[#f7f8f8] transition-all flex-shrink-0"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Pop-out
          </button>

          <button
            onClick={() => { setPresentMode((p) => !p); sounds.pop(); }}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] font-medium border transition-all flex-shrink-0"
            style={
              presentMode
                ? { background: accent, color: "#fff", borderColor: accent }
                : { background: "#141516", color: "#8a8f98", borderColor: "#23252a" }
            }
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
            </svg>
            {presentMode ? "Exit" : "Present"}
          </button>

          <button
            onClick={() => window.print()}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] font-medium border border-[#23252a] bg-[#141516] text-[#8a8f98] hover:text-[#f7f8f8] transition-all flex-shrink-0"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a1 1 0 001-1v-4a1 1 0 00-1-1H9a1 1 0 00-1 1v4a1 1 0 001 1zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print
          </button>
        </div>

        {/* Tabs — pill-toggle */}
        <div className="flex gap-1 mt-5 bg-[#141516] border border-[#23252a] p-1 rounded-full w-fit">
          {(["slides", "youtube"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabSwitch(tab)}
              className="px-4 py-1.5 rounded-full text-[13px] font-medium transition-all"
              style={
                activeTab === tab
                  ? { background: accent, color: "#fff" }
                  : { color: "#8a8f98" }
              }
            >
              {tab === "slides" ? "Slides" : "YouTube"}
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── Content ──────────────────────────────────────────── */}
      <div className="px-4 md:px-8 py-6 md:py-8">
        <AnimatePresence mode="wait">

          {/* Slides tab */}
          {activeTab === "slides" && (
            <motion.div
              key="slides"
              className="space-y-5"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.2 }}
            >
              {video.slides.map((slide, idx) => (
                <div key={slide.id} className="flex flex-col md:flex-row gap-4 items-stretch">

                  {/* Slide card */}
                  <div className={`w-full transition-all ${!presentMode && showScript ? "md:flex-[2]" : ""}`}>
                    <SlideCard
                      slide={slide}
                      total={video.slides.length}
                      accent={accent}
                      light={light}
                      index={idx}
                      episodeId={video.id}
                    />
                  </div>

                  {/* Desktop script panel */}
                  <AnimatePresence>
                    {!presentMode && showScript && (
                      <motion.div
                        className="hidden md:flex flex-[1] min-w-[200px] bg-[#0f1011] rounded-2xl border border-[#23252a] overflow-hidden flex-col"
                        initial={{ opacity: 0, x: 16, width: 0 }}
                        animate={{ opacity: 1, x: 0, width: "auto" }}
                        exit={{ opacity: 0, x: 16, width: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.04 }}
                      >
                        <div className="px-4 py-3 border-b border-[#23252a] bg-[#141516] flex items-center gap-2">
                          <svg className="w-3.5 h-3.5 text-[#62666d] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                          </svg>
                          <span className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#62666d]">
                            Speaker Script
                          </span>
                        </div>
                        <div className="px-5 py-4 flex-1">
                          <p className="text-[#62666d] text-sm leading-relaxed italic">
                            &ldquo;{slide.script}&rdquo;
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* Demo steps */}
              {video.demoSteps && (
                <motion.div
                  className="bg-[#0f1011] rounded-2xl border border-[#23252a] overflow-hidden"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                >
                  <div className="px-5 py-4 border-b border-[#23252a] bg-[#141516] flex items-center gap-3">
                    <span className="text-base">🖥️</span>
                    <span className="text-[#f7f8f8] font-medium text-sm" style={{ letterSpacing: "-0.01em" }}>
                      Azure Demo Steps
                    </span>
                  </div>
                  <div className="px-5 py-5">
                    <ol className="space-y-3">
                      {video.demoSteps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span
                            className="flex-shrink-0 w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center mt-0.5 border"
                            style={{ background: accent + "15", borderColor: accent + "30", color: light }}
                          >
                            {i + 1}
                          </span>
                          <span className="text-[#8a8f98] text-sm leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* YouTube tab */}
          {activeTab === "youtube" && (
            <motion.div
              key="youtube"
              className="space-y-4 max-w-3xl"
              data-no-print
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
            >
              <AssetCard accent={accent} light={light} label="SEO Title" icon="🎯" content={video.youtubeAssets.seoTitle} onCopy={() => copy(video.youtubeAssets.seoTitle, "title")} copied={copiedField === "title"} />
              <AssetCard accent={accent} light={light} label="Thumbnail Text" icon="🖼️" content={video.youtubeAssets.thumbnailText} onCopy={() => copy(video.youtubeAssets.thumbnailText, "thumb")} copied={copiedField === "thumb"} />
              <AssetCard accent={accent} light={light} label="YouTube Description" icon="📝" content={video.youtubeAssets.description} onCopy={() => copy(video.youtubeAssets.description, "desc")} copied={copiedField === "desc"} multiline />
              <AssetCard accent={accent} light={light} label="Chapters / Timestamps" icon="⏱️" content={video.youtubeAssets.chapters.join("\n")} onCopy={() => copy(video.youtubeAssets.chapters.join("\n"), "chapters")} copied={copiedField === "chapters"} multiline />

              {/* Hashtags */}
              <div className="bg-[#0f1011] rounded-xl border border-[#23252a] overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[#23252a] bg-[#141516] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">#️⃣</span>
                    <span className="text-[#f7f8f8] font-medium text-sm tracking-tight">Hashtags</span>
                  </div>
                  <button
                    onClick={() => copy(video.youtubeAssets.hashtags.join(" "), "tags")}
                    className="text-[11px] font-semibold px-3 py-1.5 rounded-md border transition-all"
                    style={
                      copiedField === "tags"
                        ? { background: "#16a34a20", color: "#4ade80", borderColor: "#16a34a40" }
                        : { background: accent + "15", color: light, borderColor: accent + "25" }
                    }
                  >
                    {copiedField === "tags" ? "✓ Copied" : "Copy all"}
                  </button>
                </div>
                <div className="px-5 py-4 flex flex-wrap gap-2">
                  {video.youtubeAssets.hashtags.map((tag, i) => (
                    <motion.span
                      key={i}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium border"
                      style={{ background: accent + "12", borderColor: accent + "25", color: light }}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: i * 0.03 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
