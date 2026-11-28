"use client";
import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Video, Slide, CourseType } from "@/lib/data";
import { useProgress } from "@/lib/useProgress";
import { ModuleDiagram, DiagramId } from "@/components/ModuleDiagram";
import { TechPills } from "@/components/TechLogo";
import { EPISODE_META } from "@/lib/episodeMeta";
import { sounds } from "@/lib/sounds";

const THEME: Record<CourseType, { accent: string; light: string; label: string }> = {
  "Azure Cloud":       { accent: "#3b82f6", light: "#93c5fd", label: "Azure Cloud"       },
  "Azure AI":          { accent: "#8b5cf6", light: "#c4b5fd", label: "Azure AI"          },
  "Career Mentorship":      { accent: "#10b981", light: "#6ee7b7", label: "Career Mentorship"      },
  "Software Architecture":  { accent: "#f59e0b", light: "#fcd34d", label: "Software Architecture"  },
};

/* ── Diagram fullscreen modal ────────────────────────────────── */
function DiagramModal({ id, accent, onClose }: { id: DiagramId; accent: string; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0"
          style={{ background: "rgba(1,1,2,0.92)", backdropFilter: "blur(12px)" }}
        />

        {/* Modal */}
        <motion.div
          className="relative z-10 w-full max-w-5xl rounded-2xl border overflow-hidden"
          style={{ background: "#0a0b0c", borderColor: accent + "40" }}
          initial={{ scale: 0.88, y: 32, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal header */}
          <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "#23252a", background: "#0f1011" }}>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full pulse-dot" style={{ background: accent }} />
              <span className="text-sm font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-display)" }}>
                Diagram View
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full border flex items-center justify-center transition-all hover:scale-110"
              style={{ borderColor: "#23252a", color: "var(--ink-subtle)" }}
            >
              ✕
            </button>
          </div>

          {/* Diagram — full size */}
          <div className="p-6 md:p-10">
            <ModuleDiagram id={id} className="border-0 bg-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Confetti ────────────────────────────────────────────────── */
function ConfettiBurst({ accent }: { accent: string }) {
  const colors = [accent, "#f59e0b", "#ec4899", "#10b981", "#3b82f6", "#a78bfa"];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} className="confetti-particle" style={{
          left: `${20 + Math.random() * 60}%`,
          top: `${10 + Math.random() * 40}%`,
          background: colors[i % colors.length],
          animationDelay: `${Math.random() * 0.4}s`,
          transform: `rotate(${Math.random() * 360}deg)`,
          width: `${4 + Math.random() * 6}px`,
          height: `${4 + Math.random() * 6}px`,
        }} />
      ))}
    </div>
  );
}

