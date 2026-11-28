import type { DiagramId } from "@/components/ModuleDiagram";
import type { TechName } from "@/components/TechLogo";

export type SlideMeta = {
  diagram?: DiagramId;
  tech?: TechName[];
};

export type EpisodeMeta = {
  tech: TechName[];                      // default tech pills for every slide
  slides: Record<number, SlideMeta>;    // per-slide overrides (diagrams only on relevant slides)
};

/* Map episode id → per-slide visual meta
 * Rule: 1-2 diagrams per episode max, only on slides where the diagram directly illustrates the concept */
export const EPISODE_META: Record<number, EpisodeMeta> = {

  /* ── Ep 59 — IT Industry Intro + How the Internet Works ───── */
  59: {
    tech: ["python", "javascript", "linux"],
    slides: {
      3: { diagram: "it-career-tracks", tech: ["python", "javascript", "azure"] },
      4: { diagram: "http-flow",        tech: ["javascript", "linux"] },
      5: { diagram: "client-server",    tech: ["nodejs", "fastapi"] },
    },
  },

  /* ── Ep 60 — Python Programming Fundamentals ─────────────── */
  60: {
    tech: ["python", "javascript", "typescript"],
    slides: {
      3: { diagram: "python-vs-java", tech: ["python", "javascript"] },
      5: { diagram: "web-stack",      tech: ["python", "fastapi", "postgresql"] },
    },
  },

  /* ── Ep 61 — Web Development ────────────────────────────────── */
  61: {
    tech: ["react", "nextjs", "typescript", "tailwind"],
    slides: {
      2: { diagram: "web-stack", tech: ["react", "nextjs", "typescript"] },
      4: { diagram: "web-stack", tech: ["javascript", "react", "tailwind"] },
    },
  },

  /* ── Ep 62 — Backend & APIs ─────────────────────────────────── */
  62: {
    tech: ["nodejs", "fastapi", "postgresql"],
    slides: {
      2: { diagram: "rest-api",   tech: ["nodejs", "fastapi"] },
      4: { diagram: "zero-trust", tech: ["docker", "kubernetes"] },
    },
  },

  /* ── Ep 63 — Databases ───────────────────────────────────────── */
  63: {
    tech: ["postgresql", "mongodb", "redis"],
    slides: {
      2: { diagram: "database-types", tech: ["postgresql", "mongodb", "redis"] },
      4: { diagram: "database-types", tech: ["redis", "postgresql"] },
    },
  },

  /* ── Ep 64 — Git & GitHub ────────────────────────────────────── */
  64: {
    tech: ["git", "github"],
    slides: {
      2: { diagram: "git-workflow",  tech: ["git", "github"] },
      4: { diagram: "git-workflow",  tech: ["github", "docker"] },
    },
  },

  /* ── Ep 65 — AI-Augmented Development ───────────────────────── */
  65: {
    tech: ["github", "vscode", "python"],
    slides: {
      3: { diagram: "cicd-pipeline", tech: ["github", "vscode", "python"] },
    },
  },

  /* ── Ep 66 — Cloud Fundamentals ─────────────────────────────── */
  66: {
    tech: ["aws", "azure", "gcp"],
    slides: {
      2: { diagram: "cloud-providers", tech: ["aws", "azure", "gcp"] },
      3: { diagram: "cloud-providers", tech: ["azure"] },
    },
  },

  /* ── Ep 67 — DevOps & Docker ──────────────────────────────────  */
  67: {
    tech: ["docker", "github", "kubernetes"],
    slides: {
      2: { diagram: "docker-pipeline", tech: ["docker", "github"] },
      3: { diagram: "cicd-pipeline",   tech: ["docker", "kubernetes"] },
    },
  },

  /* ── Ep 68 — Cybersecurity Essentials ───────────────────────── */
  68: {
    tech: ["linux", "github"],
    slides: {
      2: { diagram: "owasp-top10", tech: ["linux"] },
      3: { diagram: "zero-trust",  tech: ["linux", "aws", "azure"] },
    },
  },

  /* ── Ep 69 — Data Science & AI Engineer Paths ───────────────── */
  69: {
    tech: ["python", "aws", "gcp"],
    slides: {
      2: { diagram: "ai-ml-paths", tech: ["python", "gcp"] },
      3: { diagram: "ai-ml-paths", tech: ["python", "aws"] },
    },
  },

  /* ── Ep 70 — IT Job Roles & Career Tracks ────────────────────── */
  70: {
    tech: ["python", "javascript", "azure"],
    slides: {
      2: { diagram: "it-career-tracks",   tech: ["python", "javascript"] },
      3: { diagram: "salary-progression", tech: ["python", "typescript", "aws"] },
    },
  },

  /* ── Ep 71 — Enterprise Platforms (SAP & Salesforce) ────────── */
  71: {
    tech: ["sap", "salesforce"],
    slides: {
      2: { diagram: "it-career-tracks", tech: ["sap", "salesforce"] },
    },
  },

  /* ── Ep 72 — Resume, LinkedIn & Portfolio ────────────────────── */
  72: {
    tech: ["github", "vscode"],
    slides: {
      3: { diagram: "salary-progression", tech: ["python", "typescript", "aws"] },
    },
  },

  /* ── Ep 74 — Forward Deployed Engineer (FDE) ────────────────── */
  74: {
    tech: ["python", "azure", "fastapi", "postgresql"],
    slides: {
      3: { diagram: "rest-api",    tech: ["python", "fastapi", "postgresql"] },
      5: { diagram: "it-career-tracks", tech: ["python", "azure", "aws"] },
    },
  },

  /* ── Ep 73 — Interview Prep + Freelancing ────────────────────── */
  73: {
    tech: ["python", "javascript", "typescript"],
    slides: {
      2: { diagram: "it-career-tracks",   tech: ["python", "javascript"] },
      4: { diagram: "salary-progression", tech: ["python", "aws", "gcp"] },
    },
  },

  /* ── Azure Cloud episodes ─────────────────────────────────────── */
  0:  { tech: ["azure"], slides: { 3: { diagram: "cloud-providers" }, 5: { diagram: "cloud-providers" } } },
  1:  { tech: ["azure"], slides: { 3: { diagram: "cloud-providers" }, 5: { diagram: "cloud-providers" } } },
  2:  { tech: ["azure", "linux"], slides: { 2: { diagram: "cloud-providers" }, 4: { diagram: "rest-api" } } },
  3:  { tech: ["azure", "linux"], slides: { 2: { diagram: "cloud-providers" }, 5: { diagram: "zero-trust" } } },
  4:  { tech: ["azure", "docker"], slides: { 2: { diagram: "docker-pipeline" }, 4: { diagram: "cicd-pipeline" } } },
  5:  { tech: ["azure", "nodejs"], slides: { 2: { diagram: "rest-api" }, 4: { diagram: "web-stack" } } },
  6:  { tech: ["azure", "postgresql"], slides: { 2: { diagram: "database-types" }, 4: { diagram: "rest-api" } } },
  7:  { tech: ["azure", "nodejs"], slides: { 2: { diagram: "web-stack" }, 5: { diagram: "rest-api" } } },
  8:  { tech: ["azure", "docker"], slides: { 2: { diagram: "docker-pipeline" }, 4: { diagram: "cicd-pipeline" } } },
  9:  { tech: ["azure", "kubernetes"], slides: { 2: { diagram: "docker-pipeline" }, 4: { diagram: "cicd-pipeline" } } },
  10: { tech: ["azure"], slides: { 2: { diagram: "zero-trust" }, 4: { diagram: "owasp-top10" } } },
  11: { tech: ["azure", "github"], slides: { 2: { diagram: "git-workflow" }, 4: { diagram: "cicd-pipeline" } } },
  12: { tech: ["azure", "github"], slides: { 2: { diagram: "cicd-pipeline" }, 4: { diagram: "git-workflow" } } },
  13: { tech: ["azure"], slides: { 2: { diagram: "cloud-providers" }, 4: { diagram: "zero-trust" } } },
  14: { tech: ["azure", "linux"], slides: { 2: { diagram: "cloud-providers" }, 5: { diagram: "cicd-pipeline" } } },
  15: { tech: ["azure"], slides: { 2: { diagram: "zero-trust" }, 5: { diagram: "cloud-providers" } } },
  16: { tech: ["azure", "postgresql"], slides: { 2: { diagram: "database-types" }, 4: { diagram: "rest-api" } } },
  17: { tech: ["azure", "docker", "kubernetes"], slides: { 2: { diagram: "docker-pipeline" }, 4: { diagram: "cicd-pipeline" } } },
  27: { tech: ["azure"], slides: { 2: { diagram: "cloud-providers" }, 5: { diagram: "zero-trust" } } },
  28: { tech: ["azure", "linux"], slides: { 2: { diagram: "cloud-providers" }, 4: { diagram: "cicd-pipeline" } } },
  29: { tech: ["azure"], slides: { 2: { diagram: "zero-trust" }, 4: { diagram: "owasp-top10" } } },
  30: { tech: ["azure", "github"], slides: { 2: { diagram: "git-workflow" }, 5: { diagram: "cicd-pipeline" } } },
  31: { tech: ["azure", "docker"], slides: { 2: { diagram: "docker-pipeline" }, 4: { diagram: "cicd-pipeline" } } },
  32: { tech: ["azure", "kubernetes"], slides: { 2: { diagram: "docker-pipeline" }, 4: { diagram: "zero-trust" } } },
  34: { tech: ["azure", "postgresql"], slides: { 2: { diagram: "database-types" }, 5: { diagram: "rest-api" } } },
  35: { tech: ["azure"], slides: { 2: { diagram: "cloud-providers" }, 4: { diagram: "web-stack" } } },
  36: { tech: ["azure", "nodejs", "fastapi"], slides: { 2: { diagram: "rest-api" }, 5: { diagram: "web-stack" } } },
  37: { tech: ["azure", "docker", "github"], slides: { 2: { diagram: "cicd-pipeline" }, 4: { diagram: "git-workflow" } } },
  38: { tech: ["azure"], slides: { 2: { diagram: "zero-trust" }, 4: { diagram: "cloud-providers" } } },
  39: { tech: ["azure", "linux"], slides: { 2: { diagram: "cloud-providers" }, 5: { diagram: "cicd-pipeline" } } },
  40: { tech: ["azure", "python"], slides: { 2: { diagram: "ai-ml-paths" }, 4: { diagram: "cloud-providers" } } },
  46: { tech: ["azure", "docker", "kubernetes"], slides: { 2: { diagram: "docker-pipeline" }, 5: { diagram: "cicd-pipeline" } } },
  47: { tech: ["azure", "github"], slides: { 2: { diagram: "cicd-pipeline" }, 4: { diagram: "git-workflow" } } },
  48: { tech: ["azure"], slides: { 2: { diagram: "zero-trust" }, 5: { diagram: "owasp-top10" } } },
  49: { tech: ["azure", "postgresql", "mongodb"], slides: { 2: { diagram: "database-types" }, 4: { diagram: "rest-api" } } },
  51: { tech: ["azure"], slides: { 2: { diagram: "cloud-providers" }, 5: { diagram: "zero-trust" } } },
  52: { tech: ["azure", "nodejs", "fastapi"], slides: { 2: { diagram: "rest-api" }, 4: { diagram: "web-stack" } } },
  53: { tech: ["azure", "docker"], slides: { 2: { diagram: "docker-pipeline" }, 4: { diagram: "cicd-pipeline" } } },
  54: { tech: ["azure", "linux"], slides: { 2: { diagram: "cloud-providers" }, 4: { diagram: "cicd-pipeline" } } },
  55: { tech: ["azure"], slides: { 2: { diagram: "zero-trust" }, 5: { diagram: "cloud-providers" } } },

  /* ── Azure AI episodes ────────────────────────────────────────── */
  18: { tech: ["azure", "python"], slides: { 3: { diagram: "cloud-providers", tech: ["azure", "python"] }, 5: { diagram: "ai-ml-paths" } } },
  19: { tech: ["azure", "python"], slides: { 3: { diagram: "rest-api",        tech: ["python", "azure"] }, 5: { diagram: "cloud-providers" } } },
  20: { tech: ["azure", "python"], slides: { 3: { diagram: "rest-api",        tech: ["azure", "python"] }, 5: { diagram: "web-stack" } } },
  21: { tech: ["azure", "python", "fastapi"], slides: { 3: { diagram: "rest-api" }, 5: { diagram: "cicd-pipeline" } } },
  22: { tech: ["azure", "python"], slides: { 3: { diagram: "rest-api",        tech: ["azure", "python"] }, 5: { diagram: "zero-trust" } } },
  23: { tech: ["azure", "python"], slides: { 3: { diagram: "client-server",   tech: ["azure", "python"] }, 5: { diagram: "rest-api" } } },
  24: { tech: ["azure", "python"], slides: { 3: { diagram: "rest-api",        tech: ["azure", "python"] }, 5: { diagram: "cloud-providers" } } },
  25: { tech: ["azure", "python", "typescript"], slides: { 3: { diagram: "rest-api" }, 5: { diagram: "web-stack" } } },
  26: { tech: ["azure", "python"], slides: { 3: { diagram: "rest-api",        tech: ["azure", "python"] }, 5: { diagram: "docker-pipeline" } } },
  33: { tech: ["azure", "python"], slides: { 3: { diagram: "ai-ml-paths",     tech: ["azure", "python"] }, 5: { diagram: "cloud-providers" } } },
  41: { tech: ["azure", "python"], slides: { 3: { diagram: "cloud-providers", tech: ["azure", "python"] }, 5: { diagram: "rest-api" } } },
  42: { tech: ["azure", "python"], slides: { 3: { diagram: "rest-api",        tech: ["azure", "python"] }, 5: { diagram: "cloud-providers" } } },
  43: { tech: ["azure", "python", "fastapi"], slides: { 3: { diagram: "rest-api" }, 5: { diagram: "ai-ml-paths" } } },
  44: { tech: ["azure", "python"], slides: { 3: { diagram: "owasp-top10",     tech: ["azure", "python"] }, 5: { diagram: "zero-trust" } } },
  45: { tech: ["azure", "python"], slides: { 3: { diagram: "database-types",  tech: ["azure", "python"] }, 5: { diagram: "cloud-providers" } } },
  50: { tech: ["azure", "python"], slides: { 3: { diagram: "ai-ml-paths",     tech: ["azure", "python"] }, 5: { diagram: "cloud-providers" } } },
  56: { tech: ["azure", "python"], slides: { 3: { diagram: "rest-api",        tech: ["azure", "python"] }, 5: { diagram: "cicd-pipeline" } } },
  57: { tech: ["azure", "python", "typescript"], slides: { 3: { diagram: "rest-api" }, 5: { diagram: "cloud-providers" } } },
  58: { tech: ["azure", "python"], slides: { 3: { diagram: "cloud-providers", tech: ["azure", "python"] }, 5: { diagram: "rest-api" } } },
};
