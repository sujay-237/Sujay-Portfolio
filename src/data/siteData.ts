export interface ProjectCase {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  year: string;
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  stack: string[];
  visual: 'sentinel' | 'omnisurv' | 'neuronet' | 'deskdeck' | 'kinestro' | 'wiseup';
  screenshots?: string[];
  imageFit?: 'cover' | 'contain';
  liveUrl?: string;
  repoUrl?: string;
}

export interface ArchiveEntry {
  id: string;
  code: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
}

export interface ToolCommand {
  id: string;
  name: string;
  role: string;
  cmd: string;
  output: string[];
  latency: string;
}

export interface CapabilityPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface TrajectoryEntry {
  id: string;
  type: 'Education' | 'Experience';
  status: 'In Progress' | 'Completed' | 'Former Role';
  active?: boolean;
  title: string;
  org: string;
  period: string;
  location?: string;
  detail: string;
}

export interface CertRecord {
  name: string;
  issuer: string;
  issued: string;
  category: 'Red Team & Recon' | 'AI Security' | 'Defense & GRC';
  tag: string;
}

export const PROFILE = {
  name: 'Sujay Lokhande',
  handle: '@sujay-237',
  role: 'Cybersecurity Engineer & AI Systems Builder',
  tagline: 'Mapping the Shadows So the System Stays Lit.',
  location: 'Pune / Pimpri-Chinchwad, India',
  coords: '18.65°N · 73.75°E',
  email: 'infosec.sujay23@gmail.com',
  github: 'https://github.com/sujay-237',
  linkedin: 'https://www.linkedin.com/in/sujay-lokhande-596479377/',
  instagram: 'https://instagram.com/serene.echoes.of.silence',
  heroLead:
    'Building hardened security software, multi-key AI backends, and cross-platform developer tools—shaped by offensive curiosity and real-world engineering discipline.',
  storyParagraphs: [
    'I approach engineering from an adversarial lens: to build software people can genuinely trust, you first have to understand how networks leak, how sessions fail, and where assumptions break. That mindset drives everything I ship—from biometric anti-fraud platforms to digital forensics pipelines and local-network developer tooling.',
    'Over the past year, I led a five-member team to architect the Sentinel ATM Anti-Fraud Kiosk—combining 10-second QR withdrawals, fingerprint and rotating Gemini selfie verification, shoulder-surfing threat detection, and a silent duress mode. Alongside that, I engineered OmniSurv Forensics for Smart India Hackathon using a 15-key round-robin Groq and Gemini rotator, built the Neuro-Net web and mobile security workbench, and created cross-platform utilities like DeskDeck and LocalDrop.',
    'Currently pursuing my B.Tech in CS&IT (Cybersecurity) at Symbiosis Skills & Professional University and building on my completed Foundation Degree in AI & Cybersecurity from IIT Patna, I bring together hands-on Kali Linux lab auditing, FastAPI/MongoDB backend craft, and production internship experience from Mesmerise Soft-Tech.',
  ],
};

export const STORY_METRICS = [
  { value: '12+', label: 'Shipped Systems', note: 'Web · FastAPI · APK · EXE' },
  { value: '15-Key', label: 'AI Failover Pool', note: '10× Groq + 5× Gemini' },
  { value: '8', label: 'Security Certs', note: 'Cisco · SecOps · Red Team' },
  { value: 'Win × Kali', label: 'Dual-OS Lab', note: 'Audited & Production Built' },
];

export const PRINCIPLES = [
  {
    code: '01',
    title: 'Adversarial First',
    body: 'Every architecture starts with threat modeling—mapping attack surfaces, session hijacks, and failure modes before writing the first endpoint.',
  },
  {
    code: '02',
    title: 'Zero-Throttle Resilience',
    body: 'Multi-key round-robin rotation, WebSocket state recovery, and offline LAN fallbacks keep high-load AI and security pipelines dependable.',
  },
  {
    code: '03',
    title: 'Precision Craft',
    body: 'Complex security telemetry and forensic outputs should feel effortless to read, fast to operate, and tactile across web, mobile, and desktop.',
  },
];

