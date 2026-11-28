"use client";
/* Inline SVG educational diagrams — one per module topic */

export type DiagramId =
  | "http-flow"
  | "client-server"
  | "web-stack"
  | "rest-api"
  | "git-workflow"
  | "docker-pipeline"
  | "cloud-providers"
  | "owasp-top10"
  | "ai-ml-paths"
  | "it-career-tracks"
  | "salary-progression"
  | "python-vs-java"
  | "cicd-pipeline"
  | "zero-trust"
  | "database-types";

const H = "#f7f8f8";      // ink
const M = "#8a8f98";      // ink-subtle
const S = "#23252a";      // hairline
const BG = "#0f1011";     // surface-1
const BG2 = "#141516";    // surface-2

function Box({ x, y, w, h, fill = BG2, stroke = S, rx = 8, children }: {
  x: number; y: number; w: number; h: number;
  fill?: string; stroke?: string; rx?: number; children?: React.ReactNode;
}) {
  return <g><rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="1" rx={rx} />{children}</g>;
}

function Arrow({ x1, y1, x2, y2, color = M }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / len, uy = dy / len;
  const ax = x2 - ux * 10, ay = y2 - uy * 10;
  return (
    <g>
      <line x1={x1} y1={y1} x2={ax} y2={ay} stroke={color} strokeWidth="1.5" strokeDasharray="4 2" />
      <polygon
        points={`${x2},${y2} ${ax - uy * 4},${ay + ux * 4} ${ax + uy * 4},${ay - ux * 4}`}
        fill={color}
      />
    </g>
  );
}

function Label({ x, y, text, size = 11, fill = H, weight = "normal", anchor = "middle" }: {
  x: number; y: number; text: string; size?: number;
  fill?: string; weight?: string; anchor?: string;
}) {
  return (
    <text
      x={x} y={y}
      textAnchor={anchor as any}
      fontSize={size}
      fill={fill}
      fontWeight={weight}
      fontFamily="Inter, system-ui, sans-serif"
    >
      {text}
    </text>
  );
}

/* ── HTTP Request-Response Flow ─────────────────────────────── */
function HttpFlowDiagram() {
  return (
    <svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {/* Browser */}
      <Box x={10} y={70} w={120} h={80} fill="#1a1b2e" stroke="#3b82f6">
        <text x={70} y={94} textAnchor="middle" fontSize="22" fontFamily="system-ui">🌐</text>
        <Label x={70} y={114} text="Browser" size={11} fill="#93c5fd" weight="600" />
        <Label x={70} y={130} text="(Client)" size={9} fill={M} />
      </Box>

      {/* DNS */}
      <Box x={210} y={10} w={120} h={60} fill="#1c1a2e" stroke="#8b5cf6">
        <text x={270} y={33} textAnchor="middle" fontSize="18" fontFamily="system-ui">📖</text>
        <Label x={270} y={53} text="DNS Server" size={10} fill="#c4b5fd" weight="600" />
      </Box>

      {/* Server */}
      <Box x={420} y={70} w={120} h={80} fill="#0f2010" stroke="#10b981">
        <text x={480} y={94} textAnchor="middle" fontSize="22" fontFamily="system-ui">🖥</text>
        <Label x={480} y={114} text="Web Server" size={11} fill="#6ee7b7" weight="600" />
        <Label x={480} y={130} text="(Port 443)" size={9} fill={M} />
      </Box>

      {/* DNS lookup arrow */}
      <Arrow x1={130} y1={90} x2={210} y2={45} color="#8b5cf6" />
      <Box x={130} y={62} w={82} h={22} fill="#1c1a2e" stroke="#8b5cf6" rx={4}>
        <Label x={171} y={76} text="DNS Lookup" size={9} fill="#c4b5fd" />
      </Box>

      {/* DNS response */}
      <Arrow x1={210} y1={55} x2={130} y2={100} color="#8b5cf6" />
      <Box x={132} y={100} w={76} h={20} fill="#1c1a2e" stroke="#8b5cf6" rx={4}>
        <Label x={170} y={114} text="→ 142.250.x.x" size={8} fill="#c4b5fd" />
      </Box>

      {/* HTTP GET */}
      <Arrow x1={130} y1={105} x2={420} y2={105} color="#3b82f6" />
      <Box x={228} y={80} w={100} h={22} fill="#1a1b2e" stroke="#3b82f6" rx={4}>
        <Label x={278} y={94} text="GET /home HTTP/2" size={9} fill="#93c5fd" />
      </Box>

      {/* HTTP Response */}
      <Arrow x1={420} y1={125} x2={130} y2={125} color="#10b981" />
      <Box x={228} y={128} w={100} h={22} fill="#0f2010" stroke="#10b981" rx={4}>
        <Label x={278} y={142} text="200 OK + HTML/JSON" size={9} fill="#6ee7b7" />
      </Box>

      {/* HTTPS badge */}
      <Box x={225} y={160} w={110} h={24} fill="#16160f" stroke="#f59e0b" rx={12}>
        <text x={272} y={176} textAnchor="middle" fontSize="10" fill="#fbbf24" fontFamily="system-ui">🔒 HTTPS = HTTP + TLS</text>
      </Box>

      {/* Steps legend */}
      <Label x={10} y={200} text="① DNS Lookup  ② TCP Handshake  ③ HTTP Request  ④ Server Response  ⑤ Browser Renders" size={9} fill={M} anchor="start" />
    </svg>
  );
}

