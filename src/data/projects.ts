import type { Locale } from '../lib/site';

export type ProjectStatus = 'completed' | 'in-development' | 'optimizing';

type Localized = Record<Locale, string>;

export interface Project {
  slug: string;
  name: string;
  kicker: Localized;
  short: Localized;
  description: Localized;
  skills: Localized;
  progress?: Localized;
  nextStep?: Localized;
  quickStartLabel?: Localized;
  quickStartCommand?: Localized;
  quickStartNote?: Localized;
  status: ProjectStatus;
  version?: string;
  releaseUrl?: string;
  github: string;
  homepage?: string;
  githubLabel?: Localized;
  featured: boolean;
  accent: 'lime' | 'cyan' | 'violet' | 'amber' | 'rose' | 'ice';
  index: string;
}

export const projects: Project[] = [
  {
    slug: 'ecolab-antibiotic-modeling',
    name: 'Ecolab',
    kicker: { en: 'Scientific modeling workspace', zh: '科学建模工作区' },
    short: {
      en: 'A bilingual, local-first platform for exploring E. coli–antibiotic population dynamics through auditable and reproducible modeling workflows.',
      zh: '一个中英双语、本地优先的平台，通过可审计、可复现的建模流程探索大肠杆菌—抗生素种群动力学。',
    },
    description: {
      en: 'Ecolab is a bilingual, local-first workspace for learning and testing an E. coli population model. Learn / Sandbox runs antibiotic-exposure simulations; the Research Workspace imports OD600 data from JSON, CSV or Excel with exact-observation readiness checks, fits behind explicit identifiability gates, and reports convergence, parameter-boundary, sigma and profile-likelihood status instead of hiding failed fits. Profile-likelihood endpoints are solved with a deterministic root refinement rather than read off a coarse grid, and a random-intercept AR(1) block reports a dependence-aware sensitivity interval that widens, not narrows, the IID interval. Exports and research packages record versions, settings and random seeds for exact replay. The bundled 528-observation case reaches L3 calibration but keeps its negative result and labels the previously viewed holdout as a development comparison, not untouched validation. Version 6.2.1 adds an independent NumPy/SciPy validation program that re-implements the scientific core from the equations and cross-checks trajectories, profile likelihoods and parameter recovery against the JavaScript implementation.',
      zh: 'Ecolab 是一个中英双语、本地优先的大肠杆菌种群模型学习与研究工作区。Learn / Sandbox 运行抗生素暴露模拟；Research Workspace 支持 JSON、CSV 与 Excel（.xlsx）导入 OD600 数据，显示精确观测门槛，拟合受识别性门槛约束，并如实报告收敛、参数边界、σ 与轮廓似然状态，而不是掩盖失败拟合。轮廓似然端点用确定性求根解出，而不是从粗网格上读取；AR(1)+随机截距块给出考虑相关残差的敏感性区间，方向是变宽而不是变窄。导出结果与研究包记录版本、设置和随机种子，支持精确回放。内置 528 个观测的数据案例达到 L3 校准，但保留负面结果，并把已查看的留出曲线标为开发集比较，而非未触碰验证。6.2.1 新增独立的 NumPy/SciPy 验证程序，从方程重新实现科学核心，并把轨迹、轮廓似然与参数恢复结果同 JavaScript 实现逐项比对。',
    },
    skills: {
      en: 'Scientific model design, data-quality reasoning, reproducible analysis, uncertainty and sensitivity evaluation, and communicating limitations honestly.',
      zh: '科学模型设计、数据质量判断、可复现分析、不确定性与敏感性评估，以及如实表达模型局限。',
    },
    status: 'completed',
    github: 'https://github.com/Keng0nion/ecolab-antibiotic-modeling',
    homepage: 'https://keng0nion.github.io/ecolab-antibiotic-modeling/',
    version: 'v6.2.1',
    releaseUrl: 'https://github.com/Keng0nion/ecolab-antibiotic-modeling/releases/tag/v6.2.1',
    featured: true,
    accent: 'lime',
    index: '01',
  },
  {
    slug: 'collatz-reverse-tree',
    name: 'Collatz Reverse Tree Visualizer',
    kicker: { en: 'Interactive mathematics', zh: '交互式数学可视化' },
    short: {
      en: 'An interactive visualizer for exploring the cycle-pruned reverse Collatz tree with adjustable depth, trajectory highlighting, and dual coordinate views.',
      zh: '一个用于探索循环裁剪逆向 Collatz 树的交互式可视化工具，支持深度调节、轨迹高亮和双坐标视图。',
    },
    description: {
      en: 'Collatz Reverse Tree Visualizer starts from 1 and builds the reverse Collatz tree so users can see which numbers can flow back to 1. It removes the 1–4–2 root cycle, lets users choose depth, switch between integer and n = 6m + k labels, and click a node to see its forward path. The new website adds a simple explanation and interactive demo, while the project remains a tested computational visualization rather than a proof of the conjecture.',
      zh: 'Collatz 逆向树可视化器从 1 出发反向生成 Collatz 树，让用户看到哪些数字最终可以流回 1。它去掉 1–4–2 根部循环，支持调节深度、切换原始整数和 n = 6m + k 标签，并点击节点查看正向路径。新的网页版本加入了简单解释和交互 Demo；项目定位仍然是带测试的计算可视化，而不是对猜想的证明。',
    },
    skills: {
      en: 'Graph construction, algorithmic reasoning, coordinate representation, automated testing, and explaining the boundary between visualization and proof.',
      zh: '图结构构建、算法推理、坐标表示、自动化测试，以及清楚区分“计算可视化”和“数学证明”。',
    },
    status: 'completed',
    github: 'https://github.com/Keng0nion/Collatz-Conjecture-Reverse-Tree-Interactive-Visualizer',
    homepage: 'https://keng0nion.github.io/collatz-tree/',
    featured: true,
    accent: 'cyan',
    index: '02',
  },
  {
    slug: 'velvet-ember',
    name: 'Velvet Ember',
    kicker: { en: 'Psychological horror prototype', zh: '心理恐怖游戏原型' },
    short: {
      en: 'A Godot 4 psychological horror prototype where a veteran’s apartment dissolves into a trench-like nightmare.',
      zh: '一款 Godot 4 心理恐怖原型：一名老兵的公寓逐渐溶解为战壕般的噩梦。',
    },
    description: {
      en: 'Velvet Ember is a Godot 4.7 psychological horror demo about a traumatized veteran whose apartment dissolves into battlefield memories. It combines a paranoia-driven reality / hallucination transition, post-processing distortion, tinnitus and BGM ducking, and a Markdown narrative system. Ending C is playable and smoke-tested, while final art, audio, exports, accessibility controls, and Endings A / B remain in progress.',
      zh: '《Velvet Ember》是一款 Godot 4.7 心理恐怖 Demo，讲述一名战争创伤老兵的公寓逐渐溶解成战场记忆。它结合了由偏执值驱动的现实 / 幻觉切换、后处理扭曲、耳鸣与 BGM ducking，以及 Markdown 叙事系统。Ending C 已经可玩并通过烟雾测试，最终美术、音频、导出、可访问性设置和 Ending A / B 仍在开发中。',
    },
    skills: {
      en: 'Narrative system design, state-driven interaction, game systems integration, and UX/atmosphere iteration.',
      zh: '叙事系统设计、状态驱动交互、游戏系统集成，以及用户体验与氛围迭代。',
    },
    progress: {
      en: 'The Ending C path—from the title screen through apartment exploration and narrative branching to the final bad ending—is implemented in Godot 4.7 with core narrative and state smoke tests; the project is now entering manual playthrough, performance, and export validation.',
      zh: 'Ending C 的标题—公寓探索—叙事分支—坏结局流程已在 Godot 4.7 中接入，并配有核心叙事与状态烟雾测试；当前进入人工通关、性能与导出验证阶段。',
    },
    nextStep: {
      en: 'Next, I will validate the full flow in a windowed build, benchmark Compatibility-renderer performance, and test Windows/macOS exports before completing Endings A/B and replacing the procedural art and audio placeholders.',
      zh: '下一步优先完成窗口模式全流程通关、Compatibility 渲染性能基准和 Windows/macOS 导出验证，再补全 Ending A/B 并替换程序化音画占位资源。',
    },
    status: 'in-development',
    github: 'https://github.com/Keng0nion/velvet-ember-demo',
    featured: false,
    accent: 'rose',
    index: '03',
  },
  {
    slug: 'netrunner-security-monitor',
    name: 'NETRUNNER',
    kicker: { en: 'Local security observation', zh: '本地安全观测系统' },
    short: {
      en: 'A macOS-focused local security observation tool with historical comparison, evidence storage, and explainable risk prioritization.',
      zh: '一个面向 macOS 的本地安全观测工具，支持历史比较、证据存储和可解释风险排序。',
    },
    description: {
      en: 'NETRUNNER is a macOS local security observation tool for networks and devices the user owns or is authorized to assess. It collects ARP / socket, LAN, Wi-Fi, Bluetooth, Nmap, Masscan, Nikto, and OSINT evidence, stores raw files plus normalized SQLite history, and compares runs for new assets, changed ports, and persistent exposure. It outputs explainable 0–10 risk-priority reports with data-quality warnings; it is not real-time intrusion detection or proof that a device is dangerous or safe.',
      zh: 'NETRUNNER 是一个面向 macOS 的本地安全观测工具，只用于用户拥有或已获授权评估的网络和设备。它收集 ARP / Socket、局域网、Wi-Fi、蓝牙、Nmap、Masscan、Nikto 和 OSINT 证据，保存原始文件与 SQLite 规范化历史，并通过历史比较发现新资产、端口变化和持续暴露。它输出带数据质量提示的 0–10 可解释风险优先级报告；这不是实时入侵检测，也不能证明设备一定危险或安全。',
    },
    skills: {
      en: 'Data modeling, security reasoning, explainable risk prioritization, and failure semantics / evidence integrity.',
      zh: '数据建模、安全推理、可解释风险优先级排序，以及失败语义与证据完整性。',
    },
    progress: {
      en: 'The core pipeline for local collection, normalized SQLite storage, historical baselines, and explainable threat prioritization is implemented with offline protocol and data-layer tests; the project is now moving into live macOS and dual-architecture packaging validation.',
      zh: '本地采集、SQLite 规范化、历史基线比较与可解释威胁评分的核心链路已实现，并配有离线协议与数据层测试；当前进入真实 macOS 环境和双架构打包验证阶段。',
    },
    nextStep: {
      en: 'Next, I will run at least two consecutive `home` collections on real macOS hardware to validate historical baselines and data coverage, then build and verify the `arm64` and `x86_64` collector artifacts.',
      zh: '下一步将在真实 macOS 环境连续运行至少两次 `home` 采集以验证历史基线和数据覆盖率，并构建、检查 `arm64` 与 `x86_64` 采集器产物。',
    },
    quickStartLabel: {
      en: 'One-command setup and local report',
      zh: '一键安装并生成本地报告',
    },
    quickStartCommand: {
      en: 'git clone https://github.com/Keng0nion/netrunner-security-monitor.git NETRUNNER && cd NETRUNNER && python3 source/netrunner.py collect --profile home && python3 source/netrunner.py report',
      zh: 'git clone https://github.com/Keng0nion/netrunner-security-monitor.git NETRUNNER && cd NETRUNNER && python3 source/netrunner.py collect --profile home && python3 source/netrunner.py report',
    },
    quickStartNote: {
      en: 'Run only on your own or explicitly authorized network. Requires Python 3 and Node.js 18+; Nmap, Masscan, Nikto, and TheHarvester remain optional extended collectors.',
      zh: '仅在自己拥有或明确获授权的网络中运行。需要 Python 3 和 Node.js 18+；Nmap、Masscan、Nikto 和 TheHarvester 仍是可选扩展采集器。',
    },
    status: 'optimizing',
    github: 'https://github.com/Keng0nion/netrunner-security-monitor',
    featured: false,
    accent: 'amber',
    index: '04',
  },
  {
    slug: 'handheld-matrix',
    name: 'Handheld Matrix',
    kicker: { en: 'Device comparison dashboard', zh: '设备筛选与对比仪表盘' },
    short: {
      en: 'A published GitHub Pages web tool for filtering, ranking, and comparing handheld gaming devices across hardware, display, battery, value, and portability.',
      zh: '一个已发布到 GitHub Pages 的掌机挑选网站，可从硬件、屏幕、续航、性价比和便携性等维度筛选、推荐与对比设备。',
    },
    description: {
      en: 'Handheld Matrix is a published static web tool for choosing handheld gaming devices. It uses an eight-device sample dataset with search, category filters, price and weight limits, quick filters, preference profiles, fit-score ranking, and up to four-device comparison. The result is a GitHub Pages selector with a comparison table and six-axis radar chart; data-source and scoring documentation are the next UX improvements.',
      zh: 'Handheld Matrix 是一个已经发布的静态网页工具，用于挑选掌上游戏设备。它使用 8 台示例设备数据，支持搜索、设备类型筛选、价格与重量限制、快捷筛选、偏好画像、匹配分排序，以及最多 4 台设备对比。最终产物是一个带对比表和六维雷达图的 GitHub Pages 选择器；数据来源和评分说明是下一步体验优化重点。',
    },
    skills: {
      en: 'Information architecture, filtering/comparison UX, preference-based ranking, data visualization, static-site release engineering, and frontend state design.',
      zh: '信息架构、筛选与对比体验、基于偏好的推荐排序、数据可视化、静态网站发布工程，以及前端状态设计。',
    },
    progress: {
      en: 'A bilingual hosted web release is now integrated into the portfolio at `/handheld-matrix/` with local static data, preference profiles, ranked recommendations, filtering, comparison tables, and a six-axis radar view.',
      zh: '双语线上网页版本已接入官网 `/handheld-matrix/`，支持本地静态数据、偏好画像、推荐排序、筛选、对比表格和六维雷达图。',
    },
    nextStep: {
      en: 'Next, I will document data sources, scoring basis, and update dates, then add share/export behavior and browser smoke tests for the hosted page.',
      zh: '下一步将补充数据来源、评分依据和更新时间说明，并为线上页面加入分享/导出功能与浏览器烟雾测试。',
    },
    status: 'optimizing',
    github: 'https://github.com/Keng0nion/HANDHELD-MATRIX-V3.0',
    homepage: 'https://keng0nion.github.io/handheld-matrix/',
    featured: false,
    accent: 'violet',
    index: '05',
  },
  {
    slug: 'fifteen-day-frontline',
    name: 'Fifteen-Day Frontline',
    kicker: { en: 'WebGL survival shooter prototype', zh: 'WebGL 战场生存射击原型' },
    short: {
      en: 'A browser-based Three.js battlefield survival shooter prototype with a large 3D map, squad AI, resource scavenging, injuries, and a 15-day survival objective.',
      zh: '一个基于 Three.js 的网页端 3D 战场生存射击原型，包含大地图、小队 AI、物资搜刮、伤病系统和 15 天生存目标。',
    },
    description: {
      en: 'Fifteen-Day Frontline is a browser-based Three.js / WebGL battlefield survival shooter prototype. It combines a large 3D map with day-night cycles and weather, multi-faction squad AI that can investigate gunfire, flank, suppress, and contest airdrops, hunting and looting for supplies, and survival statuses such as hunger, bleeding, fractures, infection, suppression, and health. The win condition is to survive 15 days or complete 5 system missions, while death returns the player directly to the main menu.',
      zh: '《十五日战线》是一个网页端 Three.js / WebGL 3D 战场生存射击原型。它结合大地图昼夜交替与天气、多阵营多小队战术 AI（枪声调查、包抄、压制、争夺空投）、狩猎与搜刮物资，以及饥饿、流血、骨折、感染、压制和血量等生存状态。目标是在战场中生存 15 天，或完成 5 个系统任务；死亡后会直接回到主界面。',
    },
    skills: {
      en: 'Realtime interaction design, Three.js / WebGL scene assembly, game-state systems, tactical AI behavior, survival economy balancing, and static web game packaging.',
      zh: '实时交互设计、Three.js / WebGL 场景搭建、游戏状态系统、战术 AI 行为、生存资源平衡，以及静态网页游戏发布。',
    },
    progress: {
      en: 'The core static web build is available with movement, combat, tactical AI, looting and hunting, survival status rules, eight weapon slots, and medical / food / ammo interactions; it is now being optimized for balance, performance, feedback, and GitHub Pages polish.',
      zh: '核心静态网页版本已经具备移动、战斗、战术 AI、搜刮与狩猎、生存状态规则、8 个武器栏，以及医疗 / 食物 / 弹药交互；当前进入平衡性、性能、反馈和 GitHub Pages 发布体验优化阶段。',
    },
    nextStep: {
      en: 'Next, I will tune encounter pacing and resource balance, improve input and onboarding feedback, profile browser performance, and verify the hosted Pages route across desktop browsers.',
      zh: '下一步将调整遭遇节奏与资源平衡，改善操作和新手引导反馈，分析浏览器性能，并在桌面浏览器中验证 GitHub Pages 访问路径。',
    },
    status: 'optimizing',
    github: 'https://github.com/Keng0nion/fifteen-day-frontline',
    homepage: 'https://keng0nion.github.io/fifteen-day-frontline/',
    featured: false,
    accent: 'amber',
    index: '06',
  },
  {
    slug: 'xuewu',
    name: '雪屋 Igloo',
    kicker: { en: 'Private chat over Tor', zh: '经 Tor 直连的保密聊天室' },
    short: {
      en: 'A private chat room that runs on your own computer over Tor: end to end encrypted, memory only, and gone when you close it.',
      zh: '一个跑在自己电脑上、经 Tor 直连的保密聊天室：端到端加密、只存内存，关闭即消失。',
    },
    description: {
      en: 'Igloo is a macOS app for private chat rooms that live on the owner’s own computer instead of a platform, with no official server anywhere. The room is published as a Tor hidden service, so participants never learn each other’s IP addresses, and messages are encrypted end to end, so even the host only relays ciphertext. Entry needs a privately shared card plus a password that rotates on the host’s screen every five minutes; kicking someone rekeys the room, and old cards stop working at once. Messages live only in memory, dissolve after 15 minutes, and are cleared for everyone when the room closes. Anti leak measures include screen recording detection that frosts the chat into snowfall, per viewer watermarks, and copy broadcast. The published v0.1.0 public beta is an unsigned Apple Silicon .dmg with Tor embedded, and the official site states its real device results along with what it admits it cannot do.',
      zh: '雪屋（Igloo）是一个跑在自己电脑上的保密聊天室：没有平台，也没有官方服务器。房间以 Tor 隐藏服务发布，屋里的人互相看不到 IP，消息端到端加密，连房主的电脑也只转发密文。进房需要私下发的名片，加上房主屏幕上每 5 分钟自动轮换的密码；踢人即换钥匙，旧名片立刻作废。消息只存内存、15 分钟后自动溶解，关闭房间时全员内容一起清毁。反泄漏措施包括录屏侦测触发雪花自遮蔽、每个观看者自己的水印，以及复制内容时全屋广播。v0.1.0 公开测试版以内嵌 Tor 的 .dmg 发布（Apple Silicon，未签名）；官网列出了真机实测结果，也如实写明它挡不住什么。',
    },
    skills: {
      en: 'Privacy engineering, Tor hidden service networking, end to end encryption workflows, real device acceptance testing, and communicating honest capability boundaries.',
      zh: '隐私工程、Tor 隐藏服务组网、端到端加密流程、真机验收测试，以及如实表达能力边界。',
    },
    progress: {
      en: 'The v0.1.0 public beta is downloadable for Apple Silicon macOS with Tor embedded. Acceptance tests from the packaged build cover creating a room, joining, kicking, rejecting expired cards, copy broadcast, and message encryption, and a residue scan after closing the room found zero plaintext traces on disk.',
      zh: 'v0.1.0 公开测试版已可供 Apple Silicon macOS 下载，安装包内嵌 Tor。打包版验收覆盖建房、连入、踢人、旧名片拒绝、复制广播与消息加密；关闭房间后的残留扫描为零明文命中。',
    },
    nextStep: {
      en: 'Next, I will keep expanding real device coverage and decide whether to pursue Apple signing and notarization, then consider builds beyond Apple Silicon macOS.',
      zh: '下一步继续扩大真机覆盖，并权衡是否投入 Apple 签名与公证，之后考虑 Apple Silicon macOS 之外的打包。',
    },
    status: 'optimizing',
    github: 'https://github.com/Keng0nion/xuewu',
    homepage: 'https://keng0nion.github.io/xuewu/',
    githubLabel: { en: 'View GitHub repo', zh: '查看 GitHub 仓库' },
    featured: false,
    accent: 'ice',
    index: '07',
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const statusLabels: Record<Locale, Record<ProjectStatus, string>> = {
  en: { completed: 'Completed', 'in-development': 'In development', optimizing: 'Optimizing' },
  zh: { completed: '完成', 'in-development': '开发中', optimizing: '优化中' },
};

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
