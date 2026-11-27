import type { DiagramId } from "@/components/ModuleDiagram";
import type { TechName } from "@/components/TechLogo";

export type SlideMeta = {
  diagram?: DiagramId;
  tech?: TechName[];
};

export type EpisodeMeta = {
  tech: TechName[];                      // default tech pills for every slide
  slides: Record<number, SlideMeta>;    // per-slide overrides
};

/* Map episode id → per-slide visual meta */
export const EPISODE_META: Record<number, EpisodeMeta> = {

  /* ── Ep 59 — How the Web Works + Python Fundamentals ──────── */
  59: {
    tech: ["python", "javascript", "linux"],
    slides: {
      1: { diagram: "http-flow",      tech: ["python", "javascript", "linux"] },
      2: { diagram: "http-flow",      tech: ["javascript", "linux"] },
      3: { diagram: "client-server",  tech: ["nodejs", "fastapi", "postgresql"] },
      4: { diagram: "python-vs-java", tech: ["python", "javascript", "typescript"] },
      5: { diagram: "web-stack",      tech: ["python", "react", "postgresql"] },
      6: { diagram: "it-career-tracks", tech: ["python", "aws", "azure"] },
    },
  },

  /* ── Ep 60 — Web Development ────────────────────────────────── */
  60: {
    tech: ["react", "nextjs", "typescript", "tailwind"],
    slides: {
      1: { diagram: "web-stack",    tech: ["react", "nextjs", "typescript"] },
      2: { diagram: "web-stack",    tech: ["javascript", "react", "tailwind"] },
      3: { diagram: "client-server",tech: ["nextjs", "nodejs", "postgresql"] },
      4: { diagram: "rest-api",     tech: ["nodejs", "typescript", "postgresql"] },
      5: { diagram: "cicd-pipeline",tech: ["github", "vercel", "docker"] },
      6: { diagram: "salary-progression", tech: ["react", "nextjs", "typescript"] },
    },
  },

  /* ── Ep 61 — Backend & APIs ─────────────────────────────────── */
  61: {
    tech: ["nodejs", "fastapi", "postgresql"],
    slides: {
      1: { diagram: "rest-api",      tech: ["nodejs", "fastapi"] },
      2: { diagram: "rest-api",      tech: ["fastapi", "python"] },
      3: { diagram: "client-server", tech: ["nodejs", "postgresql", "redis"] },
      4: { diagram: "database-types",tech: ["postgresql", "mongodb", "redis"] },
      5: { diagram: "web-stack",     tech: ["nodejs", "fastapi", "docker"] },
      6: { diagram: "cicd-pipeline", tech: ["github", "docker", "vercel"] },
    },
  },

  /* ── Ep 62 — Databases ───────────────────────────────────────── */
  62: {
    tech: ["postgresql", "mongodb", "redis"],
    slides: {
      1: { diagram: "database-types", tech: ["postgresql", "mongodb", "redis"] },
      2: { diagram: "database-types", tech: ["postgresql"] },
      3: { diagram: "database-types", tech: ["mongodb"] },
      4: { diagram: "database-types", tech: ["redis", "postgresql"] },
      5: { diagram: "web-stack",      tech: ["postgresql", "prisma", "nodejs"] },
      6: { diagram: "salary-progression", tech: ["postgresql", "mongodb"] },
    },
  },

  /* ── Ep 63 — Git & GitHub ────────────────────────────────────── */
  63: {
    tech: ["git", "github"],
    slides: {
      1: { diagram: "git-workflow", tech: ["git", "github"] },
      2: { diagram: "git-workflow", tech: ["git", "github", "vscode"] },
      3: { diagram: "git-workflow", tech: ["github"] },
      4: { diagram: "cicd-pipeline",tech: ["github", "docker"] },
      5: { diagram: "git-workflow", tech: ["git", "github", "vscode"] },
      6: { diagram: "salary-progression", tech: ["git", "github"] },
    },
  },

  /* ── Ep 64 — AI-Augmented Development ───────────────────────── */
  64: {
    tech: ["github", "vscode", "python"],
    slides: {
      1: { diagram: "cicd-pipeline", tech: ["github", "vscode", "python"] },
      2: { diagram: "cicd-pipeline", tech: ["github", "vscode"] },
      3: { diagram: "web-stack",     tech: ["python", "typescript", "github"] },
      4: { diagram: "git-workflow",  tech: ["github", "vscode"] },
      5: { diagram: "cicd-pipeline", tech: ["github", "docker", "python"] },
      6: { diagram: "salary-progression", tech: ["python", "typescript"] },
    },
  },

  /* ── Ep 65 — Cloud Fundamentals ─────────────────────────────── */
  65: {
    tech: ["aws", "azure", "gcp"],
    slides: {
      1: { diagram: "cloud-providers", tech: ["aws", "azure", "gcp"] },
      2: { diagram: "cloud-providers", tech: ["aws"] },
      3: { diagram: "cloud-providers", tech: ["azure"] },
      4: { diagram: "cloud-providers", tech: ["gcp"] },
      5: { diagram: "zero-trust",      tech: ["aws", "azure", "linux"] },
      6: { diagram: "salary-progression", tech: ["aws", "azure", "gcp"] },
    },
  },

  /* ── Ep 66 — Docker & CI/CD ──────────────────────────────────── */
  66: {
    tech: ["docker", "github", "kubernetes"],
    slides: {
      1: { diagram: "docker-pipeline", tech: ["docker", "github"] },
      2: { diagram: "cicd-pipeline",   tech: ["github", "docker"] },
      3: { diagram: "cicd-pipeline",   tech: ["docker", "kubernetes"] },
      4: { diagram: "docker-pipeline", tech: ["docker", "github", "aws"] },
      5: { diagram: "web-stack",       tech: ["docker", "kubernetes", "aws"] },
      6: { diagram: "salary-progression", tech: ["docker", "kubernetes"] },
    },
  },

  /* ── Ep 67 — Cybersecurity Essentials ───────────────────────── */
  67: {
    tech: ["linux", "owasp", "github"],
    slides: {
      1: { diagram: "owasp-top10",  tech: ["linux", "owasp"] },
      2: { diagram: "owasp-top10",  tech: ["owasp", "nodejs"] },
      3: { diagram: "zero-trust",   tech: ["linux", "aws", "azure"] },
      4: { diagram: "zero-trust",   tech: ["docker", "kubernetes"] },
      5: { diagram: "cicd-pipeline",tech: ["github", "docker"] },
      6: { diagram: "salary-progression", tech: ["linux", "aws"] },
    },
  },

  /* ── Ep 68 — Data Science & AI Engineer Paths ───────────────── */
  68: {
    tech: ["python", "aws", "gcp"],
    slides: {
      1: { diagram: "ai-ml-paths",  tech: ["python"] },
      2: { diagram: "ai-ml-paths",  tech: ["python", "gcp"] },
      3: { diagram: "ai-ml-paths",  tech: ["python", "aws"] },
      4: { diagram: "web-stack",    tech: ["python", "fastapi", "postgresql"] },
      5: { diagram: "cloud-providers", tech: ["aws", "gcp", "azure"] },
      6: { diagram: "salary-progression", tech: ["python", "aws", "gcp"] },
    },
  },

  /* ── Ep 69 — IT Industry & Career Paths ─────────────────────── */
  69: {
    tech: ["python", "javascript", "azure"],
    slides: {
      1: { diagram: "it-career-tracks",   tech: ["python", "javascript", "azure"] },
      2: { diagram: "it-career-tracks",   tech: ["python", "javascript"] },
      3: { diagram: "salary-progression", tech: ["python", "typescript", "aws"] },
      4: { diagram: "salary-progression", tech: ["azure", "aws", "gcp"] },
      5: { diagram: "it-career-tracks",   tech: ["python", "javascript"] },
      6: { diagram: "salary-progression", tech: ["python", "aws", "azure"] },
    },
  },

  /* ── Ep 70 — Enterprise Platforms (SAP & Salesforce) ────────── */
  70: {
    tech: ["sap", "salesforce"],
    slides: {
      1: { diagram: "it-career-tracks",   tech: ["sap", "salesforce"] },
      2: { diagram: "salary-progression", tech: ["sap"] },
      3: { diagram: "salary-progression", tech: ["salesforce"] },
      4: { diagram: "web-stack",          tech: ["sap", "salesforce"] },
      5: { diagram: "salary-progression", tech: ["sap", "salesforce"] },
      6: { diagram: "salary-progression", tech: ["sap", "salesforce", "azure"] },
    },
  },

  /* ── Ep 71 — Resume, LinkedIn & Portfolio ────────────────────── */
  71: {
    tech: ["github", "vscode"],
    slides: {
      1: { diagram: "salary-progression", tech: ["github"] },
      2: { diagram: "it-career-tracks",   tech: ["python", "javascript"] },
      3: { diagram: "web-stack",          tech: ["react", "nextjs", "github"] },
      4: { diagram: "salary-progression", tech: ["python", "typescript", "aws"] },
      5: { diagram: "git-workflow",       tech: ["github", "vscode"] },
      6: { diagram: "salary-progression", tech: ["python", "aws", "azure"] },
    },
  },

  /* ── Ep 72 — Interview Preparation ──────────────────────────── */
  72: {
    tech: ["python", "javascript", "typescript"],
    slides: {
      1: { diagram: "it-career-tracks",   tech: ["python", "javascript"] },
      2: { diagram: "web-stack",          tech: ["python", "react", "nodejs"] },
      3: { diagram: "database-types",     tech: ["postgresql", "mongodb"] },
      4: { diagram: "salary-progression", tech: ["python", "aws", "azure"] },
      5: { diagram: "it-career-tracks",   tech: ["python", "typescript"] },
      6: { diagram: "salary-progression", tech: ["python", "aws", "gcp"] },
    },
  },

  /* ── Ep 73 — Freelancing, Communication & Personal Brand ─────── */
  73: {
    tech: ["python", "typescript", "aws"],
    slides: {
      1: { diagram: "it-career-tracks",   tech: ["python", "typescript", "aws"] },
      2: { diagram: "salary-progression", tech: ["python", "javascript"] },
      3: { diagram: "web-stack",          tech: ["react", "nextjs", "nodejs"] },
      4: { diagram: "salary-progression", tech: ["python", "aws", "gcp"] },
      5: { diagram: "it-career-tracks",   tech: ["python", "typescript"] },
      6: { diagram: "salary-progression", tech: ["python", "aws", "azure"] },
    },
  },

  /* ── Azure Cloud episodes (sample defaults) ──────────────────── */
  1:  { tech: ["azure"], slides: { 1: { diagram: "cloud-providers" } } },
  2:  { tech: ["azure", "linux"], slides: { 1: { diagram: "cloud-providers" } } },
  40: { tech: ["azure", "python"], slides: { 1: { diagram: "ai-ml-paths" } } },
};
