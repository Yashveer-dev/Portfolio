export interface CaseStudyPlate {
  id: 'openelis' | 'risk' | 'krishimitra' | 'college' | 'odin';
  plateRoman: string;
  code: string;
  title: string;
  role: string;
  year: string;
  domain?: string;
  href?: string;
  repoHref?: string;
  image?: string;
  alt?: string;
  headlineMetric: string;
  metricContext: string;
  thesis: string;
  problem: string;
  architecture: string;
  invariants: string[];
  outcome: string;
  stack: string[];
}

export const CASE_STUDY_PLATES: CaseStudyPlate[] = [
  {
    id: 'openelis',
    plateRoman: 'Project I',
    code: '01',
    title: 'OpenELIS Global (Open Source)',
    role: 'Java 21 / Spring MVC Contributor',
    year: '2026',
    domain: 'github.com/DIGI-UW/OpenELIS-Global-2',
    href: 'https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553',
    repoHref: 'https://github.com/DIGI-UW/OpenELIS-Global-2/issues/5552',
    headlineMetric: '8 / 8',
    metricContext: 'MockMvc & JUnit validator tests green',
    thesis:
      'Backend validation bug fixes and standalone MockMvc / Mockito unit test coverage in an open-source clinical laboratory system used across 25+ countries.',
    problem:
      'BatchTestReassignmentFormValidator dereferenced omitted optional JSON array keys and null payloads directly and left ClassCastException uncaught, causing HTTP 500 crashes instead of 400 validation errors on /rest/BatchTestReassignment.',
    architecture:
      'Refactored 9 duplicate array-validation loops into a null-safe shared validator pass aligned with BatchTestReassignmentRestController, guarded null jsonWad inputs, and caught ClassCastException alongside ParseException to reject malformed JSON payloads cleanly.',
    invariants: [
      'Eliminates unhandled NullPointerException across 8 optional analysis-status buckets',
      'Returns structured 400 Bad Request fieldErrors on non-object or mistyped JSON payloads',
      'Verified with 8 standalone MockMvc + Mockito unit tests and Spotless formatting',
    ],
    outcome:
      'Filed upstream issue #5552 and submitted surgical fix + regression test suite in PR #5553 targeting develop across the 4,447-class Java 21 / Spring codebase.',
    stack: ['Java 21', 'Spring MVC', 'Spring Validator', 'JUnit 4', 'Mockito', 'MockMvc'],
  },
  {
    id: 'risk',
    plateRoman: 'Project II',
    code: '02',
    title: 'Financial News NLP & Stress-Test Service',
    role: 'Backend & NLP Developer (S&P Global & CRISIL Finalist)',
    year: '2026',
    repoHref: 'https://github.com/Yashveer-dev/Financial-Risk-Engine',
    headlineMetric: 'Phase II',
    metricContext: 'Finalist out of 2,000+ teams',
    thesis:
      'Async FastAPI service ingesting live financial news feeds through ProsusAI/FinBERT to score sentiment and simulate portfolio drawdowns.',
    problem:
      'Manual risk spreadsheets lag behind live macro news events and provide inconsistent sentiment scoring across breaking headlines.',
    architecture:
      'Built an asynchronous FastAPI + Pydantic V2 pipeline pulling GDELT 2.0, Finnhub, NewsAPI, and RSS feeds, classifying sentiment polarity with ProsusAI/FinBERT, and running scenario shock calculations across a 5-asset portfolio model.',
    invariants: [
      'Schema-validated news ingestion across 4 external market data feeds',
      'Simulates mark-to-market drawdowns (-8.97% severe scenario) and PD shifts',
      'Served to both a Streamlit analytics view and a React/Three.js dashboard',
    ],
    outcome:
      'Reached the National Case Study Round (Phase II out of 2,000+ teams) in S&P Global and CRISIL Code to Connect 2026.',
    stack: ['Python', 'FastAPI', 'Pydantic V2', 'ProsusAI/FinBERT', 'React', 'TypeScript'],
  },
  {
    id: 'krishimitra',
    plateRoman: 'Project III',
    code: '03',
    title: 'Krishimitra & AgriMonitor',
    role: 'Backend & ML Developer (SIH & 1st Place V-TAPP)',
    year: '2026',
    repoHref: 'https://github.com/Yashveer-dev/Krishimitra',
    headlineMetric: '<2.0 s',
    metricContext: 'Local ONNX CPU inference (38 classes)',
    thesis:
      'Offline-capable bilingual crop disease classification and multi-sensor agricultural alert dashboards built for low-connectivity field use.',
    problem:
      'Cloud-only vision endpoints fail when rural mobile data drops, leaving users without plant disease diagnostics or threshold alerts.',
    architecture:
      'Exported an EfficientNet-B0 model to ONNX Runtime for sub-2-second local CPU inference across 38 plant disease classes with a rule-based fallback questionnaire, alongside a 5-channel MATLAB sensor alert dashboard.',
    invariants: [
      'Sub-2.0-second local ONNX Runtime CPU inference without internet access',
      'Bilingual English and Odia interface paired with weather and mandi REST APIs',
      '1st Place Winner at V-TAPP 2026 (VIT-AP) for 4-tier sensor threshold triage',
    ],
    outcome:
      'Won 1st Place at V-TAPP 2026 for Smart India AgriMonitor and shipped the full bilingual Krishimitra repository for Smart India Hackathon.',
    stack: ['Python', 'ONNX Runtime', 'EfficientNet-B0', 'FastAPI', 'React', 'MATLAB'],
  },
  {
    id: 'college',
    plateRoman: 'Project IV',
    code: '04',
    title: 'College Discovery Platform',
    role: 'Full-Stack Developer',
    year: '2026',
    domain: 'college-discovery-bice.vercel.app',
    href: 'https://college-discovery-bice.vercel.app/',
    repoHref: 'https://github.com/Yashveer-dev/college-discovery',
    image: '/captures/college.webp',
    alt: 'College Discovery university comparison web application',
    headlineMetric: 'REST + SQL',
    metricContext: 'Decoupled Express + PostgreSQL API',
    thesis:
      'Decoupled full-stack web application for filtering, comparing, and bookmarking Indian universities side by side.',
    problem:
      'Students comparing tuition fees, placement medians, and intake metrics normally bounce across dozens of unstructured brochure PDFs.',
    architecture:
      'Built a normalized PostgreSQL schema managed with Prisma ORM behind an Express REST API with stateless JWT authentication, consumed by a typed Next.js and Tailwind CSS frontend.',
    invariants: [
      'Normalized PostgreSQL + Prisma relational schema for multi-criteria filtering',
      'Stateless JWT authentication with CORS-scoped Express endpoints',
      'Persisted side-by-side comparison matrices across user sessions',
    ],
    outcome:
      'Deployed live across Vercel and Render with full TypeScript client-server type safety.',
    stack: ['TypeScript', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 'odin',
    plateRoman: 'Project V',
    code: '05',
    title: 'ODIN Systems (Personal Project)',
    role: 'Independent Student Project',
    year: '2026',
    domain: 'odinsystems.in',
    href: 'https://odinsystems.in',
    image: '/captures/odin.webp',
    alt: 'ODIN Systems WhatsApp booking and reminder web platform',
    headlineMetric: '30 min',
    metricContext: 'Server-side TTL cache with fallback',
    thesis:
      'WhatsApp booking, reminder, and cached LLM response web service built for small local businesses.',
    problem:
      'Direct uncached LLM calls on public web routes expose endpoints to quota exhaustion, slow timeouts, and malformed payloads.',
    architecture:
      'Built Next.js API routes protected by HMAC-SHA256 cookie signing, sliding-window IP rate limiting (HTTP 429), and Zod validation, wrapping Gemini API calls in a 30-minute TTL cache with a deterministic fallback response.',
    invariants: [
      '30-minute server TTL cache reducing redundant upstream LLM calls',
      'Deterministic fallback path when upstream inference times out',
      'HMAC-SHA256 session verification and sliding-window IP rate limiting',
    ],
    outcome:
      'Deployed live at odinsystems.in alongside a custom Node.js Model Context Protocol (MCP) tool server for queue automation.',
    stack: ['TypeScript', 'Next.js', 'Node.js MCP', 'Zod', 'HMAC-SHA256', 'Gemini API'],
  },
];

export const MANIFESTO_TOKENS: { word: string; accent?: boolean }[] = [
  { word: 'Good' },
  { word: 'software' },
  { word: 'handles' },
  { word: 'bad' },
  { word: 'input,' },
  { word: 'slow' },
  { word: 'upstream' },
  { word: 'APIs,' },
  { word: 'and' },
  { word: 'dropped' },
  { word: 'connections' },
  { word: 'cleanly.' },
  { word: 'I' },
  { word: 'focus' },
  { word: 'on' },
  { word: 'typed', accent: true },
  { word: 'backend', accent: true },
  { word: 'services,', accent: true },
  { word: 'clear' },
  { word: 'validation' },
  { word: 'boundaries,' },
  { word: 'and' },
  { word: 'automated', accent: true },
  { word: 'unit', accent: true },
  { word: 'tests', accent: true },
  { word: 'in' },
  { word: 'Java,' },
  { word: 'Python,' },
  { word: 'and' },
  { word: 'TypeScript.' },
];

export interface BookChapterMeta {
  id: string;
  roman: string;
  label: string;
}

export const BOOK_CHAPTERS: BookChapterMeta[] = [
  { id: 'cover', roman: 'I', label: 'Cover' },
  { id: 'thesis', roman: 'II', label: 'Approach' },
  { id: 'works', roman: 'III', label: 'Projects & PRs' },
  { id: 'lab', roman: 'IV', label: 'Technical notes' },
  { id: 'record', roman: 'V', label: 'Record & resumes' },
  { id: 'colophon', roman: 'VI', label: 'Contact' },
];

export interface StressAssetRow {
  assetClass: string;
  baselineM: number;
  stressedM: number;
  pdShiftBps: number;
}

export const BASEL_PORTFOLIO_ROWS: StressAssetRow[] = [
  { assetClass: 'Corporate wholesale loans', baselineM: 94.0, stressedM: 86.18, pdShiftBps: 185 },
  { assetClass: 'Sovereign & agency debt', baselineM: 68.5, stressedM: 65.21, pdShiftBps: 62 },
  { assetClass: 'Cross-currency derivatives', baselineM: 46.0, stressedM: 40.48, pdShiftBps: 240 },
  { assetClass: 'Commercial real estate', baselineM: 42.0, stressedM: 36.96, pdShiftBps: 295 },
  { assetClass: 'High-yield credit notes', baselineM: 28.0, stressedM: 24.69, pdShiftBps: 310 },
];

export interface KernelTargetSpec {
  id: 'cuda' | 'rocm' | 'wgsl' | 'cpp20';
  label: string;
  target: string;
  focus: string;
  invariant: string;
  code: string;
}

export const KERNEL_SPECS: KernelTargetSpec[] = [
  {
    id: 'cuda',
    label: 'CUDA (Study)',
    target: 'Shared-memory tiled SGEMM practice kernel',
    focus: 'Exploring 2D shared-memory tiling and stride padding to reduce bank conflicts in matrix multiplication.',
    invariant: 'Checked against FP64 CPU reference (< 1e-5 relative error)',
    code: `__shared__ float tileA[BM][BK + 4]; // +4 stride pad avoids bank conflicts
float4 vec = reinterpret_cast<const float4*>(&A[row * K + col])[0];
// Thread-tile accumulation before global C writeback`,
  },
  {
    id: 'rocm',
    label: 'ROCm HIP (Study)',
    target: 'Wavefront online softmax practice kernel',
    focus: 'Studying single-pass running maximum and normalization across wavefront reductions.',
    invariant: 'AMD Certified ROCm Associate coursework',
    code: `float local_max = warp_reduce_max(val);
float norm = __expf(val - local_max);
float denom = warp_reduce_sum(norm);
out[idx] = norm * __frcp_rn(denom);`,
  },
  {
    id: 'wgsl',
    label: 'WebGPU WGSL',
    target: 'Workgroup reduction compute shader',
    focus: 'Practice compute shader using explicit workgroup barriers on storage buffers.',
    invariant: '16x16 workgroup tile layout',
    code: `@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  workgroupBarrier();
  outBuf[gid.y * N + gid.x] = acc;
}`,
  },
  {
    id: 'cpp20',
    label: 'C++20 RAII',
    target: 'Scoped device buffer wrapper',
    focus: 'Simple move-only RAII wrapper ensuring device allocations free cleanly on scope exit.',
    invariant: 'Deterministic cleanup on scope exit',
    code: `template <typename T>
class DeviceSpan {
  T* ptr_ = nullptr;
public:
  ~DeviceSpan() noexcept { if (ptr_) gpuFree(ptr_); }
};`,
  },
];

export interface ResumeTrack {
  code: string;
  title: string;
  focus: string;
  href: string;
  keywords: string;
}

export const RESUME_TRACKS: ResumeTrack[] = [
  {
    code: '02',
    title: 'Backend Software Engineer (Primary)',
    focus: 'Java 21, Spring MVC, OpenELIS Global PR #5553, Python/FastAPI, PostgreSQL, JUnit & Mockito',
    href: '/resumes/02_Yashveer_Shukla_Backend_SWE.pdf',
    keywords: 'backend swe java spring postgresql junit mockito openelis resume pdf',
  },
  {
    code: '01',
    title: 'Applied AI & Backend Engineer',
    focus: 'Python, FastAPI, Gemini tool-calling, Node.js MCP, FinBERT NLP, local ONNX Runtime',
    href: '/resumes/01_Yashveer_Shukla_Applied_AI_Engineer.pdf',
    keywords: 'applied ai llm mcp fastapi finbert onnx resume pdf',
  },
  {
    code: '03',
    title: 'Full-Stack Software Engineer',
    focus: 'TypeScript, Next.js, React, Express, PostgreSQL, Prisma ORM, REST APIs',
    href: '/resumes/03_Yashveer_Shukla_FullStack_Product_Engineer.pdf',
    keywords: 'fullstack engineer nextjs typescript react prisma postgresql resume pdf',
  },
  {
    code: '04',
    title: 'FinTech Backend & Quantitative Engineer',
    focus: 'S&P Global & CRISIL 2026 Phase II Finalist, FinBERT news pipeline, portfolio stress simulation, Java/Spring',
    href: '/resumes/04_Yashveer_Shukla_FinTech_AI_Risk_Engineer.pdf',
    keywords: 'fintech risk s&p crisil finbert java python resume pdf',
  },
  {
    code: '05',
    title: 'ML Systems & Edge Inference',
    focus: 'Local ONNX Runtime (<2s CPU vision), multi-sensor telemetry, AMD Certified ROCm Associate',
    href: '/resumes/05_Yashveer_Shukla_ML_Systems_Edge_Engineer.pdf',
    keywords: 'ml systems edge onnx rocm telemetry resume pdf',
  },
];

export interface CredentialRow {
  year: string;
  title: string;
  detail: string;
}

export const VERIFIED_CREDENTIALS: CredentialRow[] = [
  {
    year: '2026',
    title: 'Open-Source Contributor, OpenELIS Global (Issue #5552 & PR #5553)',
    detail: 'Submitted Java 21 & Spring MVC backend validator fixes and 8 standalone MockMvc / Mockito unit tests targeting develop.',
  },
  {
    year: '2026',
    title: 'Phase II Finalist (Case Study Round), S&P Global & CRISIL Code to Connect',
    detail: 'Built async FastAPI + ProsusAI/FinBERT financial news sentiment and portfolio stress-testing service.',
  },
  {
    year: '2026',
    title: '1st Place, Smart India AgriMonitor Hackathon at V-TAPP (VIT-AP)',
    detail: 'Built 5-channel agricultural sensor telemetry and 4-tier threshold alert dashboard in MATLAB.',
  },
  {
    year: '2026',
    title: 'Independent Student Project — ODIN Systems (odinsystems.in)',
    detail: 'Built WhatsApp booking/reminder webhooks, HMAC-SHA256 auth, and TTL-cached LLM API routes.',
  },
  {
    year: '2025',
    title: 'Backend Developer Intern, PreneurX (Jun 2025 – Jul 2025)',
    detail: 'Developed server-side REST endpoints integrated with React.js and assisted with cloud deployment.',
  },
  {
    year: '2024 – 2028',
    title: '3rd-Year B.Tech Computer Science Student, VIT-AP University',
    detail: 'AWS Academy Cloud Developing, Oracle Agentic AI Foundations Associate, AMD Certified ROCm Associate.',
  },
];

export interface ExternalEndpoint {
  label: string;
  note: string;
  href: string;
  category: 'venture' | 'repo' | 'resume' | 'profile';
  keywords: string;
}

export const VERIFIED_ENDPOINTS: ExternalEndpoint[] = [
  { label: 'OpenELIS Global PR #5553', note: 'github.com/DIGI-UW/OpenELIS-Global-2/pull/5553', href: 'https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553', category: 'repo', keywords: 'java 21 spring mvc validator mockmvc junit open source' },
  { label: 'Financial Risk Engine repo', note: 'github.com/Yashveer-dev/Financial-Risk-Engine', href: 'https://github.com/Yashveer-dev/Financial-Risk-Engine', category: 'repo', keywords: 'finbert nlp fastapi s&p crisil stress' },
  { label: 'Krishimitra repo', note: 'github.com/Yashveer-dev/Krishimitra', href: 'https://github.com/Yashveer-dev/Krishimitra', category: 'repo', keywords: 'onnx xgboost sih odia edge ml' },
  { label: 'College Discovery repo', note: 'github.com/Yashveer-dev/college-discovery', href: 'https://github.com/Yashveer-dev/college-discovery', category: 'repo', keywords: 'nextjs prisma neon postgresql express jwt' },
  { label: 'Smart India AgriMonitor repo', note: 'github.com/Yashveer-dev/agrimonitor', href: 'https://github.com/Yashveer-dev/agrimonitor', category: 'repo', keywords: 'matlab vtapp winner sensor telemetry' },
  { label: 'AeroPulse repo', note: 'github.com/Yashveer-dev/AeroPulse', href: 'https://github.com/Yashveer-dev/AeroPulse', category: 'repo', keywords: 'react typescript threejs open-meteo' },
  { label: 'College Discovery live', note: 'college-discovery-bice.vercel.app', href: 'https://college-discovery-bice.vercel.app/', category: 'venture', keywords: 'nextjs prisma postgresql app' },
  { label: 'ODIN Systems live', note: 'odinsystems.in', href: 'https://odinsystems.in', category: 'venture', keywords: 'whatsapp webhooks mcp gemini hmac cache' },
  ...RESUME_TRACKS.map((r) => ({
    label: `Resume ${r.code}: ${r.title}`,
    note: '1-page ATS PDF',
    href: r.href,
    category: 'resume' as const,
    keywords: r.keywords,
  })),
  { label: 'GitHub profile', note: '@Yashveer-dev', href: 'https://github.com/Yashveer-dev', category: 'profile', keywords: 'code repositories commits' },
  { label: 'LinkedIn profile', note: 'in/yashveer-dev', href: 'https://www.linkedin.com/in/yashveer-dev/', category: 'profile', keywords: 'network profile career' },
  { label: 'Machine-readable index', note: '/llms.txt', href: '/llms.txt', category: 'profile', keywords: 'llms machine readable text markdown' },
];

export const CONTACT_EMAIL = 'yashveer.shukla.2006@gmail.com';
export const STUDIO_EMAIL = 'desk@odinsystems.in';
export const CONTACT_PHONE = '+91 7398201362';