/* ── Client-Server Architecture ─────────────────────────────── */
function ClientServerDiagram() {
  const clients = [
    { icon: "📱", label: "Mobile App", y: 20 },
    { icon: "🌐", label: "Browser",    y: 90 },
    { icon: "💻", label: "Desktop App",y: 160 },
  ];
  return (
    <svg viewBox="0 0 580 240" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {/* Clients */}
      {clients.map(({ icon, label, y }, i) => (
        <Box key={i} x={10} y={y} w={120} h={58} fill="#1a1b2e" stroke="#3b82f6" rx={8}>
          <text x={70} y={y + 26} textAnchor="middle" fontSize="18" fontFamily="system-ui">{icon}</text>
          <Label x={70} y={y + 46} text={label} size={10} fill="#93c5fd" weight="600" />
        </Box>
      ))}

      {/* REST API layer */}
      <Box x={185} y={82} w={110} h={70} fill="#161620" stroke="#8b5cf6" rx={8}>
        <Label x={240} y={110} text="REST API" size={12} fill="#c4b5fd" weight="700" />
        <Label x={240} y={126} text="GET / POST" size={8.5} fill={M} />
        <Label x={240} y={140} text="PUT / DELETE" size={8.5} fill={M} />
      </Box>

      {/* Server */}
      <Box x={345} y={62} w={110} h={110} fill="#0f2010" stroke="#10b981" rx={8}>
        <text x={400} y={98} textAnchor="middle" fontSize="22" fontFamily="system-ui">🖥</text>
        <Label x={400} y={118} text="Application" size={11} fill="#6ee7b7" weight="600" />
        <Label x={400} y={134} text="Server" size={11} fill="#6ee7b7" weight="600" />
        <Label x={400} y={152} text="Logic + Auth" size={9} fill={M} />
      </Box>

      {/* Database */}
      <Box x={475} y={62} w={96} h={110} fill="#1a1200" stroke="#f59e0b" rx={8}>
        <text x={523} y={98} textAnchor="middle" fontSize="22" fontFamily="system-ui">🗄</text>
        <Label x={523} y={118} text="Database" size={11} fill="#fbbf24" weight="600" />
        <Label x={523} y={134} text="PostgreSQL" size={9} fill={M} />
        <Label x={523} y={150} text="MongoDB" size={9} fill={M} />
      </Box>

      {/* Client → REST API arrows */}
      {clients.map(({ y }, i) => (
        <Arrow key={i} x1={130} y1={y + 29} x2={185} y2={117} color="#3b82f6" />
      ))}

      {/* REST API → Server */}
      <Arrow x1={295} y1={117} x2={345} y2={117} color="#8b5cf6" />
      {/* JSON label */}
      <Box x={300} y={100} w={38} h={18} fill="#161620" stroke="#8b5cf6" rx={3}>
        <Label x={319} y={112} text="JSON" size={8} fill="#c4b5fd" />
      </Box>

      {/* Server ↔ Database */}
      <Arrow x1={455} y1={112} x2={475} y2={112} color="#10b981" />
      <Arrow x1={475} y1={124} x2={455} y2={124} color="#f59e0b" />

      {/* Footer */}
      <Label x={290} y={228} text="Request → REST API → Server logic → Database query → JSON Response" size={9} fill={M} />
    </svg>
  );
}

