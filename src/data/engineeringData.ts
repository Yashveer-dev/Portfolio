export interface ChamberMeta {
  index: number;
  code: string;
  zDepth: number;
  shortTitle: string;
  anchorId: string;
  keywords: string;
}

export const CHAMBERS: ChamberMeta[] = [
  { index: 0, code: '01', zDepth: 0, shortTitle: 'Identity', anchorId: 'identity', keywords: 'yashveer shukla founder summary metrics vit' },
  { index: 1, code: '02', zDepth: -1350, shortTitle: 'Ventures & MCP', anchorId: 'ventures', keywords: 'odin systems vision studios preneurx mcp gemini hmac rate limit saas' },
  { index: 2, code: '03', zDepth: -2700, shortTitle: 'Risk & WebGL', anchorId: 'flagships', keywords: 'basel iii financial risk engine finbert threejs webgl aeropulse crisil s&p' },
  { index: 3, code: '04', zDepth: -4050, shortTitle: 'Edge ML & APIs', anchorId: 'systems', keywords: 'krishimitra onnx xgboost agrimonitor spring boot java redis postgresql acid latency' },
  { index: 4, code: '05', zDepth: -5400, shortTitle: 'GPU compute', anchorId: 'compute', keywords: 'cuda amd rocm hip webgpu wgsl c++20 sgemm softmax kernel fp64' },
  { index: 5, code: '06', zDepth: -6750, shortTitle: 'Dispatch', anchorId: 'dispatch', keywords: 'contact email phone github linkedin llms certifications resume' },
];

export interface StressAssetRow {
  assetClass: string;
  baselineM: number;
  stressedM: number;
  drawdownPct: number;
  pdShiftBps: number;
}

export const BASEL_PORTFOLIO_ROWS: StressAssetRow[] = [
  { assetClass: 'Corporate wholesale loans', baselineM: 94.0, stressedM: 86.18, drawdownPct: -8.32, pdShiftBps: 185 },
  { assetClass: 'Sovereign & agency debt', baselineM: 68.5, stressedM: 65.21, drawdownPct: -4.80, pdShiftBps: 62 },
  { assetClass: 'Cross-currency derivatives', baselineM: 46.0, stressedM: 40.48, drawdownPct: -12.00, pdShiftBps: 240 },
  { assetClass: 'Commercial real estate', baselineM: 42.0, stressedM: 36.96, drawdownPct: -12.00, pdShiftBps: 295 },
  { assetClass: 'High-yield credit notes', baselineM: 28.0, stressedM: 24.69, drawdownPct: -11.82, pdShiftBps: 310 },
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
    label: 'CUDA',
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
    target: 'CDNA / RDNA LDS wavefront-64 softmax',
    focus: 'Single-pass online softmax fusing running max and exponential normalization across wavefront shuffles.',
    invariant: 'AMD Certified ROCm Associate verified workflow',
    code: `float local_max = warp_reduce_max(val);
float norm = __expf(val - local_max);
float denom = warp_reduce_sum(norm);
out[idx] = norm * __frcp_rn(denom);`,
  },
  {
    id: 'wgsl',
    label: 'WebGPU WGSL',
    target: 'Portable Dawn / browser compute pipeline',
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
    target: 'RAII device buffers & multi-stream async I/O',
    focus: 'Move-only typed device memory wrappers overlapping H2D transfers with compute stream dispatch.',
    invariant: 'Zero raw cudaFree leaks across exception paths',
    code: `template <typename T>
class DeviceSpan {
  T* ptr_ = nullptr;
public:
  ~DeviceSpan() noexcept { if (ptr_) gpuFree(ptr_); }
};`,
  },
];

export interface ExternalEndpoint {
  label: string;
  note: string;
  href: string;
  category: 'venture' | 'repo' | 'profile';
  keywords: string;
}

export const VERIFIED_ENDPOINTS: ExternalEndpoint[] = [
  { label: 'ODIN Systems', note: 'odinsystems.in', href: 'https://odinsystems.in', category: 'venture', keywords: 'saas whatsapp mcp gemini hmac cache' },
  { label: 'VISION Studios', note: 'studio.odinsystems.in', href: 'https://studio.odinsystems.in', category: 'venture', keywords: 'agency clinics interiors dubai web' },
  { label: 'PreneurX', note: 'preneurx.in', href: 'https://preneurx.in', category: 'venture', keywords: 'cofounder backend react api' },
  { label: 'AeroPulse live', note: 'aero-pulse-one.vercel.app', href: 'https://aero-pulse-one.vercel.app', category: 'venture', keywords: 'webgl threejs z-scroll telemetry globe aqi' },
  { label: 'Financial Risk Engine', note: 'github.com/Yashveer-dev/Financial-Risk-Engine', href: 'https://github.com/Yashveer-dev/Financial-Risk-Engine', category: 'repo', keywords: 'basel finbert nlp fastapi s&p crisil stress' },
  { label: 'AeroPulse source', note: 'github.com/Yashveer-dev/AeroPulse', href: 'https://github.com/Yashveer-dev/AeroPulse', category: 'repo', keywords: 'webgl threejs gsap lenis gemini' },
  { label: 'KrishimitraAI', note: 'github.com/Yashveer-dev/Krishimitra', href: 'https://github.com/Yashveer-dev/Krishimitra', category: 'repo', keywords: 'onnx xgboost sih odia edge ml' },
  { label: 'Smart India AgriMonitor', note: 'github.com/Yashveer-dev/agrimonitor', href: 'https://github.com/Yashveer-dev/agrimonitor', category: 'repo', keywords: 'matlab vtapp winner sensor telemetry' },
  { label: 'College Discovery source', note: 'github.com/Yashveer-dev/college-discovery', href: 'https://github.com/Yashveer-dev/college-discovery', category: 'repo', keywords: 'nextjs prisma neon postgresql express jwt' },
  { label: 'College Discovery live', note: 'college-discovery-bice.vercel.app', href: 'https://college-discovery-bice.vercel.app/', category: 'venture', keywords: 'nextjs prisma postgresql saas' },
  { label: 'GitHub', note: '@Yashveer-dev', href: 'https://github.com/Yashveer-dev', category: 'profile', keywords: 'code repositories commits' },
  { label: 'LinkedIn', note: 'in/yashveer-dev', href: 'https://www.linkedin.com/in/yashveer-dev/', category: 'profile', keywords: 'network profile career' },
  { label: 'Resume PDF', note: '/Yashveer_Shukla_Resume.pdf', href: '/Yashveer_Shukla_Resume.pdf', category: 'profile', keywords: 'resume cv pdf download' },
  { label: 'Agent spec', note: '/llms.txt', href: '/llms.txt', category: 'profile', keywords: 'llms machine readable text markdown' },
];

export const CONTACT_EMAIL = 'yashveer.shukla.2006@gmail.com';
export const CONTACT_PHONE = '+91 7398201362';
