import type { DiagramId } from "@/components/ModuleDiagram";
import type { TechName } from "@/components/TechLogo";

export type EpisodeMeta = {
  diagram?: DiagramId;
  tech: TechName[];
};

/* Map episode id → visual meta */
export const EPISODE_META: Record<number, EpisodeMeta> = {
  /* ── Career Mentorship ──────────────────────────────────── */
  59:  { diagram: "http-flow",          tech: ["python", "javascript", "linux"] },
  60:  { diagram: "web-stack",          tech: ["react", "nextjs", "typescript", "tailwind"] },
  61:  { diagram: "rest-api",           tech: ["nodejs", "fastapi", "postgresql"] },
  62:  { diagram: "database-types",     tech: ["postgresql", "mongodb", "redis"] },
  63:  { diagram: "git-workflow",       tech: ["git", "github"] },
  64:  { diagram: "cicd-pipeline",      tech: ["github", "vscode", "python"] },
  65:  { diagram: "cloud-providers",    tech: ["aws", "azure", "gcp"] },
  66:  { diagram: "docker-pipeline",    tech: ["docker", "github", "kubernetes"] },
  67:  { diagram: "zero-trust",         tech: ["linux", "owasp", "github"] },
  68:  { diagram: "ai-ml-paths",        tech: ["python", "aws", "gcp"] },
  69:  { diagram: "it-career-tracks",   tech: ["python", "javascript", "azure"] },
  70:  { diagram: "salary-progression", tech: ["sap", "salesforce"] },
  71:  { diagram: "salary-progression", tech: ["github", "vscode"] },
  72:  { diagram: "it-career-tracks",   tech: ["python", "javascript", "typescript"] },
  73:  { diagram: "salary-progression", tech: ["python", "typescript", "aws"] },
  /* ── Azure Cloud (sample) ───────────────────────────────── */
  1:   { diagram: "cloud-providers",    tech: ["azure"] },
  2:   { diagram: "cloud-providers",    tech: ["azure", "linux"] },
  /* ── Azure AI (sample) ──────────────────────────────────── */
  40:  { diagram: "ai-ml-paths",        tech: ["azure", "python"] },
};