/* ── Python vs Java Syntax ──────────────────────────────────── */
function PythonVsJavaDiagram() {
  return (
    <svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {/* Python side */}
      <Box x={10} y={10} w={260} h={200} fill="#1a1f10" stroke="#3776ab">
        <Label x={140} y={34} text="🐍  Python" size={14} fill="#f7df1e" weight="700" />
        {[
          ["def greet(name):", 60],
          ['    return f"Hello {name}"', 78],
          ["", 90],
          ["# Lists are easy", 100],
          ["items = [1, 2, 3]", 118],
          ["for x in items:", 136],
          ["    print(x)", 154],
          ["", 165],
          ["✓ Reads like English", 182],
          ["✓ No semicolons", 196],
        ].map(([text, y], i) => (
          <text key={i} x={20} y={y as number} fontSize={i < 8 ? 11 : 10}
            fill={i < 8 ? "#a3e635" : "#6ee7b7"} fontFamily="JetBrains Mono, Consolas, monospace">
            {text}
          </text>
        ))}
      </Box>

      {/* Java side */}
      <Box x={290} y={10} w={260} h={200} fill="#1a1012" stroke="#f89820">
        <Label x={420} y={34} text="☕  Java" size={14} fill="#f89820" weight="700" />
        {[
          ["public class Greeter {", 60],
          ["  public String greet(", 78],
          ["    String name) {", 96],
          ['    return "Hello "+name;', 114],
          ["  }", 132],
          ["  // Array loop", 150],
          ["  int[] items = {1,2,3};", 168],
          ["}", 186],
        ].map(([text, y], i) => (
          <text key={i} x={300} y={y as number} fontSize={10}
            fill="#fbbf24" fontFamily="JetBrains Mono, Consolas, monospace">
            {text}
          </text>
        ))}
      </Box>

      {/* VS badge */}
      <Box x={254} y={95} w={32} h={30} fill="#23252a" stroke={S} rx={15}>
        <Label x={270} y={114} text="VS" size={11} fill={H} weight="700" />
      </Box>
    </svg>
  );
}

/* ── Git Branching Workflow ──────────────────────────────────── */
function GitWorkflowDiagram() {
  return (
    <svg viewBox="0 0 560 180" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {/* Main branch */}
      <line x1={30} y1={90} x2={530} y2={90} stroke="#10b981" strokeWidth="3" />
      <Label x={30} y={78} text="main" size={10} fill="#6ee7b7" weight="700" anchor="start" />

      {/* Commits on main */}
      {[80, 160, 320, 440, 530].map((x, i) => (
        <circle key={i} cx={x} cy={90} r={8} fill="#10b981" stroke="#0f1011" strokeWidth="2" />
      ))}
      <Label x={80} y={115} text="v1.0" size={9} fill={M} />
      <Label x={320} y={115} text="merge PR" size={9} fill={M} />
      <Label x={530} y={115} text="v1.1" size={9} fill={M} />

      {/* Feature branch */}
      <path d="M 160 90 Q 180 50 220 40" stroke="#3b82f6" strokeWidth="2" fill="none" />
      <line x1={220} y1={40} x2={280} y2={40} stroke="#3b82f6" strokeWidth="2" />
      <path d="M 280 40 Q 300 60 320 90" stroke="#3b82f6" strokeWidth="2" fill="none" />
      <Label x={250} y={30} text="feature/login" size={10} fill="#93c5fd" weight="600" />
      {[220, 260].map((x, i) => (
        <circle key={i} cx={x} cy={40} r={6} fill="#3b82f6" stroke="#0f1011" strokeWidth="2" />
      ))}

      {/* Hotfix branch */}
      <path d="M 440 90 Q 460 130 480 140" stroke="#ef4444" strokeWidth="2" fill="none" />
      <line x1={480} y1={140} x2={510} y2={140} stroke="#ef4444" strokeWidth="2" />
      <Label x={495} y={160} text="hotfix" size={10} fill="#f87171" weight="600" />
      <circle cx={510} cy={140} r={6} fill="#ef4444" stroke="#0f1011" strokeWidth="2" />

      {/* Legend */}
      <circle cx={30} cy={170} r={5} fill="#10b981" />
      <Label x={40} y={174} text="main" size={9} fill={M} anchor="start" />
      <circle cx={80} cy={170} r={5} fill="#3b82f6" />
      <Label x={90} y={174} text="feature branch" size={9} fill={M} anchor="start" />
      <circle cx={165} cy={170} r={5} fill="#ef4444" />
      <Label x={175} y={174} text="hotfix" size={9} fill={M} anchor="start" />
      <Label x={260} y={174} text="Rule: NEVER commit directly to main!" size={9} fill="#f59e0b" anchor="start" />
    </svg>
  );
}

