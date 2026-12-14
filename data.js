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
    badgeText: "HELLO / 你好 · 已在上海 · 正在寻找产品实习",
    summary:
      "山东大学国际商务硕士在读，兼具 B 端渠道运营实战与 0→1 AI 产品独立设计交付经验。独立完成两款 AI 产品的定义、Vibe Coding 搭建、评测迭代与兜底上线，擅长划清 AI 与规则边界，让结论可回查、数字有护栏。",
    tags: ["AI 产品设计", "Vibe Coding", "评测与兜底", "渠道运营", "用户洞察"],
    availability: "已在上海 · 可实习 6 个月，5 天/周",
    email: "18873157358@163.com",
    resumePdf: "./assets/resume.pdf?v=20261214",
    resumeDownloadName: "山东大学-任锦雯-产品实习生.pdf",
    portraitSrc: "./assets/portrait.png",
    nowCard: {
      eyebrow: "NOW",
      title: "AI × 可信产品落地",
      desc: "已在上海 · 寻找产品实习"
    }
  },

  projects: [
    {
      id: "zhizhenshi",
      index: "01",
      shortName: "职诊室",
      folderCategory: "AI 产品 · 0-1 上线",
      title: "职诊室 · 求职能力诊断 AI 产品",
      role: "独立 0-1 Vibe Coding",
      period: "2026.10 — 2026.11",
      theme: "lavender",
      oneLiner:
        "实测 3 家竞品补齐「结论回查原文 + 补强项目计划 + 用户可纠错」闭环，独立撰写 PRD 并用 Codex 搭建上线。",
      heroMetric: "893 项",
      heroMetricLabel: "自动化测试全绿上线",
      secondaryMetric: "38/39",
      secondaryMetricLabel: "精修校准三轮最差",
      folderActionLabel: "打开网页",
      folderActionUrl: "https://zhizhenshi.dpdns.org:8443/",
      previewSlips: [
        {
          tag: "模型评测",
          title: "68.8% > 62.3% > 45.2%",
          sub: "选定 qwen4-max · 精修校准三轮最差 38/39 · 严重误判仅 1 条"
        },
        {
          tag: "兜底与验收",
          title: "893 项自动化测试全绿",
          sub: "模型回退本地规则 · 漏答自动补问 · 隐私额度隔离"
        }
      ],
      highlights: [
        { label: "竞品与定义", value: "同输入实测 3 家竞品补齐原文回查与可纠错闭环，撰写 PRD 并用 Codex 搭建上线" },
        { label: "模型与评测", value: "同套题准确率 68.8%（严重误判仅 1 条 vs 关键词 44 条），5 模型选定 qwen4-max，精修三轮最差 38/39" },
        { label: "兜底与迭代", value: "异常回退本地规则 + 漏答自动补问，893 项自动化测试全绿上线；盲测 300 条 weak 档 46.7% 列为 P0" }
      ],
      flowSteps: [
        { step: "01", title: "JD 能力行拆解", desc: "结构化抽取岗位真实能力项" },
        { step: "02", title: "原文多引用回查", desc: "逐条定位简历原文证据片段" },
        { step: "03", title: "强/弱/无判定", desc: "模型判定 + 规则兜底 + 可纠错" },
        { step: "04", title: "补强项目计划", desc: "输出有限时间可执行的补强路径" }
      ],
      caseStudyLabels: {
        block3: "03 兜底设计与异常降级",
        block5: "05 上线验收与持续迭代"
      },
      caseStudy: {
        problem:
          "对 3 家竞品做同输入实测，发现均缺少「结论回查原文 + 项目补强计划 + 用户可纠错」能力；据此面向实习/转岗求职者，聚焦 JD 看不懂、简历证据强弱不明、AI 建议过载决策难、有限时间补强无计划四类痛点。",
        solution:
          "定义「JD 能力行 → 原文多引用回查 → 强/弱/无简历证据判定 → 补强项目计划」流程，独立撰写 PRD 与交互说明，通过 Codex 完成 0-1 搭建并上线。",
        aiBoundary:
          "设计多层兜底与降级机制：模型不可用时自动回退本地规则并明确告知用户，漏答/空答自动触发补问重试；结果页附带局限提示与人工复核纠错入口。",
        evaluation:
          "实测同套题准确率：模型 68.8% > 关键词匹配 62.3% > 纯规则 45.2%，严重误判模型仅 1 条（关键词 44 条）；对比 5 个候选模型后选定 qwen4-max（能力行零漂移、波动最小），精修校准后三轮最差 38/39；Prompt 逐版管理、改后先过评测再试用；独立盲测 300 条并将最弱的 weak 档 46.7% 列为下一版本 P0。",
        trustAndLaunch:
          "落地隐私同意、使用额度、用户数据隔离与异常保护机制，通过 893 项自动化测试全绿后正式上线，并依据评测弱项与真实用户反馈持续推进多轮报告迭代。"
      },
      demoUrl: "https://zhizhenshi.dpdns.org:8443/"
    },
    {
      id: "weekly-report-ai",
      index: "02",
      shortName: "AI 周报助手",
      folderCategory: "可信 AI · 部门采纳",
      title: "办公场景 · AI 周报助手",
      role: "独立自发设计 ｜ 部门实际采用",
      period: "2026.05 — 2026.07",
      theme: "mint",
      oneLiner:
        "面向部门多源 Excel 周报场景，用 TRAE 搭建可信 AI 周报 Workflow 与公开脱敏 Demo，将约 3 小时手工汇总压缩为秒级出报告。",
      heroMetric: "100%",
      heroMetricLabel: "输出数字一致率 (672/672)",
      secondaryMetric: "57.1% → 85.7%",
      secondaryMetricLabel: "20 报告期正确覆盖率",
      folderActionLabel: "打开网页",
      folderActionUrl: "https://miaomiao041210.github.io/sks-ai-weekly-report/",
      previewSlips: [
        {
          tag: "数字一致率",
          title: "100%（672/672）",
          sub: "引擎算数+LLM 解释+护栏兜底+人工终审"
        },
        {
          tag: "实验验证",
          title: "覆盖率 57.1% → 85.7%",
          sub: "抽样 20 报告期固定 7 项指标 · 3 小时压缩为秒级"
        }
      ],
      highlights: [
        { label: "数字一致性", value: "输出数字一致率 100%（672/672），不合规数字自动替换为引擎事实" },
        { label: "实验覆盖率", value: "抽样 20 个报告期固定 7 项核心指标，正确覆盖率由 57.1% 提升至 85.7%" },
        { label: "工具与落地", value: "用 TRAE 搭建 Workflow 与公开脱敏 Demo，3 小时手工汇总压缩为秒级，被部门实际采用" }
      ],
      flowSteps: [
        { step: "01", title: "多源输入门禁", desc: "Excel 跨表口径校验与来源标注" },
        { step: "02", title: "确定性引擎算数", desc: "指标计算交由引擎，杜绝算术幻觉" },
        { step: "03", title: "LLM 解释 + 护栏", desc: "分段语义绑定，不合规数字回退引擎事实" },
        { step: "04", title: "人工终审与回退", desc: "导出前改稿闭环 + 模型异常回退模板" }
      ],
      caseStudyLabels: {
        block3: "03 减少幻觉风险与兜底策略",
        block5: "05 业务价值与实际采纳"
      },
      caseStudy: {
        problem:
          "面向部门多源 Excel 周报场景，识别人工耗时长（约 3 小时）、跨表口径易错、LLM 输出数字不可信三类核心问题。",
        solution:
          "使用 TRAE 搭建「引擎算数、LLM 解释、护栏兜底、人工终审」的 AI 周报 Workflow 与公开脱敏 Demo，将原约 3 小时手工汇总压缩为秒级出报告。",
        aiBoundary:
          "在 Prompt 中增加数字来源、跨表口径与定性句分离约束，设计分段语义绑定护栏与导出前人工审计改稿闭环降低幻觉风险；配套模型异常回退模板、数字不合规自动替换为引擎事实等兜底策略。",
        evaluation:
          "抽样 20 个不同报告期进行实验，固定 7 项核心指标，正确覆盖率由 57.1% 提升至 85.7%（月度指标不在模版里），输出数字一致率达到 100%（672/672）。",
        trustAndLaunch:
          "兼顾公开脱敏 Demo 与部门内部隐私隔离，最终被部门日常实际采用，显著降低周报整理耗时与口径返工成本。"
      },
      demoUrl: "https://miaomiao041210.github.io/sks-ai-weekly-report/"
    },
    {
      id: "genai-campus-insight",
      index: "03",
      shortName: "高校 AI 洞察",
      folderCategory: "用户研究 · 产品策略",
      title: "生成式 AI 高校场景用户洞察与产品策略",
      role: "核心成员 · 国家三等奖",
      period: "2023.11 — 2024.04",
      theme: "apricot",
      oneLiner:
        "基于 946 份问卷与专家深度访谈，完成高校生成式 AI 四类用户聚类画像与分人群产品增长策略。",
      heroMetric: "946 份",
      heroMetricLabel: "有效问卷 + 专家深访",
      secondaryMetric: "国三",
      secondaryMetricLabel: "正大杯市场调查大赛",
      folderActionLabel: "打开档案",
      folderActionUrl: "",
      previewSlips: [
        { tag: "定量洞察", title: "4 类用户画像", sub: "最大群体占 37.6%，定位 3 大顾虑" },
        { tag: "增长触达", title: "80.53% + 72.90%", sub: "新媒体与同学朋友推荐双核心触达" }
      ],
      highlights: [
        { label: "样本规模", value: "946 份问卷 + 专家深度访谈" },
        { label: "核心发现", value: "学科背景为使用意愿最大差异变量" },
        { label: "奖项认可", value: "“正大杯”市场调查与分析大赛国三" }
      ],
      flowSteps: [
        { step: "01", title: "五维指标体系", desc: "认知、场景、频率、满意度与顾虑" },
        { step: "02", title: "四类用户聚类", desc: "定位最大群体 37.6% 与三大顾虑" },
        { step: "03", title: "动机归因分析", desc: "易用性与自我提升感强于功能有用性" },
        { step: "04", title: "分人群产品策略", desc: "学科案例库 + 结构化回答 + 口碑增长" }
      ],
      caseStudyLabels: {
        block3: "03 用户核心洞察",
        block5: "05 产品建议与成果"
      },
      caseStudy: {
        problem:
          "生成式 AI 在高校群体快速渗透，但不同学科学生的使用门槛、信任顾虑与真实需求差异显著，缺乏体系化的量化洞察支撑产品定位与推广。",
        solution:
          "构建覆盖认知程度、使用场景、使用频率、满意度及顾虑因素的完整指标体系，结合 946 份问卷数据与专家深度访谈，精准定位「准确性、数据安全、过度依赖」三大核心顾虑。",
        aiBoundary:
          "通过聚类分析划分 4 类典型用户画像（乐享体验型 37.6%、传统高知型 25.4%、悦己精英型 22.0%、理性实际型 15.0%），归因发现「学科背景」是使用意愿最大差异变量，且「易用性」与「自我提升感」对采纳的驱动显著强于单纯的功能有用性。",
        evaluation:
          "基于多选题触达渠道分析（80.53% 新媒体触达、72.90% 同学朋友推荐，远高于在线学习平台 33.40% 与课堂讲座 21.56%），设计“内容营销 + 口碑裂变 + 用户反馈闭环”的高校增长方案。",
        trustAndLaunch:
          "分人群提出学科案例库、回答结构化输出、降低获取门槛与个性化引导等产品建议，项目获“正大杯”全国大学生市场调查与分析大赛国家三等奖。"
      },
      demoUrl: ""
    }
  ],

  internship: {
    company: "三棵树涂料股份有限公司",
    role: "运营实习生",
    period: "2026.03 — 2026.08",
    summary:
      "在真实 B 端渠道理解商业运转模式：统筹报货与领用双渠道日常运营与大促货盘策划，把复杂混乱的下单链路做成可复用的 SOP，也为后续孵化「AI 周报助手」加深了业务理解。",
    blocks: [
      {
        badge: "核心战役 · 端午营销",
        title: "48 款端午货盘搭建与双渠道 SOP 落地",
        metric: "+94%",
        metricSub: "端午节点销售额同比增长",
        secondaryChips: ["48 款分层货盘", "报货/领用双渠道 SOP", "输出营销策略与执行方案"],
        points: [
          "针对 6 月 Q2 冲刺节点双渠道 SKU 多、信息散、下单链路不清的痛点，结合往年销售与调研搭建 48 款端午货盘。",
          "按价格带、场景及人群分层推荐，锁定主推档位与卖点。",
          "输出报货执行方案（营销 + 下单指引 + 宣发物料）与双渠道 SOP，整合卖点、价格、库存及运费，降低一线下单成本，销售额同比增 94%。"
        ]
      },
      {
        badge: "日常引擎 · 渠道运营与协同",
        title: "双渠道动销追踪与跨部门高效协同",
        metric: "10+",
        metricSub: "日均高效支撑经销商下订",
        secondaryChips: ["双渠道动销追踪", "营销策划与排期", "群内快速响应机制"],
        points: [
          "负责报货、领用双渠道日常运营，定期追踪销量与动销数据，动态调整推广策略。",
          "参与活动前期调研、营销策划推广与整体排期跟进。",
          "联动产品、供应链等部门，建立群内需求快速响应机制，日均支撑 10+ 经销商高效下订。"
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
      subtitle: "模型选型 · 护栏兜底 · 盲测迭代",
      badge: "核心能力",
      points: [
        "对比多候选模型选型与逐版 Prompt 评测（职诊室精修三轮最差 38/39、893 项测试全绿）",
        "设计模型回退本地规则、异常回退模板与不合规数字替换引擎事实等兜底策略（周报一致率 672/672）",
        "通过独立盲测定位最弱分档并排入下版 P0，重视隐私同意、额度控制与局限提示"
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
        "熟练使用 Vibe Coding（Codex / TRAE）、SQL 与墨刀，独立完成 PRD、交互说明与原型上线",
        "本科修读统计学、计量经济学与 Python 高级编程，擅长聚类画像（946 份样本）与实验评测",
        "能从真实痛点出发快速完成 0-1 产品验证与可用 MVP 交付"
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
      title: "商业运营与 SOP 沉淀",
      subtitle: "货盘规划 · 双渠道协同 · +94%",
      badge: "业务体感",
      points: [
        "在三棵树统筹 48 款端午货盘与双渠道 SOP，实现销售额同比 +94%",
        "日均响应 10+ 经销商下单协同，熟悉供应链、销售与一线真实摩擦",
        "基于一线手工周报痛点，独立推动自动化 AI 周报流程被部门实际采用"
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
      subtitle: "已在上海 · 可实习 6 个月，5 天/周",
      badge: "随时沟通",
      points: [
        "目标岗位：产品实习生",
        "到岗状态：已在上海，可稳定实习 6 个月（5 天/周）",
        "联系邮箱：18873157358@163.com"
      ]
    }
  ],

  interactiveDemos: {
    zhizhenshiSamples: [
      {
        id: "boundary",
        tab: "AI 边界与兜底设计",
        jdLine: "需具备定义大模型应用边界、减少幻觉风险与设计异常兜底的能力",
        quote:
          "「通过在 Prompt 增加来源与口径约束、分段语义绑定护栏及异常回退策略，20 个报告期实验正确覆盖率由 57.1% 提升至 85.7%，输出数字一致率 100%（672/672）。」",
        verdict: "强证据",
        verdictTone: "strong",
        plan: "面试时可重点展示护栏前后对比与数字回退引擎事实的触发链路。"
      },
      {
        id: "eval",
        tab: "模型选型与评测迭代",
        jdLine: "能搭建结构化评测体系，推动模型选型与效果持续调优",
        quote:
          "「同套题实测准确率模型 68.8% > 关键词 62.3% > 纯规则 45.2%（严重误判仅 1 条 vs 关键词 44 条）；5 模型选定 qwen4-max，精修校准三轮最差 38/39，893 项自动化测试全绿上线。」",
        verdict: "强证据",
        verdictTone: "strong",
        plan: "补强项目计划：将独立盲测 300 条中最弱的 weak 档（46.7%）列为下一版本 P0 专项优化。"
      },
      {
        id: "growth",
        tab: "冷启动与商业化增长",
        jdLine: "具备面向 C 端用户的规模化投放或商业化转化闭环经验",
        quote:
          "「完成 946 份高校调研与增长策略设计，并在三棵树 B 端渠道实现端午营销同比 +94%。」",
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
        statusText: "20 报告期未加护栏，存在跨表口径与数值幻觉",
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
        statusText: "672/672 输出数字一致 · 覆盖率升至 85.7%",
        tone: "safe",
        rows: [
          {
            metric: "7 月内销合计达成 / 达成率",
            engineVal: "918.0w / 104.4%",
            llmVal: "918.0w / 104.4%",
            status: "ok",
            note: "报货 348.3w + 领用 569.7w · 不合规数字替换引擎事实（表1）"
          },
          {
            metric: "年度累计达成率（表2）",
            engineVal: "58.8%",
            llmVal: "58.8%",
            status: "ok",
            note: "年度累计 4575w / 7781w · 分段语义绑定校验通过"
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