export const FLAGSHIP_PROJECTS: ProjectCase[] = [
  {
    id: 'sentinel-atm',
    index: '01',
    title: 'Sentinel ATM Anti-Fraud Kiosk',
    subtitle: 'QR-Linked Biometric Kiosk · Admin Dashboard · Expo APK',
    domain: 'FinTech Security · Team Lead (5 Engineers)',
    year: '2026',
    summary:
      'End-to-end anti-fraud ATM monorepo uniting a QR-linked kiosk web app, real-time admin control panel, FastAPI + MongoDB backend, and a compiled Expo Android APK.',
    metrics: [
      { label: 'Withdrawal', value: '10 sec' },
      { label: 'Selfie AI', value: '3× Gemini' },
      { label: 'Duress PIN', value: 'Silent' },
    ],
    highlights: [
      'Pre-staged 10-second QR cash withdrawals synchronized in real time via WebSockets',
      'Local fingerprint authentication paired with rotating 3-key Gemini selfie verification and shoulder-surfing detection',
      'Live transaction risk scoring engine, admin kill switch, and silent duress alert mode',
    ],
    stack: ['FastAPI', 'MongoDB', 'WebSockets', 'React', 'Expo APK', '3-Key Gemini'],
    visual: 'sentinel',
  },
  {
    id: 'omnisurv',
    index: '02',
    title: 'OmniSurv Forensics',
    subtitle: 'Multi-Vendor DVR/NVR Carving Engine (SIH26150)',
    domain: 'Digital Forensics · Multi-Key AI Pipeline',
    year: '2026',
    summary:
      'Multi-vendor DVR/NVR forensic analysis and raw stream carving prototype engineered for Smart India Hackathon to accelerate automated evidence inspection without quota throttling.',
    metrics: [
      { label: 'Key Pool', value: '15 Keys' },
      { label: 'Providers', value: '10G + 5Gem' },
      { label: 'Rate Limit', value: 'Zero-429' },
    ],
    highlights: [
      'Multi-vendor raw video sector carving and automated timeline metadata extraction',
      'Round-robin rotation layer pooling 10 Groq + 5 Gemini keys with health-aware failover',
      'Async FastAPI ingestion core structured for rapid forensic triage and reporting',
    ],
    stack: ['Python 3.14', 'FastAPI', '10× Groq Pool', '5× Gemini Pool', 'Forensic Carving'],
    visual: 'omnisurv',
  },
  {
    id: 'neuronet',
    index: '03',
    title: 'Neuro-Net Security Suite',
    subtitle: 'Unified Web & Mobile Cybersecurity Workbench',
    domain: 'Threat Intelligence · Live on Vercel',
    year: '2026',
    summary:
      'Modular cybersecurity web application engineered for both desktop and mobile viewports—combining Threat Intelligence, Honeypotting, Cryptography, IDS/IPS, Deep Packet Inspection, and AI triage.',
    metrics: [
      { label: 'Status', value: 'Live' },
      { label: 'Form Factor', value: 'Web + Mobile' },
      { label: 'Core Modules', value: '6 Suites' },
    ],
    highlights: [
      'Threat Intelligence correlation, OS sandbox simulation, and Deep Packet Inspection',
      'Integrated honeypot capture module paired with cryptographic inspection utilities',
      'Deployed live on Vercel backed by Python, Flask, and Supabase',
    ],
    stack: ['Python', 'Flask', 'Supabase', 'IDS/IPS', 'Deep Packet Inspection'],
    visual: 'neuronet',
    screenshots: ['/NeuroNet.png', '/NeuroNet1.png', '/NeuroNet2.png'],
    imageFit: 'cover',
    liveUrl: 'https://neuronet-phi.vercel.app/',
    repoUrl: 'https://github.com/sujay-237/NeuroNet-Mobile',
  },
  {
    id: 'deskdeck',
    index: '04',
    title: 'DeskDeck Laptop Controller',
    subtitle: 'Smartphone-to-Windows Live Hardware Surface',
    domain: 'Cross-Platform Edge Utility · EXE + APK',
    year: '2026',
    summary:
      'Custom Windows (.exe) and Android (.apk) deck repurposing an extra smartphone into a zero-lag wireless workstation controller over local WebSockets.',
    metrics: [
      { label: 'Binaries', value: 'EXE + APK' },
      { label: 'Audio', value: 'Per-App' },
      { label: 'Media', value: 'YT Music' },
    ],
    highlights: [
      'Per-app Windows audio mixer, YouTube Music playback, Wi-Fi/BT, and brightness toggles',
      'Live CPU/RAM system telemetry stream, workspace presets, and instant app/browser shortcuts',
      'Built-in Focus / Pomodoro timer featuring a fluid hourglass progression display',
    ],
    stack: ['Python 3.14', 'Windows EXE', 'Android APK', 'WebSockets', 'System Telemetry'],
    visual: 'deskdeck',
  },
  {
    id: 'kinestro',
    index: '05',
    title: 'Kinestro Clinic Queue',
    subtitle: 'Intelligent Patient Triage & Real-Time Token Board',
    domain: 'Health-Tech · Real-Time WebSockets',
    year: '2026',
    summary:
      'Hackathon clinical queue orchestration platform pairing priority triage with live patient displays, receptionist dashboards, wait-time forecasting, and a doctor hotkey widget.',
    metrics: [
      { label: 'Sync', value: 'WebSockets' },
      { label: 'Triage', value: 'Dynamic' },
      { label: 'Handoff', value: 'Hotkey' },
    ],
    highlights: [
      'Priority-based patient triage with instant zero-refresh WebSocket token broadcasts',
      'Dedicated patient-facing display boards, receptionist controls, and queue analytics',
      'Lightweight doctor hotkey widget for sub-second patient handoffs',
    ],
    stack: ['React', 'TypeScript', 'WebSockets', 'Triage Engine', 'Analytics'],
    visual: 'kinestro',
    screenshots: ['/Kinestro.png', '/Kinestro1.png', '/Kinestro2.png'],
    imageFit: 'cover',
    repoUrl: 'https://github.com/sujay-237/Kinestro',
  },
  {
    id: 'wiseup',
    index: '06',
    title: 'WiseUp AI Finance',
    subtitle: 'Bilingual AI Budgeting & Receipt OCR Workspace',
    domain: 'FinTech AI · OCR & Accessibility',
    year: '2026',
    summary:
      'Intelligent personal finance workspace pairing document OCR ingestion, automated budget tracking, AI resource guidance, and seamless English/Hindi interface support.',
    metrics: [
      { label: 'Ingestion', value: 'OCR' },
      { label: 'Languages', value: 'EN + HI' },
      { label: 'Guidance', value: 'AI Ledger' },
    ],
    highlights: [
      'Automated receipt & invoice OCR pipeline feeding structured expense ledgers',
      'Actionable AI budgeting guidance and goal progress tracking',
      'Accessible English and Hindi UX designed for practical daily adoption',
    ],
    stack: ['React', 'AI Workflows', 'OCR Pipeline', 'Budgeting', 'Bilingual UI'],
    visual: 'wiseup',
    screenshots: ['/WiseUp.png', '/WiseUp1.png', '/WiseUp2.png'],
    imageFit: 'contain',
    repoUrl: 'https://github.com/sujay-237/Wiseup',
  },
];