/* ── CI/CD Pipeline ─────────────────────────────────────────── */
function CicdPipelineDiagram() {
  const stages = [
    { icon: "💻", label: "Code Push", color: "#3b82f6", x: 30 },
    { icon: "🧪", label: "Run Tests", color: "#8b5cf6", x: 130 },
    { icon: "🏗", label: "Build", color: "#f59e0b", x: 230 },
    { icon: "🐳", label: "Docker\nImage", color: "#2496ed", x: 330 },
    { icon: "🚀", label: "Deploy", color: "#10b981", x: 430 },
    { icon: "📊", label: "Monitor", color: "#ec4899", x: 530 },
  ];
  return (
    <svg viewBox="0 0 620 160" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {stages.map((s, i) => (
        <g key={i}>
          <Box x={s.x - 40} y={40} w={80} h={80} fill={BG2} stroke={s.color} rx={10}>
            <text x={s.x} y={70} textAnchor="middle" fontSize="22" fontFamily="system-ui">{s.icon}</text>
            <Label x={s.x} y={94} text={s.label.split("\n")[0]} size={9} fill={H} weight="600" />
            {s.label.includes("\n") && <Label x={s.x} y={106} text={s.label.split("\n")[1]} size={9} fill={H} weight="600" />}
          </Box>
          {i < stages.length - 1 && (
            <Arrow x1={s.x + 40} y1={80} x2={stages[i + 1].x - 40} y2={80} color={s.color} />
          )}
        </g>
      ))}

      {/* GitHub Actions badge */}
      <Box x={180} y={5} w={150} h={22} fill="#161620" stroke="#8b5cf6" rx={11}>
        <text x={255} y={19} textAnchor="middle" fontSize="10" fill="#c4b5fd" fontFamily="system-ui">⚡ Powered by GitHub Actions</text>
      </Box>

      {/* Fail fast label */}
      <Box x={90} y={128} w={120} h={20} fill="#2a1010" stroke="#ef4444" rx={4}>
        <Label x={150} y={141} text="✗ Tests fail → Stop pipeline" size={9} fill="#f87171" />
      </Box>
      <Box x={360} y={128} w={110} h={20} fill="#0f2010" stroke="#10b981" rx={4}>
        <Label x={415} y={141} text="✓ All pass → Deploy" size={9} fill="#6ee7b7" />
      </Box>
    </svg>
  );
}

/* ── Cloud Providers Comparison ─────────────────────────────── */
function CloudProvidersDiagram() {
  return (
    <svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {[
        { name: "AWS", share: "32%", icon: "☁", color: "#ff9900", x: 90, strengths: ["EC2, S3, Lambda", "Largest ecosystem", "DevOps tooling"] },
        { name: "Azure", share: "23%", icon: "⚡", color: "#0078d4", x: 280, strengths: ["Microsoft stack", "Hybrid cloud", "Enterprise IAM"] },
        { name: "GCP", share: "10%", icon: "🔵", color: "#4285f4", x: 470, strengths: ["BigQuery + AI", "Kubernetes (GKE)", "Data Analytics"] },
      ].map((p, i) => (
        <g key={i}>
          <Box x={p.x - 80} y={10} w={160} h={175} fill={BG2} stroke={p.color} rx={12}>
            <text x={p.x} y={42} textAnchor="middle" fontSize="24" fontFamily="system-ui">{p.icon}</text>
            <Label x={p.x} y={64} text={p.name} size={16} fill={H} weight="800" />
            <Box x={p.x - 30} y={70} w={60} h={20} fill={p.color + "25"} stroke={p.color + "60"} rx={10}>
              <Label x={p.x} y={83} text={p.share} size={10} fill={p.color} weight="700" />
            </Box>
            {p.strengths.map((s, j) => (
              <g key={j}>
                <circle cx={p.x - 55} cy={108 + j * 22} r={3} fill={p.color} />
                <Label x={p.x - 48} y={112 + j * 22} text={s} size={9} fill={M} anchor="start" />
              </g>
            ))}
          </Box>
        </g>
      ))}

      <Label x={280} y={196} text="India fresher salary: ₹5–9 LPA metro  ·  Senior architects: ₹35–80 LPA" size={9} fill={M} />
    </svg>
  );
}

