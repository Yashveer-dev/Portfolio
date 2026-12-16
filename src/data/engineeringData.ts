export interface CaseStudyPlate {
  id: 'vision' | 'odin' | 'risk' | 'aeropulse' | 'krishimitra';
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
    id: 'odin',
    plateRoman: 'Plate I',
    code: '01',
    title: 'ODIN Systems',
    role: 'Founder & Lead Systems Engineer',
    year: '2026',
    domain: 'odinsystems.in',
    href: 'https://odinsystems.in',
    image: '/captures/odin.webp',
    alt: 'Live capture of ODIN Systems B2B WhatsApp retention automation platform',
    headlineMetric: '100%',
    metricContext: 'Webhook failover availability',
    thesis:
      'Production WhatsApp retention and MCP tool infrastructure for clinics, gyms, and salons that never drops a customer webhook when upstream LLMs stall.',
    problem:
      'Local service businesses lose recurring members quietly when missed-visit check-ins depend on manual registers or fragile single-provider LLM wrappers that time out under burst traffic.',
    architecture:
      'Engineered a Next.js 15 and TypeScript backend fronted by constant-time HMAC-SHA256 verification and sliding-window IP rate limiting, routing tool calls through a custom Node.js Model Context Protocol server into a 30-minute Gemini TTL cache with calibrated deterministic fallbacks.',
    invariants: [
      '18 ms p50 response on warm 30-minute server TTL cache hits',
      '4 ms deterministic fallback path when upstream inference returns 504',
      'Constant-time HMAC-SHA256 session and webhook signature validation',
    ],
    outcome:
      'Zero dropped webhooks across production clinic, gym, and salon workflows, paired with a zero-prefill business revenue leakage calculator live at odinsystems.in.',
    stack: ['Next.js 15', 'TypeScript', 'Node.js MCP', 'Gemini API', 'Zod', 'HMAC-SHA256'],
  },
  {
    id: 'vision',
    plateRoman: 'Plate II',
    code: '02',
    title: 'VISION Studios',
    role: 'Founder & Design Engineer',
    year: '2026',
    domain: 'studio.odinsystems.in',
    href: 'https://studio.odinsystems.in',
    image: '/captures/studio.webp',
    alt: 'Live capture of VISION Studios interactive flagship architecture showcase',
    headlineMetric: '16',
    metricContext: 'Civic & commercial prototypes shipped',
    thesis:
      'Bespoke interactive web architecture, WCAG 2.2 AA municipal and regulatory prototypes, and 60fps walkthrough films delivered on a sub-100KB image budget.',
    problem:
      'High-trust practices and civic institutions are stuck on bloated WordPress templates that fail mobile accessibility audits, leak mobile bookings, and bury core user actions.',
    architecture:
      'Built a modular high-craft design engineering system combining 60fps spring micro-interactions, interactive direct-booking and BOQ scope calculators, LocalBusiness JSON-LD schema, and strict WebP asset compression.',
    invariants: [
      '16 formal institutional RFP prototypes delivered across US, Canada, and UK',
      '0px horizontal mobile overflow across 390px viewports',
      'Sub-100KB WebP visual budget per plate for sub-second mobile paint',
    ],
    outcome:
      'Active across 16 institutional evaluations and international commercial previews spanning medical aesthetics, interior fit-out practices, and boutique hospitality.',
    stack: ['Next.js', 'TypeScript', 'Motion 60fps', 'WCAG 2.2 AA', 'JSON-LD GEO'],
  },
  {
    id: 'risk',
    plateRoman: 'Plate III',
    code: '03',
    title: 'Basel III Wholesale Risk Engine',
    role: 'Lead Architect (S&P Global & CRISIL Finalist)',
    year: '2026',
    repoHref: 'https://github.com/Yashveer-dev/Financial-Risk-Engine',
    headlineMetric: '$278.5M',
    metricContext: 'Wholesale EAD stress-tested live',
    thesis:
      'Real-time financial NLP and Basel III capital shock engine streaming four global market news wires into a Three.js 3D WebGL RiskGlobe.',
    problem:
      'Static quarterly risk spreadsheets fail to capture intraday macro contagion across sovereign debt, corporate wholesale loans, and cross-currency derivatives when geopolitical shocks hit.',
    architecture:
      'Built an asynchronous FastAPI ingestion pipeline scoring GDELT 2.0, Finnhub, NewsAPI, and RSS feeds through ProsusAI/FinBERT sentiment inference to drive dynamic PD basis-point shifts across a five-asset $278.5M wholesale portfolio.',
    invariants: [
      'Models -8.97% mark-to-market valuation shock ($278.50M to $253.52M)',
      'Async FastAPI worker pool with TTL caching to prevent NLP inference stalls',
      'Interactive Three.js WebGL RiskGlobe visualizing regional contagion vectors',
    ],
    outcome:
      'Selected as a National Phase II Finalist among more than 2,000 competing engineering teams in S&P Global and CRISIL Code to Connect 2026.',
    stack: ['Python', 'FastAPI', 'ProsusAI/FinBERT', 'Three.js WebGL', 'Basel III'],
  },
  {
    id: 'aeropulse',
    plateRoman: 'Plate IV',
    code: '04',
    title: 'AeroPulse Observatory',
    role: 'Creator & Graphics Engineer',
    year: '2026',
    domain: 'aero-pulse-one.vercel.app',
    href: 'https://aero-pulse-one.vercel.app',
    repoHref: 'https://github.com/Yashveer-dev/AeroPulse',
    image: '/captures/aeropulse.webp',
    alt: 'Live capture of AeroPulse Observatory horological 3D WebGL telemetry dial and globe',
    headlineMetric: '1,500',
    metricContext: 'Geodesic WebGL telemetry nodes',
    thesis:
      'Horological 3D WebGL atmospheric observatory translating multi-pollutant chemical feeds into pulmonary load advisories and indoor HEPA physics.',
    problem:
      'Standard AQI dashboards dump raw microgram numbers without showing hourly dispersion windows, cigarette-equivalent pulmonary load, or actionable filtration timing.',
    architecture:
      'Designed a 5-act Three.js and GSAP telemetry instrument streaming live Open-Meteo PM2.5, NO2, O3, SO2, and CO vectors onto a 1,500-node geodesic globe with a 2D HEPA particle chamber and Gemini 2.5 synthesis.',
    invariants: [
      'Real-time multi-chemical telemetry across global city stations via Cmd+K',
      'Horological tourbillon SVG/WebGL dial synchronized with wind dispersion',
      '60fps GPU-composited particle filtration simulation',
    ],
    outcome:
      'Shipped live at aero-pulse-one.vercel.app as a reference specimen in horological data visualization and environmental telemetry.',
    stack: ['Three.js', 'WebGL', 'GSAP', 'Open-Meteo API', 'Gemini 2.5'],
  },
  {
    id: 'krishimitra',
    plateRoman: 'Plate V',
    code: '05',
    title: 'KrishimitraAI & AgriMonitor',
    role: 'ML Systems Lead (SIH & 1st Place V-TAPP)',
    year: '2026',
    repoHref: 'https://github.com/Yashveer-dev/Krishimitra',
    headlineMetric: '<2.0 s',
    metricContext: 'Offline ONNX inference across 38 classes',
    thesis:
      'Offline-first bilingual edge vision and multi-sensor hazard triage built for low-connectivity agricultural districts.',
    problem:
      'Cloud-only crop pathology models fail in rural districts where mobile data drops in the field and farmers need sub-2-second bilingual diagnostics in English and Odia.',
    architecture:
      'Quantized and deployed an EfficientNet-B0 vision pipeline on local ONNX Runtime across 38 crop pathologies, paired with a 65/35 XGBoost-Random Forest yield ensemble covering 30 Odisha districts and a 5-channel MATLAB sensor hazard engine.',
    invariants: [
      'Sub-2.0-second local ONNX Runtime inference without internet connectivity',
      'Covers agronomic profiles across 30 Odisha districts (4.2M households)',
      '1st Place Winner at V-TAPP 2026 International Tech-Fest for 4-tier sensor triage',
    ],
    outcome:
      'Won 1st Place at V-TAPP 2026 (VIT) for Smart India AgriMonitor and shipped full bilingual SIH25076 architecture on GitHub.',
    stack: ['ONNX Runtime', 'EfficientNet-B0', 'XGBoost', 'MATLAB', 'Python'],
  },
];