export const ARCHIVE_PROJECTS: ArchiveEntry[] = [
  {
    id: 'reconnexus',
    code: 'SYS-07',
    title: 'ReconNexus',
    category: 'Passive OSINT',
    year: '2026',
    tagline: 'Automated passive reconnaissance & 0–100 threat risk scoring',
    summary:
      'Passive OSINT correlation platform combining automated DNS, WHOIS, and SSL reconnaissance modules with real-time WebSocket event streaming and a deterministic 0–100 risk engine.',
    highlights: ['Automated passive correlation', '0–100 threat risk scoring', 'Live WebSocket event stream'],
    stack: ['Python', 'WebSockets', 'OSINT', 'Risk Engine'],
    repoUrl: 'https://github.com/sujay-237/ReconNexus',
  },
  {
    id: 'localdrop',
    code: 'SYS-08',
    title: 'LocalDrop Wireless Server',
    category: 'Offline LAN APK',
    year: '2026',
    tagline: 'Zero-internet Android hotspot HTTP file server',
    summary:
      'Standalone Android APK transforming any smartphone into an instant local wireless file server over a mobile hotspot so connected devices can access and transfer files straight from a browser.',
    highlights: ['Zero internet or cloud relay', 'Direct browser access over hotspot', 'Compiled native Android APK'],
    stack: ['Android APK', 'Local HTTP', 'Hotspot LAN'],
  },
  {
    id: 'serverless-thumb',
    code: 'SYS-09',
    title: 'Serverless Image Thumbnail Generator',
    category: 'Cloud Serverless',
    year: '2026',
    tagline: 'Vercel event-driven media & AI metadata pipeline',
    summary:
      'Serverless image transformation and smart thumbnail processing pipeline deployed on Vercel with persistent MongoDB metadata storage and Gemini AI assistance.',
    highlights: ['Vercel serverless deployment', 'MongoDB metadata indexing', 'Gemini AI integration'],
    stack: ['Vercel Serverless', 'MongoDB', 'Gemini API'],
  },
  {
    id: 'zeno-ai',
    code: 'SYS-10',
    title: 'Zeno AI',
    category: 'Desktop AI Agent',
    year: '2025',
    tagline: 'Hybrid cloud + local desktop automation companion',
    summary:
      'Standalone desktop AI companion combining Gemini, Groq, and local Ollama models for conversational intelligence and automated host-system execution.',
    highlights: ['Gemini + Groq + local Ollama', 'Direct OS & workflow automation', 'Modular command router'],
    stack: ['Python', 'Gemini', 'Groq', 'Ollama', 'Host Automation'],
    repoUrl: 'https://github.com/sujay-237/Zeno-AI-Powered-by-Curiosity-Driven-by-Infinity',
  },
  {
    id: 'nyaysarthi',
    code: 'SYS-11',
    title: 'NyaySarthi AI',
    category: 'Legal-Tech AI',
    year: '2026',
    tagline: 'Privacy-first offline multi-model legal language translator',
    summary:
      'Independent legal-tech platform translating dense statutory and contractual clauses into plain language using an offline-capable multi-model architecture.',
    highlights: ['Privacy-first offline execution', 'Multi-model statutory analysis', 'Zero external data leakage'],
    stack: ['Offline AI', 'Multi-Model', 'Python', 'Privacy-First'],
  },
  {
    id: 'drishti-ai',
    code: 'SYS-12',
    title: 'Drishti AI',
    category: 'Vision Security',
    year: '2025',
    tagline: 'Real-time multimodal visual threat detection concept',
    summary:
      'Real-time AI surveillance architecture powered by Google Gemini multimodal vision for automated scene auditing and rapid visual anomaly detection.',
    highlights: ['Multimodal frame inspection', 'Automated threat flagging', 'Real-time reasoning loop'],
    stack: ['Python', 'Gemini Vision', 'Surveillance', 'Real-Time'],
  },
];