/* ── OWASP Top 10 ───────────────────────────────────────────── */
function OwaspTop10Diagram() {
  const items = [
    { n: "A01", label: "Broken Access Control", color: "#ef4444" },
    { n: "A02", label: "Cryptographic Failures", color: "#f97316" },
    { n: "A03", label: "Injection (SQL/XSS)", color: "#f59e0b" },
    { n: "A04", label: "Insecure Design", color: "#84cc16" },
    { n: "A05", label: "Security Misconfiguration", color: "#10b981" },
    { n: "A06", label: "Vulnerable Components", color: "#06b6d4" },
    { n: "A07", label: "Auth & Session Failures", color: "#3b82f6" },
    { n: "A08", label: "Data Integrity Failures", color: "#6366f1" },
    { n: "A09", label: "Security Logging Gaps", color: "#8b5cf6" },
    { n: "A10", label: "SSRF", color: "#ec4899" },
  ];
  return (
    <svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      <Label x={280} y={18} text="OWASP Top 10 — 2021 Edition (Current 2026)" size={12} fill={H} weight="700" />
      {items.map((item, i) => {
        const col = i < 5 ? 0 : 1;
        const row = i % 5;
        const x = 20 + col * 280;
        const y = 30 + row * 38;
        return (
          <g key={i}>
            <Box x={x} y={y} w={260} h={30} fill={BG2} stroke={item.color + "60"} rx={6}>
              <Box x={x + 4} y={y + 5} w={34} h={20} fill={item.color + "20"} stroke={item.color + "40"} rx={4}>
                <Label x={x + 21} y={y + 18} text={item.n} size={9} fill={item.color} weight="700" />
              </Box>
              <Label x={x + 48} y={y + 19} text={item.label} size={10} fill={H} anchor="start" />
            </Box>
          </g>
        );
      })}
      <Label x={280} y={222} text="Fix: parameterized queries · HTTPS everywhere · input validation · Zero Trust" size={9} fill={M} />
    </svg>
  );
}

/* ── AI/ML Career Paths ──────────────────────────────────────── */
function AiMlPathsDiagram() {
  return (
    <svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {/* Foundation */}
      <Box x={180} y={10} w={200} h={40} fill="#1a1f10" stroke="#10b981" rx={8}>
        <Label x={280} y={34} text="🐍  Python Foundations" size={12} fill="#6ee7b7" weight="700" />
      </Box>
      <Arrow x1={280} y1={50} x2={280} y2={68} color={M} />

      {/* Pandas/NumPy */}
      <Box x={180} y={68} w={200} h={36} fill="#1a1f10" stroke="#10b981" rx={8}>
        <Label x={280} y={90} text="📊  Pandas + NumPy + SQL" size={11} fill="#6ee7b7" weight="600" />
      </Box>

      {/* Fork */}
      <line x1={280} y1={104} x2={280} y2={118} stroke={M} strokeWidth="1.5" />
      <line x1={110} y1={118} x2={450} y2={118} stroke={M} strokeWidth="1.5" />

      {[
        { x: 110, label: "Data Scientist", sub: "Analytics & ML models", color: "#3b82f6", salary: "₹6–22 LPA" },
        { x: 280, label: "ML Engineer", sub: "Train & serve models", color: "#8b5cf6", salary: "₹7–35 LPA" },
        { x: 450, label: "AI/LLM Engineer", sub: "LangChain · RAG · APIs", color: "#f59e0b", salary: "₹22–60 LPA" },
      ].map((track, i) => (
        <g key={i}>
          <line x1={track.x} y1={118} x2={track.x} y2={130} stroke={track.color} strokeWidth="1.5" />
          <Box x={track.x - 90} y={130} w={180} h={60} fill={BG2} stroke={track.color} rx={8}>
            <Label x={track.x} y={150} text={track.label} size={11} fill={H} weight="700" />
            <Label x={track.x} y={166} text={track.sub} size={9} fill={M} />
            <Box x={track.x - 36} y={172} w={72} h={16} fill={track.color + "20"} stroke={track.color + "40"} rx={8}>
              <Label x={track.x} y={183} text={track.salary} size={9} fill={track.color} weight="600" />
            </Box>
          </Box>
        </g>
      ))}

      <Label x={280} y={198} text="All paths need: PyTorch/TensorFlow · vector DBs · LangChain/LlamaIndex" size={9} fill={M} />
    </svg>
  );
}

/* ── IT Career Tracks ───────────────────────────────────────── */
function ItCareerTracksDiagram() {
  const tracks = [
    { icon: "🏢", name: "Service Companies", ex: "TCS · Infosys · Wipro", salary: "₹3.4–9 LPA entry", color: "#3b82f6", pros: "Job security, structured training", x: 80 },
    { icon: "🚀", name: "Product Companies", ex: "Zoho · Freshworks · Razorpay", salary: "₹8–20 LPA entry", color: "#10b981", pros: "Fast growth, ownership, impact", x: 290 },
    { icon: "⚡", name: "Big Tech India", ex: "Amazon · Google · Microsoft", salary: "₹18–50 LPA entry", color: "#f59e0b", pros: "Best pay, global teams, perks", x: 500 },
  ];
  return (
    <svg viewBox="0 0 580 190" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {tracks.map((t, i) => (
        <Box key={i} x={t.x - 70} y={10} w={140} h={170} fill={BG2} stroke={t.color} rx={12}>
          <text x={t.x} y={42} textAnchor="middle" fontSize="22" fontFamily="system-ui">{t.icon}</text>
          <Label x={t.x} y={62} text={t.name} size={10} fill={H} weight="700" />
          <Label x={t.x} y={78} text={t.ex} size={8} fill={M} />
          <Box x={t.x - 55} y={84} w={110} h={22} fill={t.color + "20"} stroke={t.color + "40"} rx={5}>
            <Label x={t.x} y={98} text={t.salary} size={9} fill={t.color} weight="600" />
          </Box>
          {t.pros.split(", ").map((p, j) => (
            <g key={j}>
              <circle cx={t.x - 48} cy={118 + j * 18} r={2.5} fill={t.color} />
              <Label x={t.x - 42} y={122 + j * 18} text={p} size={8} fill={M} anchor="start" />
            </g>
          ))}
          <Label x={t.x} y={175} text={i === 0 ? "Most openings" : i === 1 ? "Best growth" : "Best pay"} size={9} fill={t.color} weight="600" />
        </Box>
      ))}
    </svg>
  );
}