/* ── Slide Card — cinematic layout ───────────────────────────── */
function SlideCard({
  slide, total, accent, light, index, episodeId,
}: {
  slide: Slide; total: number; accent: string; light: string;
  index: number; episodeId: number;
}) {
  const [scriptOpen, setScriptOpen] = useState(false);
  const [modalDiagram, setModalDiagram] = useState<DiagramId | null>(null);
  const shouldReduce = useReducedMotion();
  const epMeta = EPISODE_META[episodeId];
  const slideMeta = epMeta?.slides?.[slide.id] ?? {};
  const diagramId = slideMeta.diagram as DiagramId | undefined;
  const techPills = (slideMeta.tech ?? epMeta?.tech ?? []);

  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <>
      {modalDiagram && (
        <DiagramModal id={modalDiagram} accent={accent} onClose={() => setModalDiagram(null)} />
      )}

      <motion.div
        ref={cardRef}
        className="rounded-2xl border overflow-hidden print-slide relative"
        style={{ background: "var(--surface-1)", borderColor: "var(--hairline)" }}
        initial={shouldReduce ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        whileHover={shouldReduce ? undefined : { borderColor: accent + "55" }}
      >
        {/* Accent glow strip */}
        <div className="absolute inset-x-0 top-0 h-px" style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`
        }} />

        {/* ── Chrome bar ───────────────────────────────────── */}
        <div className="flex items-center justify-between px-5 py-3 border-b gap-3 flex-wrap"
          style={{ borderColor: "var(--hairline)", background: "var(--surface-2)" }}>
          <div className="flex items-center gap-2.5 flex-wrap min-w-0">
            {/* Slide number badge */}
            <motion.div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
              style={{ background: accent, boxShadow: `0 0 10px ${accent}60` }}
              whileHover={{ scale: 1.15 }}
            >
              {slide.id}
            </motion.div>
            <span className="text-[11px] font-medium tracking-[0.04em] uppercase flex-shrink-0" style={{ color: "var(--ink-tertiary)" }}>
              Slide {slide.id} of {total}
            </span>
            {/* Tech pills on every slide */}
            {techPills.length > 0 && <TechPills techs={techPills as any} />}
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full border flex-shrink-0"
            style={{ background: accent + "12", color: light, borderColor: accent + "30" }}>
            {total} slides
          </span>
        </div>

        {/* ── Slide body — large cinematic layout ──────────── */}
        <div className="px-6 md:px-10 py-8 md:py-10">
          <motion.h2
            className="text-xl md:text-3xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.03em", color: "var(--ink)" }}
            initial={shouldReduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08 + 0.1 }}
          >
            {slide.title}
          </motion.h2>

          <ul className="space-y-3 mb-8">
            {slide.bullets.map((bullet, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-4"
                initial={shouldReduce ? false : { opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 + 0.15 + i * 0.06 }}
              >
                <span className="mt-2 w-2 h-2 rounded-full flex-shrink-0" style={{ background: accent }} />
                <span className="text-base leading-relaxed" style={{ color: "var(--ink-subtle)" }}>
                  {bullet}
                </span>
              </motion.li>
            ))}
          </ul>

          {/* ── Diagram — FULL WIDTH, tall, clickable ─────── */}
          {diagramId && (
            <motion.div
              className="relative rounded-xl overflow-hidden cursor-zoom-in group"
              style={{ border: `1px solid ${accent}25`, background: "#080909" }}
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 + 0.3 }}
              onClick={() => { setModalDiagram(diagramId); sounds.pop(); }}
              whileHover={{ borderColor: accent + "60", scale: 1.005 }}
            >
              {/* Click hint overlay */}
              <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                style={{ background: `${accent}10` }}>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                  style={{ background: "rgba(1,1,2,0.85)", color: light, border: `1px solid ${accent}40` }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  Click to expand
                </div>
              </div>

              {/* Diagram — rendered at full width, tall */}
              <div className="p-4 md:p-6" style={{ minHeight: "280px" }}>
                <ModuleDiagram id={diagramId} className="border-0 bg-transparent rounded-none" />
              </div>

              {/* Bottom label bar */}
              <div className="px-5 py-2.5 border-t flex items-center gap-2"
                style={{ borderColor: accent + "20", background: accent + "08" }}>
                <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" style={{ color: accent }} />
                </svg>
                <span className="text-[11px] font-medium uppercase tracking-[0.06em]" style={{ color: accent }}>
                  Interactive Diagram — click to expand fullscreen
                </span>
              </div>
            </motion.div>
          )}
        </div>

        {/* ── Mobile script toggle ──────────────────────── */}
        <div className="md:hidden border-t" style={{ borderColor: "var(--hairline)" }} data-no-print>
          <button
            onClick={() => { setScriptOpen((o) => !o); sounds.pop(); }}
            className="w-full flex items-center justify-between px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.05em] transition-colors"
            style={{ color: "var(--ink-tertiary)" }}
          >
            <span className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              Speaker Script
            </span>
            <svg className={`w-3.5 h-3.5 transition-transform ${scriptOpen ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <AnimatePresence>
            {scriptOpen && (
              <motion.div className="px-5 py-4 border-t" style={{ background: "var(--surface-2)", borderColor: "var(--hairline)" }}
                initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                <p className="text-sm leading-relaxed italic" style={{ color: "var(--ink-tertiary)" }}>
                  &ldquo;{slide.script}&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

/* ── YouTube asset card ──────────────────────────────────────── */
function AssetCard({ label, icon, content, onCopy, copied, multiline = false, accent, light }: {
  label: string; icon: string; content: string;
  onCopy: () => void; copied: boolean; multiline?: boolean; accent: string; light: string;
}) {
  return (
    <motion.div
      className="rounded-xl border overflow-hidden"
      style={{ background: "var(--surface-1)", borderColor: "var(--hairline)" }}
      whileHover={{ borderColor: accent + "50" }}
    >
      <div className="px-5 py-3.5 border-b flex items-center justify-between gap-2"
        style={{ borderColor: "var(--hairline)", background: "var(--surface-2)" }}>
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm">{icon}</span>
          <span className="font-medium text-sm tracking-tight truncate" style={{ color: "var(--ink)" }}>{label}</span>
        </div>
        <button onClick={onCopy}
          className="text-[11px] font-semibold px-3 py-1.5 rounded-md border transition-all flex-shrink-0"
          style={copied
            ? { background: "#16a34a20", color: "#4ade80", borderColor: "#16a34a40" }
            : { background: accent + "15", color: light, borderColor: accent + "25" }}>
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <div className="px-5 py-4">
        {multiline
          ? <pre className="text-sm whitespace-pre-wrap font-sans leading-relaxed" style={{ color: "var(--ink-subtle)" }}>{content}</pre>
          : <p className="text-sm leading-relaxed" style={{ color: "var(--ink-subtle)" }}>{content}</p>}
      </div>
    </motion.div>
  );
}

/* ── Main VideoPage ──────────────────────────────────────────── */
type Tab = "slides" | "youtube";

export default function VideoPage({ video, course = "Azure Cloud" }: {
  video: Video; course?: CourseType;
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
    if (!isDone) { sounds.complete(); setJustDone(true); setTimeout(() => setJustDone(false), 900); }
  }, [isDone, toggleComplete, video.id]);

  const handleTabSwitch = useCallback((tab: Tab) => {
    setActiveTab(tab); sounds.tab();
  }, []);

  const popOutScript = () => {
    const win = window.open("", "speaker-script", "width=460,height=880,left=1440,top=0");
    if (!win) return;
    const html = `<!DOCTYPE html><html><head><title>Script — ${video.title}</title><meta charset="utf-8">
<style>*{box-sizing:border-box;margin:0;padding:0}body{background:#010102;color:#8a8f98;font-family:-apple-system,BlinkMacSystemFont,'Inter',system-ui,sans-serif;padding:20px;font-size:13px;line-height:1.6}h1{font-size:13px;font-weight:600;color:#f7f8f8;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #23252a}.card{background:#0f1011;border:1px solid #23252a;border-radius:10px;margin-bottom:10px;overflow:hidden}.hdr{padding:8px 14px;background:#141516;border-bottom:1px solid #23252a;display:flex;align-items:center;gap:8px}.num{color:#fff;font-size:11px;font-weight:700;width:22px;height:22px;border-radius:5px;display:flex;align-items:center;justify-content:center}.ttl{font-size:12px;font-weight:500;color:#d0d6e0}.body{padding:12px 14px;color:#62666d;font-style:italic;font-size:12.5px;line-height:1.7}</style></head><body>
<h1 style="color:${light}">Speaker Script — ${video.title}</h1>
${video.slides.map((s) => `<div class="card"><div class="hdr"><div class="num" style="background:${accent}">${s.id}</div><div class="ttl">${s.title}</div></div><div class="body">"${s.script}"</div></div>`).join("")}
</body></html>`;
    win.document.write(html); win.document.close();
  };

  return (
    <div className="flex-1" style={{ background: "var(--canvas)" }}>

      {/* ── Header ───────────────────────────────────────────── */}
      <motion.div
        className="border-b px-4 md:px-10 py-6 md:py-8"
        style={{ borderColor: "var(--hairline)", background: "var(--surface-1)" }}
        data-no-print
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        {/* Badges + title */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold border"
                style={{ background: accent + "15", color: light, borderColor: accent + "30" }}>
                {label}
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full border"
                style={{ background: "var(--surface-2)", color: "var(--ink-subtle)", borderColor: "var(--hairline)" }}>
                Ep {video.episode}
              </span>
              <span className="text-[11px] font-medium hidden sm:inline uppercase tracking-[0.04em]"
                style={{ color: "var(--ink-tertiary)" }}>{video.series}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-2"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.035em", color: "var(--ink)" }}>
              {video.title}
            </h1>
            <p className="text-sm md:text-base leading-relaxed line-clamp-2 md:line-clamp-none"
              style={{ color: "var(--ink-subtle)" }}>
              {video.description}
            </p>
          </div>

          {/* Slide count tile */}
          <div className="flex-shrink-0 rounded-2xl border px-5 py-4 text-center"
            style={{ background: "var(--surface-2)", borderColor: "var(--hairline)" }}>
            <div className="text-3xl font-black" style={{ color: accent, fontFamily: "var(--font-display)", letterSpacing: "-0.04em" }}>
              {video.slides.length}
            </div>
            <div className="text-[11px] uppercase tracking-[0.05em] mt-0.5" style={{ color: "var(--ink-tertiary)" }}>slides</div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-wrap mb-5">
          <div className="relative">
            <button onClick={handleMarkDone}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border transition-all"
              style={isDone
                ? { background: "#16a34a20", color: "#4ade80", borderColor: "#16a34a40" }
                : { background: "var(--surface-2)", color: "var(--ink-subtle)", borderColor: "var(--hairline)" }}>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {isDone ? "Completed ✓" : "Mark done"}
            </button>
            {justDone && !shouldReduce && <ConfettiBurst accent={accent} />}
          </div>

          {[
            { label: showScript ? "Hide script" : "Script", active: showScript, onClick: () => { setShowScript(s => !s); sounds.pop(); }, desktop: true },
            { label: "Pop-out", active: false, onClick: popOutScript, desktop: true },
            { label: presentMode ? "Exit present" : "Present", active: presentMode, onClick: () => { setPresentMode(p => !p); sounds.pop(); }, desktop: true },
            { label: "Print", active: false, onClick: () => window.print(), desktop: true },
          ].map((btn) => (
            <button key={btn.label} onClick={btn.onClick}
              className={`${btn.desktop ? "hidden md:flex" : "flex"} items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border transition-all`}
              style={btn.active
                ? { background: accent + "20", color: light, borderColor: accent + "35" }
                : { background: "var(--surface-2)", color: "var(--ink-subtle)", borderColor: "var(--hairline)" }}>
              {btn.label}
            </button>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-full w-fit border"
          style={{ background: "var(--surface-2)", borderColor: "var(--hairline)" }}>
          {(["slides", "youtube"] as Tab[]).map((tab) => (
            <button key={tab} onClick={() => handleTabSwitch(tab)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
              style={activeTab === tab
                ? { background: accent, color: "#fff", boxShadow: `0 0 12px ${accent}50` }
                : { color: "var(--ink-subtle)" }}>
              {tab === "slides" ? `📖 Slides (${video.slides.length})` : "🎬 YouTube Assets"}
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── Content ──────────────────────────────────────────── */}
      <div className="px-4 md:px-10 py-8">
        <AnimatePresence mode="wait">

          {/* Slides */}
          {activeTab === "slides" && (
            <motion.div key="slides" className="space-y-6"
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }}>
              {video.slides.map((slide, idx) => (
                <div key={slide.id} className={`flex flex-col md:flex-row gap-5 items-stretch`}>
                  {/* Slide card */}
                  <div className={`w-full ${!presentMode && showScript ? "md:flex-[3]" : ""}`}>
                    <SlideCard slide={slide} total={video.slides.length}
                      accent={accent} light={light} index={idx} episodeId={video.id} />
                  </div>

                  {/* Desktop script panel */}
                  <AnimatePresence>
                    {!presentMode && showScript && (
                      <motion.div
                        className="hidden md:flex md:flex-[1] min-w-[220px] rounded-2xl border flex-col overflow-hidden"
                        style={{ background: "var(--surface-1)", borderColor: "var(--hairline)" }}
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.25, delay: idx * 0.04 }}>
                        <div className="px-4 py-3 border-b flex items-center gap-2"
                          style={{ borderColor: "var(--hairline)", background: "var(--surface-2)" }}>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.07em]" style={{ color: "var(--ink-tertiary)" }}>
                            🎙 Speaker Script
                          </span>
                        </div>
                        <div className="px-5 py-5 flex-1">
                          <p className="text-sm leading-[1.75] italic" style={{ color: "var(--ink-tertiary)" }}>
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
                <motion.div className="rounded-2xl border overflow-hidden"
                  style={{ background: "var(--surface-1)", borderColor: "var(--hairline)" }}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}>
                  <div className="px-6 py-4 border-b flex items-center gap-3"
                    style={{ borderColor: "var(--hairline)", background: "var(--surface-2)" }}>
                    <span className="text-lg">🖥️</span>
                    <span className="font-semibold text-sm" style={{ color: "var(--ink)", fontFamily: "var(--font-display)" }}>
                      Demo Steps
                    </span>
                  </div>
                  <div className="px-6 py-6">
                    <ol className="space-y-3">
                      {video.demoSteps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-lg text-[11px] font-bold flex items-center justify-center mt-0.5 border"
                            style={{ background: accent + "15", borderColor: accent + "30", color: light }}>{i + 1}</span>
                          <span className="text-sm leading-relaxed" style={{ color: "var(--ink-subtle)" }}>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* YouTube */}
          {activeTab === "youtube" && (
            <motion.div key="youtube" className="space-y-4 max-w-3xl" data-no-print
              initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>
              <AssetCard accent={accent} light={light} label="SEO Title" icon="🎯"
                content={video.youtubeAssets.seoTitle} onCopy={() => copy(video.youtubeAssets.seoTitle, "title")} copied={copiedField === "title"} />
              <AssetCard accent={accent} light={light} label="Thumbnail Text" icon="🖼️"
                content={video.youtubeAssets.thumbnailText} onCopy={() => copy(video.youtubeAssets.thumbnailText, "thumb")} copied={copiedField === "thumb"} />
              <AssetCard accent={accent} light={light} label="YouTube Description" icon="📝"
                content={video.youtubeAssets.description} onCopy={() => copy(video.youtubeAssets.description, "desc")} copied={copiedField === "desc"} multiline />
              <AssetCard accent={accent} light={light} label="Chapters / Timestamps" icon="⏱️"
                content={video.youtubeAssets.chapters.join("\n")} onCopy={() => copy(video.youtubeAssets.chapters.join("\n"), "chapters")} copied={copiedField === "chapters"} multiline />

              {/* Hashtags */}
              <div className="rounded-xl border overflow-hidden" style={{ background: "var(--surface-1)", borderColor: "var(--hairline)" }}>
                <div className="px-5 py-3.5 border-b flex items-center justify-between"
                  style={{ borderColor: "var(--hairline)", background: "var(--surface-2)" }}>
                  <span className="font-medium text-sm" style={{ color: "var(--ink)" }}>#️⃣ Hashtags</span>
                  <button onClick={() => copy(video.youtubeAssets.hashtags.join(" "), "tags")}
                    className="text-[11px] font-semibold px-3 py-1.5 rounded-md border transition-all"
                    style={copiedField === "tags"
                      ? { background: "#16a34a20", color: "#4ade80", borderColor: "#16a34a40" }
                      : { background: accent + "15", color: light, borderColor: accent + "25" }}>
                    {copiedField === "tags" ? "✓ Copied" : "Copy all"}
                  </button>
                </div>
                <div className="px-5 py-4 flex flex-wrap gap-2">
                  {video.youtubeAssets.hashtags.map((tag, i) => (
                    <motion.span key={i}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold border"
                      style={{ background: accent + "12", borderColor: accent + "25", color: light }}
                      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: i * 0.03 }}>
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