export const KALI_WORKBENCH: ToolCommand[] = [
  {
    id: 'nmap',
    name: 'Nmap',
    role: 'Port & Service Recon',
    cmd: '$ nmap -sV -sC --top-ports 1000 10.10.23.0/24',
    output: [
      '22/tcp   OPEN      ssh      OpenSSH 9.6p1',
      '443/tcp  OPEN      https    FastAPI TLS 1.3 (A+)',
      '8080/tcp FILTERED  proxy    IDS-Guarded Endpoint',
      '[OK] Host discovery complete · 0 unintended exposures',
    ],
    latency: '14ms',
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    role: 'Deep Packet Capture',
    cmd: '$ tshark -i eth0 -f "tcp port 443 or ws" -c 4',
    output: [
      '0.0012s  TLSv1.3   Client Hello -> SNI Verified',
      '0.0084s  WS        Masked Frame -> Sentinel Risk OK',
      '0.0138s  TCP       Clean handshake · 0 SYN anomalies',
      '[OK] DPI payload integrity verified at 99.4%',
    ],
    latency: '9ms',
  },
  {
    id: 'misp',
    name: 'MISP',
    role: 'Threat Intel Sharing',
    cmd: '$ misp-sync --feeds=active --correlate-iocs',
    output: [
      '[SYNC] Pulled 14,820 active threat indicators',
      '[OK]   Correlated honeypot logs against IOC rules',
      '[OK]   Exported structured STIX alert bundle',
      '[DONE] Threat intel pipeline ready',
    ],
    latency: '18ms',
  },
  {
    id: 'openvas',
    name: 'OpenVAS',
    role: 'Vulnerability Audits',
    cmd: '$ gvm-cli --profile="Full & Fast" --target=lab-subnet',
    output: [
      '[AUDIT] Checking container & service posture',
      '[PASS]  Zero critical CVEs on exposed interfaces',
      '[PASS]  SSH key-only auth & TLS ciphers hardened',
      '[DONE]  Signed remediation report archived',
    ],
    latency: '22ms',
  },
  {
    id: 'riskrat',
    name: 'OWASP Risk-RAT',
    role: 'Threat & Risk Modeling',
    cmd: '$ risk-rat --model=atm-kiosk --matrix=owasp',
    output: [
      '[MAP]   Enumerated 18 kiosk & mobile attack vectors',
      '[CTRL]  Mitigated shoulder-surfing via background AI',
      '[CTRL]  Silent duress PIN mapped to admin kill switch',
      '[DONE]  Residual risk score reduced to LOW (0.04)',
    ],
    latency: '11ms',
  },
  {
    id: 'riskkit',
    name: 'RiskKit',
    role: 'Security Risk Analysis',
    cmd: '$ riskkit assess --scope=dual-os-lab --strict',
    output: [
      '[EVAL]  Evaluating privilege boundaries & API keys',
      '[OK]    Key rotation vaults isolated from client apps',
      '[OK]    Local LAN endpoints bound to private subnet',
      '[DONE]  Posture check passed',
    ],
    latency: '12ms',
  },
  {
    id: 'docker',
    name: 'Docker',
    role: 'Isolated Sec Sandboxes',
    cmd: '$ docker compose -f sec-lab.yml ps --status=running',
    output: [
      'misp-core        Up 14h    internal-net',
      'honeypot-trap    Up 14h    isolated-vlan',
      'openvas-scanner  Up 14h    audit-net',
      '[OK] All lab sandboxes strictly segmented',
    ],
    latency: '6ms',
  },
  {
    id: 'openssh',
    name: 'OpenSSH',
    role: 'Encrypted Lab Tunnels',
    cmd: '$ ssh -i ~/.ssh/ed25519_lab -L 8443:127.0.0.1:443 sec@kali',
    output: [
      '[AUTH]  Ed25519 hardware-backed key accepted',
      '[TUN]   Encrypted local port-forward established',
      '[OK]    Password auth disabled · Fail2Ban active',
      '[LIVE]  Secure lab bridge online',
    ],
    latency: '7ms',
  },
];