/* ── Salary Progression ─────────────────────────────────────── */
function SalaryProgressionDiagram() {
  const dataPoints = [
    { year: "Fresher", py: 5, js: 4.5, java: 3.5 },
    { year: "2 yrs", py: 10, js: 9, java: 7 },
    { year: "4 yrs", py: 20, js: 18, java: 14 },
    { year: "6 yrs", py: 32, js: 28, java: 22 },
    { year: "8 yrs", py: 50, js: 42, java: 35 },
  ];
  const maxLPA = 55;
  const chartH = 130, chartW = 460, left = 60, top = 20;

  const toXY = (i: number, lpa: number) => ({
    x: left + (i / (dataPoints.length - 1)) * chartW,
    y: top + chartH - (lpa / maxLPA) * chartH,
  });

  const makePolyline = (key: "py" | "js" | "java") =>
    dataPoints.map((d, i) => { const p = toXY(i, d[key]); return `${p.x},${p.y}`; }).join(" ");

  return (
    <svg viewBox="0 0 560 185" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {/* Y axis */}
      <line x1={left} y1={top} x2={left} y2={top + chartH} stroke={S} strokeWidth="1" />
      {[0, 10, 20, 30, 40, 50].map((v, i) => {
        const y = top + chartH - (v / maxLPA) * chartH;
        return (
          <g key={i}>
            <line x1={left - 4} y1={y} x2={left + chartW} y2={y} stroke={S} strokeWidth="0.5" strokeDasharray="3 3" />
            <Label x={left - 6} y={y + 4} text={`₹${v}L`} size={8} fill={M} anchor="end" />
          </g>
        );
      })}

      {/* X axis */}
      <line x1={left} y1={top + chartH} x2={left + chartW} y2={top + chartH} stroke={S} strokeWidth="1" />
      {dataPoints.map((d, i) => {
        const x = left + (i / (dataPoints.length - 1)) * chartW;
        return <Label key={i} x={x} y={top + chartH + 14} text={d.year} size={9} fill={M} />;
      })}

      {/* Lines */}
      <polyline points={makePolyline("py")} fill="none" stroke="#3776ab" strokeWidth="2.5" />
      <polyline points={makePolyline("js")} fill="none" stroke="#f7df1e" strokeWidth="2.5" />
      <polyline points={makePolyline("java")} fill="none" stroke="#f89820" strokeWidth="2.5" />

      {/* Dots */}
      {dataPoints.map((d, i) => {
        const py = toXY(i, d.py), js = toXY(i, d.js), java = toXY(i, d.java);
        return (
          <g key={i}>
            <circle cx={py.x} cy={py.y} r={4} fill="#3776ab" />
            <circle cx={js.x} cy={js.y} r={4} fill="#f7df1e" />
            <circle cx={java.x} cy={java.y} r={4} fill="#f89820" />
          </g>
        );
      })}

      {/* Legend */}
      {[["Python (AI/ML path)", "#3776ab"], ["JavaScript/TypeScript", "#f7df1e"], ["Java Enterprise", "#f89820"]].map(([label, color], i) => (
        <g key={i}>
          <line x1={left + i * 155} y1={170} x2={left + i * 155 + 20} y2={170} stroke={color} strokeWidth="2.5" />
          <Label x={left + i * 155 + 25} y={174} text={label as string} size={9} fill={M} anchor="start" />
        </g>
      ))}
    </svg>
  );
}