export const MANIFESTO_TOKENS: { word: string; accent?: boolean }[] = [
  { word: 'Most' },
  { word: 'software' },
  { word: 'demos' },
  { word: 'collapse' },
  { word: 'the' },
  { word: 'moment' },
  { word: 'an' },
  { word: 'upstream' },
  { word: 'model' },
  { word: 'stalls,' },
  { word: 'a' },
  { word: 'market' },
  { word: 'wire' },
  { word: 'spikes,' },
  { word: 'or' },
  { word: 'connectivity' },
  { word: 'drops.' },
  { word: 'I' },
  { word: 'build' },
  { word: 'deterministic', accent: true },
  { word: 'AI', accent: true },
  { word: 'backends,', accent: true },
  { word: 'wholesale' },
  { word: 'risk' },
  { word: 'ledgers,' },
  { word: 'and' },
  { word: 'GPU' },
  { word: 'compute' },
  { word: 'kernels' },
  { word: 'that' },
  { word: 'hold', accent: true },
  { word: 'their', accent: true },
  { word: 'invariants', accent: true },
  { word: 'under' },
  { word: 'real' },
  { word: 'load.' },
];

export interface BookChapterMeta {
  id: string;
  roman: string;
  label: string;
}

export const BOOK_CHAPTERS: BookChapterMeta[] = [
  { id: 'cover', roman: 'I', label: 'Cover' },
  { id: 'thesis', roman: 'II', label: 'Thesis' },
  { id: 'works', roman: 'III', label: 'Selected works' },
  { id: 'lab', roman: 'IV', label: 'Proof appendix' },
  { id: 'record', roman: 'V', label: 'Record & resumes' },
  { id: 'colophon', roman: 'VI', label: 'Colophon' },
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
    label: 'NVIDIA CUDA',
    target: 'SM86+ shared-memory tiled SGEMM',
    focus: 'Vectorized float4 global loads into padded 2D shared-memory tiles eliminating 32-way bank conflicts.',
    invariant: 'FP64 reference harness < 1e-5 relative error',
    code: `__shared__ float tileA[BM][BK + 4]; // +4 stride pad clears bank conflicts
float4 vec = reinterpret_cast<const float4*>(&A[row * K + col])[0];
// Warp-level register accumulation before coalesced C writeback`,
  },
  {
    id: 'rocm',
    label: 'AMD ROCm HIP',
    target: 'CDNA / RDNA LDS wavefront-64 online softmax',
    focus: 'Single-pass online softmax fusing running maximum and exponential normalization across wavefront shuffles.',
    invariant: 'AMD Certified ROCm Associate & Level 6 verified workflow',
    code: `float local_max = warp_reduce_max(val);
float norm = __expf(val - local_max);
float denom = warp_reduce_sum(norm);
out[idx] = norm * __frcp_rn(denom);`,
  },
  {
    id: 'wgsl',
    label: 'WebGPU WGSL',
    target: 'Portable Dawn and browser compute pipeline',
    focus: 'Workgroup-tiled matrix reduction with explicit storage buffer barriers for zero-install client execution.',
    invariant: '16x16 workgroup tile parity with native HIP',
    code: `@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  workgroupBarrier();
  outBuf[gid.y * N + gid.x] = acc;
}`,
  },
  {
    id: 'cpp20',
    label: 'C++20 host',
    target: 'RAII device buffers and multi-stream async I/O',
    focus: 'Move-only typed device memory wrappers overlapping host-to-device transfers with compute stream dispatch.',
    invariant: 'Zero raw device memory leaks across exception paths',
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
    code: '01',
    title: 'Applied AI & Agentic Systems Engineer',
    focus: 'Production LLM pipelines, Node.js MCP servers, FastAPI, FinBERT NLP, offline ONNX Runtime',
    href: '/resumes/01_Yashveer_Shukla_Applied_AI_Engineer.pdf',
    keywords: 'applied ai llm agentic mcp fastapi finbert onnx resume pdf',
  },
  {
    code: '02',
    title: 'Backend & Distributed Systems SWE',
    focus: 'Java Spring Boot, PostgreSQL ACID row-locking, Redis read-aside cache (-45% p95), Docker, JWT RBAC',
    href: '/resumes/02_Yashveer_Shukla_Backend_SWE.pdf',
    keywords: 'backend swe java spring boot postgresql redis docker resume pdf',
  },
  {
    code: '03',
    title: 'Full-Stack Product Engineer',
    focus: 'Next.js 15, TypeScript, Prisma, 60fps interactive product surfaces, end-to-end SaaS at ODIN Systems',
    href: '/resumes/03_Yashveer_Shukla_FullStack_Product_Engineer.pdf',
    keywords: 'fullstack product engineer nextjs typescript react prisma resume pdf',
  },
  {
    code: '04',
    title: 'FinTech & Quantitative AI Risk Engineer',
    focus: 'S&P Global & CRISIL 2026 National Finalist, $278.5M Basel III portfolio stress-tester, FinBERT wires',
    href: '/resumes/04_Yashveer_Shukla_FinTech_AI_Risk_Engineer.pdf',
    keywords: 'fintech quant risk basel crisil s&p finbert resume pdf',
  },
  {
    code: '05',
    title: 'ML Systems, Edge Inference & GPU Compute',
    focus: 'AMD ROCm Associate (Top 0.4% globally), HIP/CUDA kernel study, <2s offline ONNX, MATLAB telemetry',
    href: '/resumes/05_Yashveer_Shukla_ML_Systems_Edge_Engineer.pdf',
    keywords: 'ml systems edge onnx rocm cuda hip gpu resume pdf',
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
    title: 'National Phase II Finalist (2,000+ Teams), S&P Global & CRISIL Code to Connect',
    detail: 'Engineered real-time ProsusAI/FinBERT NLP and $278.5M Basel III wholesale stress-testing engine.',
  },
  {
    year: '2026',
    title: '1st Place Winner, Smart India AgriMonitor Hackathon at V-TAPP (VIT)',
    detail: 'Built real-time 5-channel environmental sensor telemetry and 4-tier agronomic hazard triage in MATLAB.',
  },
  {
    year: '2026',
    title: 'AMD AI Developer Program Level 6 (Top 0.4% Globally) & Certified ROCm Associate',
    detail: '3,600 points across 13 completed AMD AI Academy specializations in ROCm, HIP porting, vLLM, and local agents.',
  },
  {
    year: '2026',
    title: 'Founder & Lead Systems Engineer, ODIN Systems & VISION Studios',
    detail: 'Shipping B2B WhatsApp AI SaaS (odinsystems.in) and bespoke interactive builds (studio.odinsystems.in).',
  },
  {
    year: '2025',
    title: 'Co-Founder & Backend Engineer, PreneurX (Jun 2025 to Jul 2025)',
    detail: 'Architected modular REST APIs, React client state integration, and automated cloud CI/CD.',
  },
  {
    year: '2024 to 2028',
    title: 'Computer Science Undergraduate, Vellore Institute of Technology',
    detail: '5-Star Java (HackerRank), AWS Academy Cloud Developing, Oracle Agentic AI Associate, Hedera Developer Associate.',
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
  { label: 'ODIN Systems', note: 'odinsystems.in', href: 'https://odinsystems.in', category: 'venture', keywords: 'saas whatsapp mcp gemini hmac cache' },
  { label: 'VISION Studios', note: 'studio.odinsystems.in', href: 'https://studio.odinsystems.in', category: 'venture', keywords: 'agency clinics interiors dubai rfp web' },
  { label: 'AeroPulse Observatory live', note: 'aero-pulse-one.vercel.app', href: 'https://aero-pulse-one.vercel.app', category: 'venture', keywords: 'webgl threejs telemetry globe aqi' },
  { label: 'College Discovery live', note: 'college-discovery-bice.vercel.app', href: 'https://college-discovery-bice.vercel.app/', category: 'venture', keywords: 'nextjs prisma postgresql saas' },
  { label: 'PreneurX', note: 'preneurx.in', href: 'https://preneurx.in', category: 'venture', keywords: 'cofounder backend react api' },
  { label: 'Financial Risk Engine repo', note: 'github.com/Yashveer-dev/Financial-Risk-Engine', href: 'https://github.com/Yashveer-dev/Financial-Risk-Engine', category: 'repo', keywords: 'basel finbert nlp fastapi s&p crisil stress' },
  { label: 'KrishimitraAI repo', note: 'github.com/Yashveer-dev/Krishimitra', href: 'https://github.com/Yashveer-dev/Krishimitra', category: 'repo', keywords: 'onnx xgboost sih odia edge ml' },
  { label: 'Smart India AgriMonitor repo', note: 'github.com/Yashveer-dev/agrimonitor', href: 'https://github.com/Yashveer-dev/agrimonitor', category: 'repo', keywords: 'matlab vtapp winner sensor telemetry' },
  { label: 'AeroPulse source repo', note: 'github.com/Yashveer-dev/AeroPulse', href: 'https://github.com/Yashveer-dev/AeroPulse', category: 'repo', keywords: 'webgl threejs gsap gemini' },
  { label: 'College Discovery repo', note: 'github.com/Yashveer-dev/college-discovery', href: 'https://github.com/Yashveer-dev/college-discovery', category: 'repo', keywords: 'nextjs prisma neon postgresql express jwt' },
  ...RESUME_TRACKS.map((r) => ({
    label: `Resume ${r.code}: ${r.title}`,
    note: '1-page ATS PDF',
    href: r.href,
    category: 'resume' as const,
    keywords: r.keywords,
  })),
  { label: 'GitHub profile', note: '@Yashveer-dev', href: 'https://github.com/Yashveer-dev', category: 'profile', keywords: 'code repositories commits' },
  { label: 'LinkedIn profile', note: 'in/yashveer-dev', href: 'https://www.linkedin.com/in/yashveer-dev/', category: 'profile', keywords: 'network profile career' },
  { label: 'Machine-readable agent index', note: '/llms.txt', href: '/llms.txt', category: 'profile', keywords: 'llms machine readable text markdown' },
];

export const CONTACT_EMAIL = 'yashveer.shukla.2006@gmail.com';
export const STUDIO_EMAIL = 'desk@odinsystems.in';
export const CONTACT_PHONE = '+91 7398201362';