export const WINDOWS_WORKBENCH: ToolCommand[] = [
  {
    id: 'python',
    name: 'Python 3.14',
    role: 'Core AI, Crypto & Automation',
    cmd: '$ python -m sentinel.verify --mode=strict --async',
    output: [
      '[PY314] Async runtime initialized · 0 warnings',
      '[CRYPTO] Many-time-pad & hash modules verified',
      '[AI]    Round-robin key rotator primed (15 keys)',
      '[OK]    Core engine nominal',
    ],
    latency: '8ms',
  },
  {
    id: 'fastapi',
    name: 'FastAPI & Flask',
    role: 'Async REST & Security APIs',
    cmd: '$ uvicorn core.api:app --workers 4 --ws websockets',
    output: [
      '[API]   ASGI server listening with TLS termination',
      '[WS]    Duplex telemetry sockets connected',
      '[OK]    Mean p95 response latency: 11.4ms',
      '[LIVE]  Zero unhandled exceptions',
    ],
    latency: '11ms',
  },
  {
    id: 'mongodb',
    name: 'MongoDB & SQL',
    role: 'App & Forensic Persistence',
    cmd: '$ mongosh --eval "db.audit_logs.stats().ok"',
    output: [
      '[DB]    Replica connection healthy · indexed queries',
      '[OK]    Transaction & forensic evidence schemas synced',
      '[OK]    Supabase + PostgreSQL endpoints verified',
      '[DONE]  Persistence tier ready',
    ],
    latency: '13ms',
  },
  {
    id: 'websockets',
    name: 'WebSockets',
    role: 'Real-Time State & Telemetry',
    cmd: '$ wscat -c wss://sentinel.local/ws/telemetry',
    output: [
      '[CONN]  Bi-directional channel locked (12ms RTT)',
      '[SYNC]  ATM QR stage -> Mobile Bio -> Cash Dispense',
      '[SYNC]  DeskDeck live mixer & CPU stream active',
      '[OK]    Zero dropped frames',
    ],
    latency: '12ms',
  },
  {
    id: 'react',
    name: 'React & TypeScript',
    role: 'Interactive Web Engineering',
    cmd: '$ npm run build && vite preview --strictPort',
    output: [
      '[TSC]   Strict TypeScript check passed · 0 errors',
      '[VITE]  Production bundle tree-shaken & gzipped',
      '[UI]    60fps Framer Motion + Canvas verified',
      '[DONE]  Ready for Vercel edge deploy',
    ],
    latency: '15ms',
  },
  {
    id: 'expo',
    name: 'Expo Android APK',
    role: 'Compiled Mobile Security Apps',
    cmd: '$ eas build --platform android --profile preview',
    output: [
      '[APK]   Sentinel Biometric Companion compiled',
      '[APK]   DeskDeck & LocalDrop wireless clients built',
      '[OK]    Hardware fingerprint & camera bridges active',
      '[DONE]  Signed APKs verified on device',
    ],
    latency: '19ms',
  },
  {
    id: 'winexe',
    name: 'Windows EXE',
    role: 'Native Desktop Utilities',
    cmd: '$ pyinstaller --onefile --noconsole deskdeck_host.py',
    output: [
      '[EXE]   Native Windows tray host packaged',
      '[SYS]   Per-app audio mixer & YT Music hooks ready',
      '[SYS]   Wi-Fi, Bluetooth & brightness bridges live',
      '[DONE]  Standalone executable verified',
    ],
    latency: '10ms',
  },
  {
    id: 'vercel',
    name: 'Vercel Edge',
    role: 'Serverless Cloud Shipping',
    cmd: '$ vercel --prod --confirm',
    output: [
      '[EDGE]  Neuro-Net & Serverless Thumbnail live',
      '[EDGE]  Global CDN cache headers configured',
      '[SSL]   Automatic HTTPS certificate active',
      '[LIVE]  Deployment healthy',
    ],
    latency: '16ms',
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    index: '01',
    title: 'Offensive Security & OSINT',
    subtitle: 'Mapping exposures before adversaries do',
    description:
      'Hands-on reconnaissance, vulnerability auditing, passive OSINT correlation, honeypot capture, and cryptographic CTF analysis inside a segmented Kali Linux lab.',
    tags: ['Nmap', 'Wireshark', 'OSINT', 'MISP', 'CTF Crypto'],
  },
  {
    index: '02',
    title: 'Anti-Fraud & Digital Forensics',
    subtitle: 'Evidence-grade pipelines & biometric trust',
    description:
      'Designing biometric anti-fraud flows with real-time risk kill switches and silent duress triggers, alongside multi-vendor DVR/NVR raw video carving pipelines.',
    tags: ['Sentinel ATM', 'OmniSurv', 'Risk Scoring', 'DVR Carving'],
  },
  {
    index: '03',
    title: 'Resilient Multi-Key AI Systems',
    subtitle: 'High-throughput orchestration with zero throttling',
    description:
      'Building round-robin key rotation pools across Gemini, Groq, and local Ollama models for vision verification, document OCR, and automated security triage.',
    tags: ['10× Groq', '5× Gemini', 'Ollama', 'FastAPI', 'Vision'],
  },
  {
    index: '04',
    title: 'Cross-Platform Edge Delivery',
    subtitle: 'Web, Android APKs & native Windows EXEs',
    description:
      'Shipping full-stack web applications, compiled Android APKs, and standalone Windows executables connected over low-latency WebSockets and offline LAN servers.',
    tags: ['React + TS', 'Expo APK', 'Windows EXE', 'WebSockets', 'Vercel'],
  },
];