/* ── Database Types ─────────────────────────────────────────── */
function DatabaseTypesDiagram() {
  return (
    <svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {[
        { name: "Relational (SQL)", icon: "🗃", ex: "PostgreSQL · MySQL", use: "Structured data, ACID, joins", x: 90, color: "#3b82f6" },
        { name: "Document (NoSQL)", icon: "📄", ex: "MongoDB · Firestore", use: "Flexible schema, nested data", x: 280, color: "#10b981" },
        { name: "Cache / KV Store", icon: "⚡", ex: "Redis · Memcached", use: "Sessions, real-time, pub-sub", x: 470, color: "#f59e0b" },
      ].map((db, i) => (
        <Box key={i} x={db.x - 80} y={10} w={160} h={165} fill={BG2} stroke={db.color} rx={12}>
          <text x={db.x} y={42} textAnchor="middle" fontSize="22" fontFamily="system-ui">{db.icon}</text>
          <Label x={db.x} y={62} text={db.name} size={10} fill={H} weight="700" />
          <Label x={db.x} y={78} text={db.ex} size={9} fill={db.color} />
          <line x1={db.x - 65} y1={88} x2={db.x + 65} y2={88} stroke={S} strokeWidth="0.8" />
          <text x={db.x} y={103} textAnchor="middle" fontSize="9" fill={M} fontFamily="system-ui">Use when:</text>
          <Label x={db.x} y={120} text={db.use} size={8.5} fill={M} />
          {i === 0 && <Label x={db.x} y={148} text="+ pgvector for AI/RAG" size={8} fill="#6366f1" />}
          {i === 0 && <Label x={db.x} y={163} text="Prisma ORM → industry std" size={8} fill={M} />}
          {i === 1 && <Label x={db.x} y={148} text="MERN stack backbone" size={8} fill={db.color} />}
          {i === 2 && <Label x={db.x} y={148} text="O(1) reads/writes" size={8} fill={db.color} />}
        </Box>
      ))}
    </svg>
  );
}

/* ── REST API Endpoints ─────────────────────────────────────── */
function RestApiDiagram() {
  const endpoints = [
    { method: "GET", path: "/api/v1/users", desc: "List all users", color: "#3b82f6", status: "200 OK" },
    { method: "POST", path: "/api/v1/users", desc: "Create a user", color: "#10b981", status: "201 Created" },
    { method: "GET", path: "/api/v1/users/:id", desc: "Get one user", color: "#3b82f6", status: "200 OK" },
    { method: "PUT", path: "/api/v1/users/:id", desc: "Update a user", color: "#f59e0b", status: "200 OK" },
    { method: "DELETE", path: "/api/v1/users/:id", desc: "Delete a user", color: "#ef4444", status: "204 No Content" },
  ];
  return (
    <svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      <Label x={280} y={18} text="REST API — CRUD Operations" size={12} fill={H} weight="700" />
      {endpoints.map((ep, i) => (
        <Box key={i} x={10} y={26 + i * 32} w={540} h={28} fill={BG2} stroke={ep.color + "40"} rx={5}>
          <Box x={14} y={30 + i * 32} w={48} h={20} fill={ep.color + "20"} stroke={ep.color} rx={4}>
            <Label x={38} y={43 + i * 32} text={ep.method} size={9} fill={ep.color} weight="700" />
          </Box>
          <text x={72} y={43 + i * 32} fontSize="10" fill="#a3e635" fontFamily="JetBrains Mono, Consolas, monospace">{ep.path}</text>
          <Label x={280} y={43 + i * 32} text={ep.desc} size={10} fill={M} anchor="start" />
          <Box x={450} y={30 + i * 32} w={94} h={20} fill={ep.color + "15"} stroke={ep.color + "30"} rx={4}>
            <Label x={497} y={43 + i * 32} text={ep.status} size={8.5} fill={ep.color} />
          </Box>
        </Box>
      ))}
      <Label x={280} y={186} text="Always version your API: /api/v1/  ·  Use HTTPS  ·  Validate inputs with Zod/Pydantic" size={9} fill={M} />
    </svg>
  );
}

