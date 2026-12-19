export interface CaseStudyPlate {
  id: 'openelis' | 'openmrs' | 'kohra' | 'krishimitra' | 'risk' | 'aeropulse' | 'odin';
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
  statsPills: string[];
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
    headlineMetric: '28 / 28',
    metricContext: 'CI checks & 8/8 MockMvc tests green · Approved',
    statsPills: ['Approved by Maintainer', '28/28 CI Green', '25+ Countries', '4,447 Java Files'],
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
      'Filed upstream issue #5552 and submitted surgical fix + regression test suite in PR #5553 (approved by lead maintainer, 28/28 CI checks green) targeting develop.',
    stack: ['Java 21', 'Spring MVC', 'Spring Validator', 'JUnit 4', 'Mockito', 'MockMvc'],
  },
  {
    id: 'openmrs',
    plateRoman: 'Project II',
    code: '02',
    title: 'OpenMRS O3 Form Engine (Open Source)',
    role: 'TypeScript / React Hook Form Contributor',
    year: '2026',
    domain: 'github.com/openmrs/openmrs-esm-form-engine-lib',
    href: 'https://github.com/openmrs/openmrs-esm-form-engine-lib/pull/892',
    repoHref: 'https://openmrs.atlassian.net/browse/O3-3931',
    headlineMetric: '8 / 8',
    metricContext: 'Vitest RHF + ObsAdapter suite passing (PR #892)',
    statsPills: ['PR #892 Open', '8/8 Vitest Green', '0 ESLint Warnings', '40+ Countries EMR'],
    thesis:
      'Migrated and re-enabled the skipped Carbon Dropdown input test suite in OpenMRS O3 Form Engine from legacy Formik stubs to React Hook Form and ObsAdapter.',
    problem:
      'Following the Formik-to-React Hook Form migration (O3-3769), dropdown.test.tsx remained skipped with an empty stub, leaving coded observation creation, editing, and voiding untested.',
    architecture:
      'Rebuilt the suite on OpenMRS test-support renderWithFormContext and buildField driving real FormFieldRenderer and ObsAdapter instances without mocking FormProvider.',
    invariants: [
      'Verifies recording new coded obs, editing existing obs, and voiding via NullSelectOption',
      'Covers hidden answer filtering, view/embedded-view FieldValueView, and Carbon error/warning states',
      '8/8 Vitest tests passing with zero TypeScript or ESLint warnings',
    ],
    outcome:
      'Submitted upstream PR #892 for ticket O3-3931 against openmrs/openmrs-esm-form-engine-lib.',
    stack: ['TypeScript', 'React 19', 'React Hook Form', 'Carbon Design System', 'Vitest', 'Testing Library'],
  },
  {
    id: 'kohra',
    plateRoman: 'Project III',
    code: '03',
    title: 'Kohra — AWS Winter-Fog Rail Engine',
    role: 'Solo Cloud & Systems Developer',
    year: '2026',
    domain: 'yashveer-dev.github.io/kohra',
    href: 'https://yashveer-dev.github.io/kohra/',
    repoHref: 'https://github.com/Yashveer-dev/kohra',
    image: '/captures/kohra.webp',
    alt: 'Kohra 2 AM winter-fog rail junction survival Night-Board and AWS Cedar fail-closed audit feed',
    headlineMetric: '8 rules',
    metricContext: 'Fail-closed AWS Cedar policies · 8/8 Pytest + CDK',
    statsPills: ['AWS CDK ap-south-1', '8 Cedar Policies', '8/8 Pytest + Moto', '8 Rail Junctions Live'],
    thesis:
      '2 AM winter-fog Indian rail junction connection survival engine combining deterministic sighting-staleness & Foot-Overbridge walk math with fail-closed AWS Cedar guardrails.',
    problem:
      'Standard railway apps subtract last reported delay from scheduled buffer (+21m left), hiding 45–70m stale sightings in <50m dense fog and 15-minute cross-island Foot-Overbridge walks.',
    architecture:
      'Provisioned in ap-south-1 (Mumbai) via AWS CDK v2: EventBridge 15-min Open-Meteo harvester, ARM64 Python 3.13 Lambda, asymmetric FSD fog-variance math, 8 fail-closed Cedar policies (cedarpy), Strands Agents on Bedrock Nova + Polly, Step Functions trace, and single-table DynamoDB atomic ConditionExpression locking.',
    invariants: [
      'Deterministic code & AWS Cedar decide all numbers and actions; LLM only words verified facts',
      'Blocks hallucinated train numbers, track-crossing shortcuts, and >90m stale SAFE claims',
      '8/8 pytest + moto + aws_cdk.assertions template safety checks green in GitHub Actions CI',
    ],
    outcome:
      'Shipped solo for WeMakeDevs x AWS Builder Center Winter Hacks with 1-command CDK deployment and playable simulation.',
    stack: ['AWS CDK', 'Python 3.13', 'AWS Cedar', 'Strands Agents', 'DynamoDB', 'Step Functions', 'React'],
  },
  {
    id: 'krishimitra',
    plateRoman: 'Project IV',
    code: '04',
    title: 'Krishimitra (Pan-India Flagship)',
    role: 'Backend & ML Developer (1+ Year Build)',
    year: '2026',
    domain: 'yashveer-dev.github.io/Krishimitra',
    href: 'https://yashveer-dev.github.io/Krishimitra/',
    repoHref: 'https://github.com/Yashveer-dev/Krishimitra',
    image: '/captures/krishimitra.webp',
    alt: 'KrishiMitraAI Pan-India crop health, live Open-Meteo weather, and 12-language farmer portal',
    headlineMetric: '~21 ms',
    metricContext: 'Local ONNX CPU inference · 28 States · 12 Languages',
    statsPills: ['20.7 ms p50 ONNX CPU', '28 States · 74 Districts', '12 Indic Languages', '10/10 Pytest CI'],
    thesis:
      'Pan-India agricultural advisory portal across all 28 states (74 districts) with 1-tap GPS farm locator, local CPU ONNX leaf disease detection, 5-day Open-Meteo weather, and a 12-language Indic voice chatbot.',
    problem:
      'Rural farmers need crop disease triage, localized weather, mandi income estimates, and subsidy guidance in their native Indian language without relying on heavy cloud GPUs.',
    architecture:
      'Built a threadpool-offloaded FastAPI backend running EfficientNet-B0 on ONNX Runtime (~21 ms p50 CPU latency, 55% confidence safety gate), Haversine GPS nearest-district matching and live zero-key 5-day Open-Meteo meteorology across 74 districts in 28 states, Acre/Hectare/Bigha yield & mandi revenue estimation, and a 12-language Indic chatbot with script auto-detection, browser voice input, and pytest CI.',
    invariants: [
      '~20.7 ms p50 / ~26.8 ms p95 local ONNX CPU inference across 38 classes',
      '12 Indian languages (Hindi, Odia, Telugu, Tamil, Bengali, Marathi, Gujarati, Punjabi, Kannada, Malayalam, Assamese, English) + voice mic',
      '10/10 automated pytest API & ONNX tests running in GitHub Actions CI',
    ],
    outcome:
      'Scaled from a single-state SIH prototype to a 28-state Pan-India agricultural assistant alongside 1st Place Smart India AgriMonitor (V-TAPP 2026).',
    stack: ['Python', 'FastAPI', 'ONNX Runtime', 'XGBoost', 'Open-Meteo', 'React', 'Pytest'],
  },
  {
    id: 'risk',
    plateRoman: 'Project V',
    code: '05',
    title: 'Financial News NLP & Stress-Test API',
    role: 'Backend & NLP Developer (S&P Global & CRISIL Finalist)',
    year: '2026',
    domain: 'yashveer-dev.github.io/Financial-Risk-Engine',
    href: 'https://yashveer-dev.github.io/Financial-Risk-Engine/',
    repoHref: 'https://github.com/Yashveer-dev/Financial-Risk-Engine',
    headlineMetric: '11 / 11',
    metricContext: 'Pytest suite green · Phase II Finalist',
    statsPills: ['S&P / CRISIL Phase II', '-8.97% MTM Sim', '11/11 Pytest Green', 'FinBERT + 4 Feeds'],
    thesis:
      'Async FastAPI + Pydantic V2 service ingesting live financial news feeds through ProsusAI/FinBERT to score sentiment and simulate portfolio drawdowns.',
    problem:
      'Manual risk spreadsheets lag behind breaking macro headlines and provide inconsistent sentiment scoring across global wires.',
    architecture:
      'Built an async FastAPI pipeline pulling Google News RSS and GDELT 2.0 feeds (5-min TTL cache), scoring sentiment via HuggingFace FinBERT API with transparent lexicon fallback, and running scenario shock simulations across a 5-asset portfolio.',
    invariants: [
      'Explicit scoring_engine reporting (ProsusAI/finbert-hf-api vs financial_lexicon)',
      'Models Expected Loss (EL = EAD * PD * LGD) and sovereign safe-haven shifts',
      '11/11 pytest unit & TestClient API tests verified in GitHub Actions CI',
    ],
    outcome:
      'Reached the Case Study Round (Phase II) in S&P Global and CRISIL Code to Connect 2026.',
    stack: ['Python', 'FastAPI', 'Pydantic V2', 'ProsusAI/FinBERT', 'React', 'Pytest'],
  },
  {
    id: 'aeropulse',
    plateRoman: 'Project VI',
    code: '06',
    title: 'AeroPulse Air Quality Dashboard',
    role: 'Frontend Developer',
    year: '2026',
    domain: 'aero-pulse-one.vercel.app',
    href: 'https://aero-pulse-one.vercel.app',
    repoHref: 'https://github.com/Yashveer-dev/AeroPulse',
    image: '/captures/aeropulse.webp',
    alt: 'AeroPulse live air quality and pollutant dashboard',
    headlineMetric: '5 feeds',
    metricContext: 'Open-Meteo pollutant vectors live',
    statsPills: ['5 Pollutant Vectors', '0 API-Key Lock-In', 'Live SVG Dials'],
    thesis:
      'Interactive air-quality dashboard visualizing live Open-Meteo chemical pollutant feeds across city stations with deterministic fallbacks.',
    problem:
      'Raw AQI numbers rarely explain hourly pollutant composition (PM2.5, NO2, O3, SO2, CO) or outdoor exposure windows clearly.',
    architecture:
      'Built a React and TypeScript dashboard with custom SVG telemetry dials streaming Open-Meteo chemical feeds and deterministic health-advisory fallbacks.',
    invariants: [
      'Live multi-pollutant polling from Open-Meteo without API key lock-in',
      'Deterministic health-advisory fallback when optional LLM calls are absent',
      'Deployed live on Vercel at aero-pulse-one.vercel.app',
    ],
    outcome:
      'Deployed live at aero-pulse-one.vercel.app.',
    stack: ['React', 'TypeScript', 'SVG Telemetry', 'Open-Meteo API', 'Tailwind CSS'],
  },
  {
    id: 'odin',
    plateRoman: 'Project VII',
    code: '07',
    title: 'ODIN Systems (Personal Project)',
    role: 'Independent Student Project',
    year: '2026',
    domain: 'odinsystems.in',
    href: 'https://odinsystems.in',
    image: '/captures/odin.webp',
    alt: 'ODIN Systems WhatsApp booking and reminder web platform',
    headlineMetric: '30 min',
    metricContext: 'Server-side TTL cache with fallback',
    statsPills: ['30m TTL Cache', 'HMAC-SHA256 Auth', 'HTTP 429 Rate Guard', 'Node.js MCP'],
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
  { id: 'lab', roman: 'IV', label: 'Playable lab' },
  { id: 'record', roman: 'V', label: 'Record & resumes' },
  { id: 'guestbook', roman: 'VI', label: 'Guestbook' },
  { id: 'colophon', roman: 'VII', label: 'Contact' },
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
    title: 'Open-Source Contributor, OpenELIS Global (#5553) & OpenMRS O3 (#892)',
    detail: 'Approved Java 21 / Spring MVC validator fix (28/28 CI green) in OpenELIS Global and React Hook Form Dropdown test suite (8/8 Vitest) in OpenMRS O3.',
  },
  {
    year: '2026',
    title: 'Kohra — AWS ap-south-1 Winter-Fog Rail Junction Engine',
    detail: 'Built deterministic fog-staleness + Foot-Overbridge survival engine with 8 fail-closed AWS Cedar policies, Strands Agents, Step Functions, and AWS CDK.',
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
  { label: 'OpenELIS Global PR #5553 (Approved · 28/28 CI)', note: 'github.com/DIGI-UW/OpenELIS-Global-2/pull/5553', href: 'https://github.com/DIGI-UW/OpenELIS-Global-2/pull/5553', category: 'repo', keywords: 'java 21 spring mvc validator mockmvc junit open source' },
  { label: 'OpenMRS O3 Form Engine PR #892 (8/8 Vitest)', note: 'github.com/openmrs/openmrs-esm-form-engine-lib/pull/892', href: 'https://github.com/openmrs/openmrs-esm-form-engine-lib/pull/892', category: 'repo', keywords: 'openmrs o3 react hook form vitest carbon dropdown gsoc' },
  { label: 'Kohra — Live 2 AM Fog Night-Board', note: 'yashveer-dev.github.io/kohra', href: 'https://yashveer-dev.github.io/kohra/', category: 'venture', keywords: 'kohra live fog rail junction night board cedar' },
  { label: 'Kohra — AWS Winter-Fog Rail Engine repo', note: 'github.com/Yashveer-dev/kohra', href: 'https://github.com/Yashveer-dev/kohra', category: 'repo', keywords: 'aws cdk cedar strands step functions dynamodb fog train' },
  { label: 'Krishimitra live app', note: 'yashveer-dev.github.io/Krishimitra', href: 'https://yashveer-dev.github.io/Krishimitra/', category: 'venture', keywords: 'pan-india 12 languages hindi odia telugu tamil live weather' },
  { label: 'Krishimitra repo', note: 'github.com/Yashveer-dev/Krishimitra', href: 'https://github.com/Yashveer-dev/Krishimitra', category: 'repo', keywords: 'onnx xgboost pan-india 12 languages fastapi pytest' },
  { label: 'Financial Risk Engine live 3D Globe', note: 'yashveer-dev.github.io/Financial-Risk-Engine', href: 'https://yashveer-dev.github.io/Financial-Risk-Engine/', category: 'venture', keywords: 'riskglobe webgl threejs finbert live' },
  { label: 'Financial Risk Engine repo', note: 'github.com/Yashveer-dev/Financial-Risk-Engine', href: 'https://github.com/Yashveer-dev/Financial-Risk-Engine', category: 'repo', keywords: 'finbert nlp fastapi s&p crisil stress pytest' },
  { label: 'Smart India AgriMonitor repo', note: 'github.com/Yashveer-dev/agrimonitor', href: 'https://github.com/Yashveer-dev/agrimonitor', category: 'repo', keywords: 'matlab vtapp winner sensor telemetry' },
  { label: 'AeroPulse live', note: 'aero-pulse-one.vercel.app', href: 'https://aero-pulse-one.vercel.app', category: 'venture', keywords: 'react typescript svg open-meteo' },
  { label: 'ODIN Systems live', note: 'odinsystems.in', href: 'https://odinsystems.in', category: 'venture', keywords: 'whatsapp webhooks mcp gemini hmac cache' },
  { label: 'VISION Studios — Founder Profile', note: 'studio.odinsystems.in/yashveer-shukla', href: 'https://studio.odinsystems.in/yashveer-shukla', category: 'venture', keywords: 'yashveer shukla founder vision studios odin systems deoria' },
  ...RESUME_TRACKS.map((r) => ({
    label: `Resume ${r.code}: ${r.title}`,
    note: '1-page ATS PDF',
    href: r.href,
    category: 'resume' as const,
    keywords: r.keywords,
  })),
  { label: 'GitHub profile', note: '@Yashveer-dev', href: 'https://github.com/Yashveer-dev', category: 'profile', keywords: 'code repositories commits' },
  { label: 'LinkedIn profile', note: 'in/yashveer-dev', href: 'https://www.linkedin.com/in/yashveer-dev/', category: 'profile', keywords: 'network profile career' },
  { label: 'DEV Community engineering blog', note: 'dev.to/yashveershukla', href: 'https://dev.to/yashveershukla', category: 'profile', keywords: 'articles java spring onnx fastapi blog' },
  { label: 'Medium engineering essays', note: 'yashveershukla.medium.com', href: 'https://yashveershukla.medium.com/', category: 'profile', keywords: 'medium finbert fastapi risk blog' },
  { label: 'Peerlist developer profile', note: 'peerlist.io/yashveershukla', href: 'https://peerlist.io/yashveershukla', category: 'profile', keywords: 'peerlist verified developer founder' },
  { label: 'Machine-readable index', note: '/llms.txt', href: '/llms.txt', category: 'profile', keywords: 'llms machine readable text markdown' },
];

export const CONTACT_EMAIL = 'yashveer.shukla.2006@gmail.com';
export const STUDIO_EMAIL = 'desk@odinsystems.in';
export const CONTACT_PHONE = '+91 7398201362';
