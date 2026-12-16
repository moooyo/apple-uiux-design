export interface DesignGuideItem {
  id: string;
  category: 'case' | 'essay' | 'skill';
  topic: 'UI/UX' | 'Logo' | 'Brand VI' | 'UI Motion';
  metric: string;
  metricUnitZh: string;
  metricUnitEn: string;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  rulesZh: string[];
  rulesEn: string[];
  aiPrompt: string;
}

export interface SceneKitItem {
  id: string;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  badgeZh: string;
  badgeEn: string;
  slugs: string[];
  assemblyPromptZh: string;
  assemblyPromptEn: string;
}

export const DESIGN_GUIDES: DesignGuideItem[] = [
  {
    id: 'color-90-8-2',
    category: 'essay',
    topic: 'UI/UX',
    metric: '90/8/2',
    metricUnitZh: '色彩克制比',
    metricUnitEn: 'Color Restraint Ratio',
    titleZh: '90/8/2 Apple Liquid Glass 色彩纪律',
    titleEn: '90/8/2 Apple Liquid Glass Color Discipline',
    summaryZh: '遵循 Apple HIG：默认无色玻璃自动借取底层色彩，工具栏图标单色呈现，仅唯一主操作使用官方 iOS 26 蓝（#0088FF / #0091FF）着色，并内置四态无障碍色板。',
    summaryEn: 'Aligned with Apple HIG: uncolored Liquid Glass picks up underlying color, monochrome secondary icons, single prominent action tinted in official iOS 26 Blue (#0088FF / #0091FF), and full 4-state accessibility colors.',
    rulesZh: [
      '浅色画布使用 #FFFFFF + #F5F5F7 + #EFEFF4 中性层级；浮层按 Regular（常规清晰）/ Clear（富媒体透明，亮底叠加 35% 暗幕）/ Prominent（唯一主操作着色）三档区分。',
      '暗色舞台锚定 #050507 / #09090B OLED 黑曜石基底，卡片层级每次仅提亮 +4% 亮度。',
      '主品牌强调色采用 Apple 官方 iOS 26 蓝（浅色 #0088FF / 暗色 #0091FF / 高对比浅色 #1E6EF4 / 高对比暗色 #5CB8FF），语义绿 #34C759 / #30D158，并完整响应 prefers-contrast: more 与 prefers-reduced-transparency: reduce。',
    ],
    rulesEn: [
      'Use #FFFFFF / #F5F5F7 / #EFEFF4 neutral light surfaces and 3 official Liquid Glass variants: Regular (legibility), Clear (+35% dark dimming over bright media), and Prominent (single primary action).',
      'Dark OLED stage anchors at #050507 / #09090B with +4% luminance elevation steps.',
      'Use official iOS 26 Blue (#0088FF light / #0091FF dark / #1E6EF4 HC light / #5CB8FF HC dark) strictly for the primary action, monochrome icons by default, and support prefers-contrast: more + prefers-reduced-transparency: reduce.',
    ],
    aiPrompt: 'Apply Apple iOS 26 Liquid Glass color discipline: uncolored glass by default with monochrome icons, single prominent CTA in official iOS 26 Blue (#0088FF light / #0091FF dark), 3 material variants (Regular, Clear with 35% dark dimming over bright media, Prominent), plus prefers-contrast: more (#1E6EF4 / #5CB8FF) and prefers-reduced-transparency: reduce opaque fallbacks.',
  },
  {
    id: 'spring-240ms',
    category: 'essay',
    topic: 'UI Motion',
    metric: '240ms',
    metricUnitZh: '阻尼弹簧窗口',
    metricUnitEn: 'Damped Spring Window',
    titleZh: '240ms 黄金阻尼弹簧与速度连续性',
    titleEn: '240ms Golden Damped Spring & Velocity Continuity',
    summaryZh: '抛弃线性与固定时长重置：所有滑块、胶囊指示器与浮层均通过阻尼弹簧实时接管当前速度，打断依然丝滑。',
    summaryEn: 'Replace fixed duration resets with velocity-preserving damped springs so rapid re-triggers stay physically continuous.',
    rulesZh: [
      '常用物理参数：stiffness 260–340、damping 22–28、mass 1，落位约 220–280ms。',
      '只对 GPU 合成属性（transform、opacity）施加高频动画，杜绝 layout thrashing。',
      '指针释放后继承实时滑动速度（pointer velocity），形成自然惯性与弹性回弹。',
    ],
    rulesEn: [
      'Baseline spring: stiffness 260-340, damping 22-28, mass 1 (~240ms settle).',
      'Animate exclusively GPU-composited properties (transform, opacity).',
      'Inject pointer release velocity directly into spring state for seamless inertia.',
    ],
    aiPrompt: 'Use critically/slightly under-damped spring physics (stiffness: 280, damping: 24, ~240ms settle), preserve pointer velocity on interrupt, and animate only transform/opacity.',
  },
  {
    id: 'concentric-r-p',
    category: 'essay',
    topic: 'UI/UX',
    metric: 'R+P',
    metricUnitZh: '同心圆角几何',
    metricUnitEn: 'Concentric Radius Formula',
    titleZh: 'R_outer = R_inner + P 同心圆角律',
    titleEn: 'Concentric Geometry (R_outer = R_inner + P)',
    summaryZh: '嵌套卡片与内嵌按钮的圆角保持严格数学同心关系，彻底消除视觉拐角挤压或发尖感。',
    summaryEn: 'Maintain strict mathematical concentricity between outer containers and nested controls so corners feel optically balanced.',
    rulesZh: [
      '20px 卡片舞台内嵌 8px 边距按钮时，内部圆角设为 12px。',
      '大尺寸浮层采用 20px–28px 圆角，微芯片与工具栏采用 9999px 完全胶囊。',
      '搭配 1px 半透明发丝描边（rgba(0,0,0,0.08–0.11)）强化精密轮廓。',
    ],
    rulesEn: [
      'Inside a 20px container with 8px padding, use a 12px inner radius.',
      'Use 20-28px for floating frames and 9999px full capsules for pills and toolbars.',
      'Pair concentric radii with 1px translucent hairline rings for crisp edge definition.',
    ],
    aiPrompt: 'Enforce concentric border radii (R_outer = R_inner + Padding) and 1px translucent hairline rings (rgba(0,0,0,0.09) light / rgba(255,255,255,0.11) dark).',
  },
  {
    id: 'press-097',
    category: 'essay',
    topic: 'UI Motion',
    metric: '0.97',
    metricUnitZh: '按压触觉景深',
    metricUnitEn: 'Tactile Press Scale',
    titleZh: '0.97 触觉按压缩放纪律',
    titleEn: '0.97 Tactile Press Depth Discipline',
    summaryZh: '所有主要按钮、卡片与磁吸控件在 pointerdown 时在 80ms 内微缩至 0.97，松手弹簧回弹，模拟物理微动开关阻尼。',
    summaryEn: 'Compress interactive buttons and tiles to scale(0.97) over ~80ms on pointer-down, then spring back cleanly on release.',
    rulesZh: [
      '禁止夸张的 0.85 卡通缩放，坚持 0.96–0.98 精密硬件微动区间。',
      '大面积卡片采用 0.985 微妙下沉，小型胶囊按钮采用 0.97。',
      '按压时同步微降阴影扩散并增强顶部内阴影，增强实体感。',
    ],
    rulesEn: [
      'Avoid cartoonish 0.85 scaling; keep press compression in the 0.96-0.98 precision range.',
      'Use 0.985 for large tiles and 0.97 for compact pill controls.',
      'Tighten shadow spread subtly on active press for grounded tactile feel.',
    ],
    aiPrompt: 'Apply 0.97 tactile press scale over 80ms on pointer-down with damped spring release on all interactive buttons and tiles.',
  },
  {
    id: 'webgl2-sdf',
    category: 'case',
    topic: 'UI Motion',
    metric: '1.12×',
    metricUnitZh: '三通道物理色散',
    metricUnitEn: 'RGB Edge Dispersion',
    titleZh: '单 Pass WebGL2 SDF 液态玻璃光学原理',
    titleEn: 'Single-Pass WebGL2 SDF Liquid Glass Optics',
    summaryZh: '超越普通 CSS backdrop-filter：用解析 SDF 法线计算凸面折射、1.12/1.00/0.88 克制色散、Smooth-Min 液滴融合与双方向 Fresnel 高光。',
    summaryEn: 'Go beyond CSS blur: analytical SDF normals drive convex refraction, restrained 1.12/1.00/0.88 chromatic split, smooth-min fusion, and dual Fresnel specular rims.',
    rulesZh: [
      '通过 DPR 感知离屏 2D Canvas 烘焙文字与矢量图标纹理，确保 Retina 锐利度。',
      'UV 坐标按画布宽高比归一化，避免移动端竖屏椭圆畸变。',
      '边缘折射遵循 pow(edgeT, 2.05) 凸透镜曲线，中心轻度径向放大。',
    ],
    rulesEn: [
      'Bake crisp typography and vectors onto DPR-aware offscreen 2D canvas textures.',
      'Normalize UV space by viewport aspect ratio to prevent portrait distortion.',
      'Use pow(edgeT, 2.05) bevel refraction with gentle center radial magnification.',
    ],
    aiPrompt: 'Implement single-pass WebGL2 SDF liquid glass: capsule/circle smooth-min blending, pow(edgeT, 2.05) convex normal refraction, 1.12/1.00/0.88 RGB dispersion, and dual-direction Fresnel rim specular highlights.',
  },
  {
    id: 'uiux-130-terms',
    category: 'skill',
    topic: 'UI/UX',
    metric: '130',
    metricUnitZh: '设计工程词典',
    metricUnitEn: 'UI/UX Craft Terms',
    titleZh: 'AI 设计提示词高频精准术语表',
    titleEn: 'Precision UI/UX Vocabulary for AI Prompting',
    summaryZh: '用精确的光学、材质与排印术语（tabular-nums、hairline rim、object constancy、magnetic detent）替代模糊的“好看/高级”。',
    summaryEn: 'Replace vague adjectives with exact engineering vocabulary—tabular-nums, hairline rim, object constancy, magnetic detent.',
    rulesZh: [
      '数字滚动与仪表盘强制启用 font-variant-numeric: tabular-nums 防止宽度抖动。',
      '状态切换优先使用“对象恒常性（Object Constancy）”原地变形，而非卸载重建。',
      '拖拽与滑杆强制使用 Pointer Capture（setPointerCapture），高速拖出边界不断触。',
    ],
    rulesEn: [
      'Always enforce font-variant-numeric: tabular-nums on live counters and gauges.',
      'Prefer in-place Object Constancy morphs over abrupt unmount/remount swaps.',
      'Bind setPointerCapture on every slider, dial, and draggable lens.',
    ],
    aiPrompt: 'Enforce tabular-nums for all dynamic numbers, Object Constancy morphing for state transitions, and Pointer Capture with magnetic detents on stepped controls.',
  },
  {
    id: 'stroke-1-1',
    category: 'essay',
    topic: 'Logo',
    metric: '1:1',
    metricUnitZh: '光学描边均衡',
    metricUnitEn: 'Optical Stroke Parity',
    titleZh: '1:1 图标与字标光学视差校准',
    titleEn: '1:1 Icon & Wordmark Optical Alignment',
    summaryZh: '几何居中不等于视觉居中：播放三角形、箭头和圆形字标需做 +1px~+1.5px 光学重心补偿。',
    summaryEn: 'Geometric center is not optical center: play triangles, chevrons, and circular glyphs require subtle optical centroid offsets.',
    rulesZh: [
      '16px–20px 界面图标保持 1.5px–1.75px 统一描边与 round linecap/linejoin。',
      '播放按钮三角形向右偏移 1.2px 以抵消左侧视觉重量。',
      '卡片标题与主副标严格使用负字距微调（-0.01em 至 -0.03em）。',
    ],
    rulesEn: [
      'Standardize 16-20px UI icons at 1.5-1.75px stroke with rounded caps and joins.',
      'Offset play triangles +1.2px right to balance perceived visual mass.',
      'Apply subtle negative tracking (-0.01em to -0.03em) on display and card titles.',
    ],
    aiPrompt: 'Standardize icon stroke weights at 1.5-1.75px with round caps, optically center asymmetric glyphs like play triangles, and tighten display tracking (-0.02em).',
  },
  {
    id: 'brand-vi-mono',
    category: 'case',
    topic: 'Brand VI',
    metric: '4%',
    metricUnitZh: '暗色表面阶梯',
    metricUnitEn: 'Dark Elevation Step',
    titleZh: 'OLED 暗黑品牌视觉阶梯规范',
    titleEn: 'OLED Obsidian Brand Surface Elevation',
    summaryZh: '在纯黑舞台中不依赖沉重投影，而是用 +4% 递增中性灰阶与 1px 顶部微光边线勾勒工业硬件立体感。',
    summaryEn: 'In OLED dark themes, define spatial hierarchy through +4% luminance increments and 1px top-lit hairlines instead of muddy drop shadows.',
    rulesZh: [
      '层级阶梯：#050507 舞台 -> #141416 基础卡片 -> #1C1C1E 抬升面板 -> #2C2C2E 活跃控件。',
      '顶部边缘叠加 1px rgba(255,255,255,0.14) 高光模拟上方环境光反射。',
      '文字对比度控制：主文字 #F5F5F7，次级说明 #A1A1A6，禁用纯白眩光大色块。',
    ],
    rulesEn: [
      'Surface ladder: #050507 canvas -> #141416 card -> #1C1C1E raised -> #2C2C2E active.',
      'Add a 1px rgba(255,255,255,0.14) top-lit rim to convey physical chamfer.',
      'Keep primary copy at #F5F5F7 and secondary at #A1A1A6 to prevent OLED halation.',
    ],
    aiPrompt: 'Structure dark mode surfaces using +4% luminance steps (#050507 -> #141416 -> #1C1C1E -> #2C2C2E) with 1px top-lit rgba(255,255,255,0.14) borders.',
  },
];