/* ── Zero Trust Security Model ──────────────────────────────── */
function ZeroTrustDiagram() {
  return (
    <svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      <Label x={280} y={18} text="Zero Trust Security Model — 'Never Trust, Always Verify'" size={11} fill={H} weight="700" />

      {/* Old perimeter model */}
      <Box x={10} y={30} w={250} h={150} fill="#2a1010" stroke="#ef4444" rx={10}>
        <Label x={135} y={52} text="❌ Old Model" size={11} fill="#f87171" weight="700" />
        <Label x={135} y={70} text="'Castle and Moat'" size={9} fill={M} />
        <Box x={30} y={80} w={210} h={85} fill="#1a0a0a" stroke="#ef4444" rx={8}>
          <Label x={135} y={102} text="Trusted internal network" size={9} fill="#f87171" />
          <Label x={135} y={120} text="→ Anyone inside can access all" size={9} fill={M} />
          <Label x={135} y={138} text="→ One breach = full compromise" size={9} fill="#ef4444" />
          <Label x={135} y={154} text="→ Insider threats ignored" size={9} fill={M} />
        </Box>
      </Box>

      {/* Arrow */}
      <text x={268} y={110} fontSize="20" fontFamily="system-ui">→</text>

      {/* Zero Trust */}
      <Box x={292} y={30} w={260} h={150} fill="#0f2010" stroke="#10b981" rx={10}>
        <Label x={422} y={52} text="✓ Zero Trust Model" size={11} fill="#6ee7b7" weight="700" />
        <Label x={422} y={70} text="NIST SP 800-207" size={9} fill={M} />
        {[
          ["Verify every request explicitly", "#6ee7b7"],
          ["Least privilege access always", "#6ee7b7"],
          ["Assume breach mentality", "#fbbf24"],
          ["MFA + device health checks", "#6ee7b7"],
          ["Encrypt all traffic (TLS)", "#6ee7b7"],
        ].map(([text, color], i) => (
          <g key={i}>
            <circle cx={310} cy={87 + i * 18} r={3} fill={color as string} />
            <Label x={317} y={91 + i * 18} text={text as string} size={9} fill={color as string} anchor="start" />
          </g>
        ))}
      </Box>

      <Label x={280} y={186} text="Tools: OWASP ASVS 5.0 · Snyk · Dependabot · Google Cybersecurity Certificate" size={9} fill={M} />
    </svg>
  );
}

/* ── Web Stack Layers ───────────────────────────────────────── */
function WebStackDiagram() {
  const layers = [
    { label: "Frontend", tech: "React + Next.js + TypeScript", color: "#61dafb", icon: "🎨" },
    { label: "API Layer", tech: "REST / GraphQL / tRPC", color: "#8b5cf6", icon: "🔗" },
    { label: "Backend", tech: "Node.js / FastAPI + Auth + Logic", color: "#10b981", icon: "⚙" },
    { label: "Database", tech: "PostgreSQL + Redis + pgvector", color: "#f59e0b", icon: "🗄" },
    { label: "Infrastructure", tech: "Vercel / Railway / Docker + CI/CD", color: "#ef4444", icon: "☁" },
  ];
  return (
    <svg viewBox="0 0 560 185" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl">
      {layers.map((layer, i) => (
        <g key={i}>
          <Box x={80} y={8 + i * 34} w={400} h={28} fill={BG2} stroke={layer.color + "50"} rx={6}>
            <Box x={84} y={12 + i * 34} w={70} h={20} fill={layer.color + "20"} stroke={layer.color + "40"} rx={4}>
              <Label x={119} y={25 + i * 34} text={layer.label} size={9} fill={layer.color} weight="700" />
            </Box>
            <text x={165} y={25 + i * 34} fontSize="13" fontFamily="system-ui">{layer.icon}</text>
            <Label x={185} y={25 + i * 34} text={layer.tech} size={10} fill={H} anchor="start" />
          </Box>
          {i < layers.length - 1 && (
            <text x={278} y={40 + i * 34} textAnchor="middle" fontSize="12" fill={M} fontFamily="system-ui">↕</text>
          )}
        </g>
      ))}
      <Label x={280} y={180} text="2026 default stack: TypeScript everywhere · PostgreSQL + Prisma · Vercel deploy" size={9} fill={M} />
    </svg>
  );
}

/* ── Map: diagramId → component ─────────────────────────────── */
const DIAGRAMS: Record<DiagramId, React.FC> = {
  "http-flow":          HttpFlowDiagram,
  "client-server":      ClientServerDiagram,
  "python-vs-java":     PythonVsJavaDiagram,
  "git-workflow":       GitWorkflowDiagram,
  "cicd-pipeline":      CicdPipelineDiagram,
  "cloud-providers":    CloudProvidersDiagram,
  "owasp-top10":        OwaspTop10Diagram,
  "ai-ml-paths":        AiMlPathsDiagram,
  "it-career-tracks":   ItCareerTracksDiagram,
  "salary-progression": SalaryProgressionDiagram,
  "database-types":     DatabaseTypesDiagram,
  "rest-api":           RestApiDiagram,
  "zero-trust":         ZeroTrustDiagram,
  "web-stack":          WebStackDiagram,
  "docker-pipeline":    CicdPipelineDiagram,
};

export function ModuleDiagram({ id, className = "" }: { id: DiagramId; className?: string }) {
  const Comp = DIAGRAMS[id];
  if (!Comp) return null;
  return (
    <div className={`diagram-wrap ${className}`}>
      <Comp />
    </div>
  );
}