export const TRAJECTORY_ITEMS: TrajectoryEntry[] = [
  {
    id: 'sspu',
    type: 'Education',
    status: 'In Progress',
    active: true,
    title: 'B.Tech in CS&IT (Cybersecurity)',
    org: 'Symbiosis Skills & Professional University (SSPU)',
    period: '2025 — 2029',
    location: 'Pune, Maharashtra',
    detail:
      'Learning core cybersecurity principles, offensive and defensive practices, and applying security concepts directly to real-world software architectures, forensic utilities, and full-stack projects.',
  },
  {
    id: 'iitp',
    type: 'Education',
    status: 'Completed',
    title: 'Foundation Degree — AI & Cybersecurity',
    org: 'Indian Institute of Technology, Patna (IIT Patna)',
    period: 'Aug 2025 — Aug 2026',
    detail:
      'Completed foundational degree bridging applied artificial intelligence, defensive security engineering, and systems problem-solving.',
  },
  {
    id: 'mesmerise',
    type: 'Experience',
    status: 'Former Role',
    title: 'Former Software Intern',
    org: 'Mesmerise Soft-Tech Private Limited',
    period: 'Jun 2026 · Completed',
    location: 'Pune / Pimpri-Chinchwad',
    detail:
      'Delivered production software features, backend API integrations, and security-conscious engineering workflows in a team environment.',
  },
  {
    id: 'internshala',
    type: 'Experience',
    status: 'Former Role',
    title: 'Former Student Partner',
    org: 'Internshala',
    period: 'Aug 2025 — Oct 2025',
    detail:
      'Led campus technical outreach, peer workshops, and student engagement programs.',
  },
];