export const SCENE_KITS: SceneKitItem[] = [
  {
    id: 'flagship-saas',
    titleZh: '旗舰 SaaS 官网套件',
    titleEn: 'Flagship SaaS Landing Kit',
    subtitleZh: '面向新一代工具与产品发布的 5 件高质感交互组合：聚光导航、磁吸 CTA、暗夜聚光网格、价格切换卡与指令搜索栏。',
    subtitleEn: '5 cohesive launch-grade interactions: spotlight nav, specular CTA, obsidian bento grid, billing toggle, and command bar.',
    badgeZh: '5 件组合 · 官网首选',
    badgeEn: '5 Components · Launch',
    slugs: [
      'motion-spotlight-nav',
      'motion-specular-cta',
      'motion-specular-bento',
      'motion-billing-toggle',
      'motion-specular-command',
    ],
    assemblyPromptZh: '请将这 5 个组件整合为一个高克制 Apple-Gallery 风格的 SaaS 落地页：顶部使用聚光灯跟随导航与光学指令栏，Hero 主按钮使用磁吸高光 CTA，中段用暗夜聚光 Bento 卡片展示核心能力，定价区使用月付/年付液态翻滚价格卡。',
    assemblyPromptEn: 'Assemble these 5 components into a cohesive Apple-Gallery SaaS landing page with unified 90/8/2 color discipline and 240ms damped springs.',
  },
  {
    id: 'ai-agent-workspace',
    titleZh: 'AI 智能体工作台套件',
    titleEn: 'AI Agent Workspace Kit',
    subtitleZh: '打造一线 AI 对话与 Agent 编排界面的 5 件核心组件：思维链流光胶囊、多模型折射棱镜、流体声球、流式终端光标与工具调用折叠条。',
    subtitleEn: '5 essential AI UX building blocks: thinking pill, model prism switcher, fluid voice orb, streaming cursor, and agent tool trace.',
    badgeZh: '5 件组合 · AI 交互',
    badgeEn: '5 Components · AI UX',
    slugs: [
      'motion-ai-thinking-pill',
      'motion-model-prism',
      'motion-voice-orb',
      'motion-streaming-terminal',
      'motion-agent-tool-trace',
    ],
    assemblyPromptZh: '请将这 5 个 AI 交互组件集成为完整的 Agent 对话工作台：顶栏放置多模型折射棱镜，回复流展示流光思维链与工具调用轨迹，流式代码块使用高光终端光标，底部融合流体语音声球输入。',
    assemblyPromptEn: 'Integrate these 5 AI motion components into a unified Agent workspace with streaming output, model prism switching, reasoning trace, and reactive voice orb.',
  },
  {
    id: 'pricing-checkout',
    titleZh: '定价与极速结账套件',
    titleEn: 'Pricing & Checkout Kit',
    subtitleZh: '提升转化率与信任感的金融级交互组合：弹性用量算费标尺、黑曜石 3D 卡片、安全码翻面验卡、极速支付浮层与光学涟漪核验印章。',
    subtitleEn: 'High-trust fintech conversion flow: usage quota slider, obsidian 3D card, CVV flip verifier, express pay sheet, and optical payment seal.',
    badgeZh: '5 件组合 · 金融转化',
    badgeEn: '5 Components · Checkout',
    slugs: [
      'motion-quota-slider',
      'motion-obsidian-card',
      'motion-cvv-card-flip',
      'motion-express-pay-sheet',
      'motion-payment-seal',
    ],
    assemblyPromptZh: '请将这 5 个组件串联为流畅的定价与支付流程：左侧滑块动态计算阶梯用量费用，右侧展示黑曜石 3D 卡与 CVV 翻转输入，提交后呼出极速支付确认并以光学涟漪印章完成核验。',
    assemblyPromptEn: 'Connect these 5 fintech components into a cohesive pricing-to-checkout experience with rolling tabular numerals and confident tactile confirmation.',
  },
  {
    id: 'liquid-glass-starter',
    titleZh: 'Liquid Glass 液态玻璃起步包',
    titleEn: 'Liquid Glass Starter Kit',
    subtitleZh: '基于单 Pass WebGL2 SDF 光学引擎的 5 件苹果标志性液态玻璃控件：放大 Dock、快捷分享栏、弹性音量胶囊、黑曜石灵动岛与分段胶囊。',
    subtitleEn: '5 flagship single-pass WebGL2 SDF Liquid Glass controls: magnifying dock, share sheet, elastic volume capsule, flight dynamic island, and segmented capsule.',
    badgeZh: '5 件组合 · WebGL2 SDF',
    badgeEn: '5 Components · WebGL2',
    slugs: [
      'apple-glass-dock',
      'apple-glass-share-sheet',
      'apple-glass-volume-capsule',
      'apple-glass-flight-island',
      'motion-segmented-capsule',
    ],
    assemblyPromptZh: '请使用统一的单 Pass WebGL2 SDF 液态玻璃材质规范（1.12/1.00/0.88 色散、双 Fresnel 高光、速度拉伸弹簧），将这 5 个 iOS/macOS 旗舰控件组合为演示面板。',
    assemblyPromptEn: 'Combine these 5 single-pass WebGL2 SDF Liquid Glass widgets into an Apple-grade interactive showcase sharing unified refraction and spring dynamics.',
  },
];
