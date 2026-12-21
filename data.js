/**
 * 任锦雯个人作品集结构化数据
 * 如需修改邮箱、补充项目线上链接或更新文案，直接编辑本文件即可。
 */
window.PORTFOLIO_DATA = {
  profile: {
    initials: "RJW",
    name: "任锦雯",
    englishTitle: "Product Intern",
    chineseTitle: "产品实习生",
    badgeText: "HELLO / 你好 · 一周内到岗（无课业冲突）· 寻找产品实习",
    summary:
      "山东大学国际商务硕士在读，兼具 B 端渠道运营实战与 0-1 AI 产品独立落地经验。独立负责两款 AI 产品从竞品分析、MVP 定义、Vibe Coding 搭建到评测选型与兜底迭代，擅长划清 AI 与规则边界，让结论可回查、数字有护栏。",
    tags: ["AI 产品设计", "Vibe Coding", "评测与兜底", "渠道运营", "用户洞察"],
    availability: "一周内到岗（无课业冲突）· 可实习 6 个月，5 天/周",
    email: "18873157358@163.com",
    resumePdf: "./assets/resume.pdf?v=20261221",
    resumeDownloadName: "山东大学-任锦雯-产品实习生.pdf",
    portraitSrc: "./assets/portrait.png",
    nowCard: {
      eyebrow: "NOW",
      title: "AI × 可信产品落地",
      desc: "一周内到岗（无课业冲突）"
    }
  },

  /* 01 / 项目经历（与新版简历「项目经历」1:1 对齐） */
  projects: [
    {
      id: "zhizhenshi",
      index: "01",
      shortName: "职诊室",
      folderCategory: "AI 产品 · 0-1 负责人",
      title: "职诊室 · 求职能力诊断 AI 产品",
      role: "独立 0-1 产品负责人",
      period: "2026.10 — 2026.12",
      theme: "lavender",
      oneLiner:
        "面向实习/转岗求职者，做同输入竞品分析定位行业体验缺口，界定 MVP 边界并用 Codex 完成全栈开发与上线。",
      heroMetric: "44 例 → 1 例",
      heroMetricLabel: "严重误判压降",
      secondaryMetric: "300 条盲测",
      secondaryMetricLabel: "定位弱证据 P0 短板",
      indexMetric: "44 例 → 1 例",
      indexMetricNote: "严重误判压降 · 300 条盲测",
      indexActionLabel: "打开网页",
      folderActionLabel: "打开网页",
      folderActionUrl: "https://zhizhenshi.dpdns.org:8443/",
      previewSlips: [
        {
          tag: "评测选型",
          title: "严重误判 44 例 → 1 例",
          sub: "四维对比纯规则、关键词与 5 款候选模型 · 先过评测再发布"
        },
        {
          tag: "盲测与兜底",
          title: "300 条独立盲测定位 P0",
          sub: "弱证据判定 46.7% · 异常回退本地规则 · 漏答补问重试"
        }
      ],
      highlights: [
        {
          label: "竞品与 MVP",
          value: "同输入竞品分析定位「原文回查 + 补强计划 + 可纠错」缺口，输出交互方案与迭代 PRD，用 Codex 全栈上线"
        },
        {
          label: "评测与选型",
          value: "搭建评测集与 Badcase 机制，四维对比纯规则、关键词与 5 款模型，将严重误判由 44 例压降至 1 例"
        },
        {
          label: "兜底与迭代",
          value: "建立 Prompt 版本管理与「先过评测再发布」，300 条盲测定位弱证据（46.7%）为下期 P0；完善回退与复核入口"
        }
      ],
      flowSteps: [
        { step: "01", title: "JD 拆解", desc: "结构化抽取岗位核心能力项" },
        { step: "02", title: "原文多引用回查", desc: "逐条定位简历原文证据片段" },
        { step: "03", title: "强/弱/无判定", desc: "模型判定 + 规则回退 + 可纠错" },
        { step: "04", title: "补强项目计划", desc: "输出可执行补强路径与复核入口" }
      ],
      caseStudyLabels: {
        block3: "03 评测驱动与模型选型",
        block5: "05 兜底体验与内测迭代"
      },
      caseStudy: {
        problem:
          "面向实习/转岗求职者「读不懂 JD、简历证据强弱不明、AI 建议过载难落地」的痛点，对主流产品做同输入竞品分析，定位行业普遍缺失「结论回查原文 + 项目补强计划 + 用户可纠错」的体验缺口。",
        solution:
          "据此界定 MVP 边界与核心闭环（JD 拆解 → 原文多引用回查 → 强/弱/无证据判定 → 补强项目计划），独立输出交互方案与后续迭代 PRD，并借助 Codex 完成全栈开发与上线。",
        aiBoundary:
          "针对大模型「胡编建议导致用户不信任」的核心风险，搭建业务评测集与 Badcase 分析机制，综合严重误判率、输出稳定性、响应延迟与单次调用成本，横向对比纯规则、关键词与 5 款候选模型后完成选型，将严重误判由 44 例压降至 1 例。",
        evaluation:
          "建立 Prompt 版本管理与「先过评测再发布」流程保障输出稳定，并通过 300 条独立盲测定位「弱证据判定（46.7%）」为最大短板，明确列为下期 P0 迭代需求。",
        trustAndLaunch:
          "设计服务或模型异常自动回退本地规则、漏答自动补问重试等降级兜底策略，完善隐私授权、额度管控、结果局限提示及人工复核/纠错入口；结合评测弱项与真实使用反馈完成多轮报告结构迭代优化。"
      },
      demoUrl: "https://zhizhenshi.dpdns.org:8443/",
      prdUrl: "https://my.feishu.cn/wiki/QYkKw2AfMiB5eyklXMWcuJcanne",
      prdLabel: "查看 v1.1.0 迭代 PRD"
    },
    {
      id: "genai-campus-insight",
      index: "02",
      shortName: "高校 AI 洞察",
      folderCategory: "用户研究 · 产品策略",
      title: "生成式 AI 高校场景用户洞察与产品策略",
      role: "核心成员 · 国家三等奖",
      period: "2023.11 — 2024.04",
      theme: "apricot",
      oneLiner:
        "基于 946 份有效问卷与深度访谈，运用聚类细分 4 类用户画像，输出产品优化与推广、拉新与留存方案。",
      heroMetric: "946 份",
      heroMetricLabel: "有效问卷 + 深度访谈",
      secondaryMetric: "国三",
      secondaryMetricLabel: "正大杯市场调查大赛",
      indexMetric: "946 份样本",
      indexMetricNote: "4 类画像聚类 · 正大杯国三",
      indexActionLabel: "复盘卡片",
      folderActionLabel: "打开档案",
      folderActionUrl: "",
      previewSlips: [
        { tag: "画像细分", title: "4 类用户画像", sub: "最大群体占 37.6%，定位 3 大核心顾虑" },
        { tag: "增长触达", title: "80.53% + 72.90%", sub: "新媒体与亲友推荐双引擎推广、拉新与留存" }
      ],
      highlights: [
        { label: "指标与样本", value: "搭建认知、场景、频次、满意度与顾虑五维指标，回收 946 份有效问卷并完成深度访谈" },
        { label: "画像与归因", value: "聚类细分 4 类画像（最大群体 37.6%），发现学科背景为最大差异变量、易用性与自我提升感驱动更强" },
        { label: "策略与成果", value: "输出学科案例库与「内容营销 + 口碑传播 + 反馈闭环」推广拉新留存方案，获正大杯国三" }
      ],
      flowSteps: [
        { step: "01", title: "五维指标体系", desc: "认知、场景、频次、满意度与顾虑" },
        { step: "02", title: "四类用户聚类", desc: "定位最大群体 37.6% 与三大顾虑" },
        { step: "03", title: "动机归因分析", desc: "易用性与自我提升感强于功能性" },
        { step: "04", title: "增长与触达方案", desc: "产品优化 + 推广、拉新与留存闭环" }
      ],
      caseStudyLabels: {
        block3: "03 用户核心洞察",
        block5: "05 增长策略与成果"
      },
      caseStudy: {
        problem:
          "围绕高校生成式 AI 使用痛点，不同学科学生的使用门槛、信任顾虑与真实需求差异显著，缺乏体系化的量化洞察支撑产品优化与增长策略。",
        solution:
          "搭建覆盖认知、场景、频次、满意度及顾虑的指标体系；基于 946 份有效问卷与深度访谈，精准定位「准确性、数据安全与过度依赖」三大核心顾虑。",
        aiBoundary:
          "运用聚类细分 4 类用户画像（乐享体验型 37.6%、传统高知型 25.4%、悦己精英型 22.0%、理性实际型 15.0%），归因发现「学科背景」是使用意愿最大差异变量，且「易用性与自我提升感」对采纳的驱动强于单纯的功能性。",
        evaluation:
          "结合「80.5% 新媒体 + 72.9% 亲友推荐」的多选题触达结构，设计「内容营销 + 口碑传播 + 用户反馈闭环」的推广、拉新与留存方案。",
        trustAndLaunch:
          "针对不同画像痛点与顾虑，输出学科案例库、结构化回答、低门槛引导及个性化功能等产品优化策略，助力团队获「正大杯」全国大学生市场调查与分析大赛国家三等奖。"
      },
      demoUrl: ""
    }
  ],

  /* 02 / 实习经历（与新版简历「实习经历」1:1 对齐：含周报自动化工具 + 端午链路优化 + 数据复盘协同） */
  internship: {
    company: "三棵树涂料股份有限公司",
    role: "运营实习生",
    period: "2026.03 — 2026.08",
    summary:
      "在真实 B 端渠道理解商业运转模式：一方面针对部门手工周报痛点从 0-1 落地多源 Excel 周报自动化工具并被正式采纳，另一方面统筹双渠道货盘策略、下单 SOP 与日常动销协同。",
    aiProject: {
      id: "weekly-report-ai",
      index: "01",
      shortName: "多源 Excel 周报工具",
      folderCategory: "AI 提效 0-1 落地 · 部门正式采纳",
      title: "多源 Excel 周报自动化工具",
      role: "AI 提效 0-1 落地 ｜ 部门正式采纳",
      period: "2026.03 — 2026.08",
      theme: "mint",
      oneLiner:
        "调研业务需求后放弃风险高的纯 LLM 直出方案，采用「规则引擎算账 + LLM 归因解读 + 幻觉护栏 + 人工终审」架构，借助 TRAE 搭建 Workflow 与脱敏 Demo，将周报产出由约 3 小时压缩至秒级。",
      heroMetric: "100%",
      heroMetricLabel: "关键数字一致率",
      secondaryMetric: "57.1% → 85.7%",
      secondaryMetricLabel: "20 期评测覆盖率",
      highlights: [
        {
          label: "架构决策",
          value: "放弃风险高的纯 LLM 直出，采用「规则引擎算账 + LLM 归因解读 + 幻觉护栏 + 人工终审」并用 TRAE 搭建"
        },
        {
          label: "幻觉治理",
          value: "通过 Prompt 溯源约束与异常兜底策略治理幻觉，配套脱敏 Demo 与导出前人工终审闭环"
        },
        {
          label: "评测与采纳",
          value: "20 期评测验证核心指标覆盖率 57.1% → 85.7%、关键数字一致率 100%，部门正式采纳并压缩至秒级"
        }
      ],
      flowSteps: [
        { step: "01", title: "多源表格输入", desc: "梳理多源经营周报与跨表口径" },
        { step: "02", title: "规则引擎算账", desc: "放弃纯 LLM 算账，确定性引擎锁值" },
        { step: "03", title: "LLM 归因 + 护栏", desc: "Prompt 溯源约束 + 幻觉护栏与异常兜底" },
        { step: "04", title: "人工终审交付", desc: "秒级出报告与脱敏 Demo 分层交付" }
      ],
      caseStudyLabels: {
        block3: "03 减少幻觉风险与兜底策略",
        block5: "05 业务价值与部门采纳"
      },
      caseStudy: {
        problem:
          "针对部门每周汇总多源经营周报耗时约 3 小时、跨表口径易错的痛点，调研业务需求后评估纯大模型直出存在较高数字幻觉风险，决定重构人机分工边界。",
        solution:
          "决策采用「规则引擎算账 + LLM 归因解读 + 幻觉护栏 + 人工终审」架构，借助 TRAE 完成 Workflow 搭建与公开脱敏 Demo，将约 3 小时手工整理压缩为秒级产出。",
        aiBoundary:
          "通过 Prompt 溯源约束与异常兜底策略治理幻觉，确保所有关键数值由规则引擎计算、LLM 专注归因解读，并在导出前设置人工终审闭环。",
        evaluation:
          "基于 20 期评测验证，核心指标覆盖率由 57.1% 提升至 85.7%，关键数字一致率达到 100%。",
        trustAndLaunch:
          "兼顾部门内部真实场景落地与对外脱敏 Demo 展示，最终被部门正式采纳并投入日常周报产出。"
      },
      demoUrl: "https://miaomiao041210.github.io/sks-ai-weekly-report/"
    },
    blocks: [
      {
        badge: "产品策略与链路优化",
        title: "48 款分层货盘与双渠道 SOP 落地",
        metric: "+94%",
        metricSub: "端午销售额同比增长",
        secondaryChips: ["48 款分层货盘", "双渠道 SOP", "整合版下单指引"],
        points: [
          "针对报货/领用双渠道 SKU 繁杂、信息分散、一线下单链路不清等痛点，基于往年销售数据与一线调研搭建 48 款分层货盘（按价格带/场景/人群锁定主推档位与卖点）。",
          "协同产品与供应链梳理双渠道 SOP 与整合版下单指引（集成卖点、价格、库存、运费），显著降低一线下单成本，推动端午销售额同比 +94%。"
        ]
      },
      {
        badge: "数据复盘与跨部门协同",
        title: "双渠道动销追踪与高效响应机制",
        metric: "10+",
        metricSub: "日均稳定支撑经销商下订",
        secondaryChips: ["双渠道销量追踪", "动态调整推广与排期", "群内快速响应机制"],
        points: [
          "负责报货、领用双渠道日常销量与动销数据追踪，基于数据复盘动态调整推广与排期策略。",
          "联动产品、供应链建立群内需求快速响应机制，日均稳定支撑 10+ 经销商高效下订。"
        ]
      }
    ]
  },

  education: [
    {
      school: "山东大学",
      degree: "国际商务 · 硕士研究生",
      period: "2026.09 — 2028.06",
      campusImage: "./assets/sdu-campus.jpg",
      logoImage: "./assets/sdu-logo.png",
      courses: "人工智能导论、中级国际经济学、国际商务、国际投资学",
      accent: "lavender"
    },
    {
      school: "湖南师范大学",
      degree: "国际经济与贸易 · 本科",
      gpaBadge: "GPA 4.08 · 2/55",
      period: "2022.09 — 2026.06",
      campusImage: "./assets/hnu-campus.jpg",
      logoImage: "./assets/hnu-logo.png",
      courses: "统计学、计量经济学、Python高级编程、微/宏观经济学、市场营销学",
      accent: "mint"
    }
  ],

  honorsAndCampus: {
    awards: [
      { level: "国家级三等奖", name: "“正大杯”全国大学生市场调查与分析大赛" },
      { level: "国家级立项", name: "大学生“三下乡”社会实践“财经报国青年力行”专项活动" },
      { level: "省级二等奖", name: "全国大学生电子商务“三创”挑战赛" }
    ],
    leadership: {
      title: "创业职场协会理事 & 创新创业中心副部长",
      stat1Value: "25+ 场",
      stat1Label: "累计策划执行活动",
      stat2Value: "3000+ 人次",
      stat2Label: "累计覆盖校园人群",
      desc: "从主题策划、资源对接到现场执行全链路参与，在高频跨团队协作中锻炼了需求拆解、排期统筹与强落地执行力。"
    }
  },

  profileCards: [
    {
      id: "ai-pm",
      category: "AI PRODUCT",
      tone: "lavender",
      title: "AI 评测与兜底设计",
      subtitle: "模型选型 · 幻觉治理 · 盲测迭代",
      badge: "核心能力",
      points: [
        "四维对比纯规则、关键词与 5 款候选模型（误判率/稳定性/延迟/成本），将严重误判由 44 例压降至 1 例",
        "建立 Prompt 版本管理与「先过评测再发布」，20 期周报评测覆盖率 57.1% → 85.7%、关键数字一致率 100%",
        "通过 300 条独立盲测定位弱证据判定（46.7%）为下期 P0，完善异常回退与人工复核兜底体验"
      ]
    },
    {
      id: "data-tools",
      category: "DATA & TOOLS",
      tone: "mint",
      title: "Vibe Coding 与工具栈",
      subtitle: "Vibe Coding · SQL · 墨刀 · Python",
      badge: "硬核技能",
      points: [
        "熟练使用 Vibe Coding（Codex / TRAE）、SQL 与墨刀，独立输出交互方案、迭代 PRD 并全栈上线",
        "本科修读统计学、计量经济学与 Python 高级编程，擅长聚类画像（946 份样本）与业务评测",
        "能从真实痛点出发快速完成 0-1 产品验证与部门可用的 MVP 交付"
      ]
    },
    {
      id: "languages",
      category: "LANGUAGES",
      tone: "apricot",
      title: "英语四六级",
      subtitle: "CET-4 / CET-6",
      badge: "语言基础",
      points: [
        "通过大学英语四、六级（CET-4 / CET-6），具备日常英文资料查阅与检索能力",
        "具备清晰的结构化书面表达能力，可独立输出 PRD、业务 SOP、评测口径与项目复盘文档"
      ]
    },
    {
      id: "business",
      category: "COMMERCIAL",
      tone: "rose",
      title: "商业运营与链路优化",
      subtitle: "分层货盘 · 双渠道 SOP · +94%",
      badge: "业务体感",
      points: [
        "在三棵树搭建 48 款分层货盘并梳理双渠道 SOP 与整合版下单指引，推动端午销售额同比 +94%",
        "日均稳定支撑 10+ 经销商高效下订，熟悉产品、供应链与一线渠道真实摩擦",
        "实习期间从一线周报痛点出发，0-1 落地自动化工具并被部门正式采纳"
      ]
    },
    {
      id: "leadership",
      category: "EXECUTION",
      tone: "lavender",
      title: "组织策划与推进力",
      subtitle: "25+ 场活动 · 覆盖 3000+ 人次",
      badge: "团队协作",
      points: [
        "担任创业职场协会理事 & 创新创业中心副部长",
        "累计策划执行 25+ 场校园与求职创业活动，覆盖 3000+ 人次",
        "擅长把复杂目标拆成清晰排期、明确责任与标准化执行清单"
      ]
    },
    {
      id: "availability",
      category: "READY TO JOIN",
      tone: "mint",
      title: "求职与到岗信息",
      subtitle: "一周内到岗（无课业冲突）· 6 个月 5 天/周",
      badge: "随时沟通",
      points: [
        "目标岗位：产品实习生",
        "到岗状态：一周内到岗（无课业冲突），可稳定实习 6 个月、5 天/周",
        "联系邮箱：18873157358@163.com"
      ]
    }
  ],

  interactiveDemos: {
    zhizhenshiSamples: [
      {
        id: "boundary",
        tab: "AI 架构与幻觉治理",
        jdLine: "需具备定义大模型应用边界、减少幻觉风险与设计降级兜底的能力",
        quote:
          "「放弃风险高的纯 LLM 直出方案，采用“规则引擎算账 + LLM 归因解读 + 幻觉护栏 + 人工终审”架构，20 期评测核心指标覆盖率 57.1% → 85.7%、关键数字一致率 100%。」",
        verdict: "强证据",
        verdictTone: "strong",
        plan: "面试时可重点拆解“为何放弃纯 LLM 直出”的产品取舍，以及 Prompt 溯源约束与异常兜底链路。"
      },
      {
        id: "eval",
        tab: "评测驱动与模型选型",
        jdLine: "能搭建结构化评测与 Badcase 机制，综合质量、延迟与成本完成模型选型",
        quote:
          "「综合严重误判率、输出稳定性、响应延迟与单次调用成本，横向对比纯规则、关键词与 5 款候选模型，将严重误判由 44 例压降至 1 例，并建立“先过评测再发布”流程。」",
        verdict: "强证据",
        verdictTone: "strong",
        plan: "补强项目计划：将 300 条独立盲测定位出的最大短板「弱证据判定（46.7%）」列为下期 P0 专项优化。"
      },
      {
        id: "growth",
        tab: "冷启动与商业化增长",
        jdLine: "具备面向 C 端用户的规模化投放或商业化转化闭环经验",
        quote:
          "「基于 946 份问卷输出推广、拉新与留存方案，并在三棵树 B 端渠道通过分层货盘与整合版下单指引推动端午销售额同比 +94%。」",
        verdict: "弱证据",
        verdictTone: "weak",
        plan: "补强项目计划：为现有职诊室线上版补齐埋点漏斗，记录 2 周真实留存与转化数据。"
      }
    ],
    // 以下全部取自脱敏合成示例周报（7月1日-7月28日），不含任何真实企业敏感数据
    weeklyReportStates: {
      raw: {
        label: "无护栏基线 (覆盖率 57.1%)",
        accuracy: 57.1,
        statusText: "20 期评测未加护栏，存在跨表口径与数值幻觉",
        tone: "danger",
        rows: [
          {
            metric: "7 月内销合计达成 / 达成率",
            engineVal: "918.0w / 104.4%",
            llmVal: "950.7w / 108.2%",
            status: "mismatch",
            note: "LLM 误将在途与未发 32.7w 重复计入月度达成（表1）"
          },
          {
            metric: "年度累计达成率（表2）",
            engineVal: "58.8%",
            llmVal: "58.8%",
            status: "ok",
            note: "与表2年度累计 4575w 口径一致"
          },
          {
            metric: "报货活跃客户渗透率（表6）",
            engineVal: "30.6%",
            llmVal: "54.3%",
            status: "mismatch",
            note: "LLM 误将福建零售单事业部渗透率当成整体总计"
          }
        ]
      },
      guarded: {
        label: "护栏兜底后 (一致率 100%)",
        accuracy: 100,
        statusText: "关键数字一致率 100% · 核心指标覆盖率升至 85.7%",
        tone: "safe",
        rows: [
          {
            metric: "7 月内销合计达成 / 达成率",
            engineVal: "918.0w / 104.4%",
            llmVal: "918.0w / 104.4%",
            status: "ok",
            note: "规则引擎算账锁值 · Prompt 溯源约束校验通过（表1）"
          },
          {
            metric: "年度累计达成率（表2）",
            engineVal: "58.8%",
            llmVal: "58.8%",
            status: "ok",
            note: "年度累计 4575w / 7781w · 幻觉护栏校验通过"
          },
          {
            metric: "报货活跃客户渗透率（表6）",
            engineVal: "30.6%",
            llmVal: "30.6%",
            status: "ok",
            note: "覆盖 1361 家（同比 +137.11%）· 脱敏示例终审导出"
          }
        ]
      }
    },
    campusClusters: [
      { name: "乐享体验型用户", pct: 37.6, color: "#3D72B4" },
      { name: "传统高知型用户", pct: 25.4, color: "#4D8873" },
      { name: "悦己精英型用户", pct: 22.0, color: "#C9923B" },
      { name: "理性实际型用户", pct: 15.0, color: "#8EA4B8" }
    ],
    campusReachChannels: [
      { name: "新媒体触达（B站/抖音/微博等）", pct: 80.53, highlight: "lavender" },
      { name: "同学朋友推荐", pct: 72.9, highlight: "apricot" },
      { name: "在线学习平台", pct: 33.4, highlight: "slate" },
      { name: "课堂讲座", pct: 21.56, highlight: "slate" },
      { name: "科技新闻及学术研究", pct: 18.7, highlight: "slate" },
      { name: "技术社区和论坛", pct: 15.84, highlight: "slate" },
      { name: "专业课程及研讨会", pct: 14.89, highlight: "slate" }
    ]
  }
};