export const CERTIFICATIONS: CertRecord[] = [
  { name: 'Ethical Hacker', issuer: 'Cisco Networking Academy', issued: 'Jun 2026', category: 'Red Team & Recon', tag: 'Red Team' },
  { name: 'Certified LLM Security Professional (CLLMSP)', issuer: 'Red Team Leaders', issued: 'Jun 2026', category: 'AI Security', tag: 'AI Security' },
  { name: 'Certified Social Engineering Defense Practitioner (CSEDP)', issuer: 'The SecOps Group', issued: 'Jun 2026', category: 'Defense & GRC', tag: 'Defense' },
  { name: 'LLM Hacking Fundamentals', issuer: 'CyberExam', issued: 'Jun 2026', category: 'AI Security', tag: 'AI Security' },
  { name: 'OSINT Fundamentals', issuer: 'CyberExam', issued: 'Jun 2026', category: 'Red Team & Recon', tag: 'OSINT' },
  { name: 'GRC Fundamentals', issuer: 'CyberExam', issued: 'Jun 2026', category: 'Defense & GRC', tag: 'Governance' },
  { name: 'Ethical Hacking with AI', issuer: 'Internshala', issued: 'Nov 2025', category: 'AI Security', tag: 'AI + Sec' },
  { name: 'AI Tools Workshop', issuer: 'Be10x', issued: 'Feb 2026', category: 'AI Security', tag: 'AI Ops' },
];

export const NAV_CHAPTERS = [
  { id: 'hero', code: '00', label: 'Home' },
  { id: 'story', code: '01', label: 'About' },
  { id: 'projects', code: '02', label: 'Projects' },
  { id: 'arsenal', code: '03', label: 'Arsenal' },
  { id: 'credentials', code: '04', label: 'Journey' },
  { id: 'contact', code: '05', label: 'Contact' },
];
