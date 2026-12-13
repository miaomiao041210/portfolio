/**
 * 任锦雯个人作品集结构化数据
 * 如需修改邮箱、补充项目线上链接或更新文案，直接编辑本文件即可。
 */
window.PORTFOLIO_DATA = {
  profile: {
    initials: "RJW",
    name: "任锦雯",
    englishTitle: "AI Product Intern",
    chineseTitle: "AI 产品实习生",
    badgeText: "HELLO / 你好 · 正在寻找 AI 产品实习",
    summary:
      "山东大学国际商务硕士在读，兼具产品B端市场运营实战与 0→1 AI 产品独立设计交付经验。独立做完两个 AI 产品的定义、上线与评测。能够划清 AI 与规则的边界，让结论有原文、数字有护栏",
    tags: ["AI 产品设计", "护栏与评测", "渠道运营", "数据分析", "用户洞察"],
    availability: "可实习 6 个月 · 立即到岗",
    email: "18873157358@163.com",
    resumePdf: "./assets/resume.pdf?v=20261202",
    resumeDownloadName: "山东大学-任锦雯-AI产品实习生.pdf",
    portraitSrc: "./assets/portrait.png",
    nowCard: {
      eyebrow: "NOW",
      title: "AI × 可信产品落地",
      desc: "正在寻找 AI 产品实习"
    }
  },

  projects: [
    {
      id: "zhizhenshi",
      index: "01",
      shortName: "职诊室",
      folderCategory: "AI 产品 · 0→1 上线",
      title: "职诊室 · 求职能力诊断 AI 产品",
      role: "独立设计 + AI 辅助实现",
      period: "2026.10 — 2026.11",
      theme: "lavender",
      oneLiner:
        "面向实习/转岗求职者的 JD-简历证据回查与补强规划工具，把约一周的手动比对压缩为分钟级诊断。",
      heroMetric: "84.4%",
      heroMetricLabel: "统一评测集一致率",
      secondaryMetric: "757 项",
      secondaryMetricLabel: "质量验收通过",
      folderActionLabel: "打开网页",
      folderActionUrl: "https://zhizhenshi.dpdns.org:8443/",
      previewSlips: [
        {
          tag: "核心指标",
          title: "84.4% 评测集一致率",
          sub: "人工金标＋本地规则兜底＋LLM 复评＋回归闸验收"
        },
        {
          tag: "产品闭环",
          title: "757 项质量验收",
          sub: "隐私授权 · 额度管理 · 线上运行"
        }
      ],
      highlights: [
        { label: "效率跃迁", value: "约 1 周 → 分钟级" },
        { label: "评测口径", value: "84.4% 统一评测集一致率" },
        { label: "工程与交付", value: "通过 757 项质量验收，线上版上线" }
      ],
      flowSteps: [
        { step: "01", title: "JD 能力行拆解", desc: "结构化抽取岗位真实能力项" },
        { step: "02", title: "原文多引用回查", desc: "逐条定位简历原文证据片段" },
        { step: "03", title: "强/弱/无判定", desc: "规则校验 + 可人工纠错边界" },
        { step: "04", title: "PP 补强计划", desc: "输出有限时间可执行的补强路径" }
      ],
      caseStudyLabels: {
        block3: "03 AI 边界与核心洞察",
        block5: "05 上线交付、隐私与用户信任"
      },
      caseStudy: {
        problem:
          "面向实习与转岗求职者，识别出四大高频痛点：JD 能力要求看不懂、简历经历证据强弱不明、多轮 AI 咨询信息过载导致决策难、有限时间内补强缺少可执行计划。",
        solution:
          "定义「JD 能力行 → 原文多引用回查 → 强/弱/无简历证据判定 → PP 补强计划」四步诊断流，将传统约一周的 JD 简历比对与备考规划压缩为分钟级结构化报告。",
        aiBoundary:
          "明确「AI 判断、规则校验、用户可纠错」三层产品边界：每条结论强制附带简历原文依据，支持用户复核与手动修正，避免黑盒大模型造成证据误判。",
        evaluation:
          "建立人工金标集与多轮验收机制，完成模型选型与判定口径校准，统一评测集一致率达到 84.4%；全流程通过 757 项质量验收。",
        trustAndLaunch:
          "补齐隐私授权、使用额度控制、异常保护与用户数据隔离，配套后台审批与运营管理机制，推动线上版实际上线，并在结果页显式给出局限提示与人工复核引导。"
      },
      demoUrl: "https://zhizhenshi.dpdns.org:8443/"
    },
    {
      id: "weekly-report-ai",
      index: "02",
      shortName: "AI 周报助手",
      folderCategory: "可信 AI · 企业提效",
      title: "三棵树美好生活部 AI 周报助手",
      role: "独立设计 + AI 辅助实现",
      period: "2026.05 — 2026.11",
      theme: "mint",
      oneLiner:
        "面向部门多源 Excel 周报场景的可信自动化方案，将 3 小时人工整理压缩为秒级生成 8 表 6 图 1 Word。",
      heroMetric: "65.2% → 100%",
      heroMetricLabel: "护栏后数字准确率",
      secondaryMetric: "3h → 秒级",
      secondaryMetricLabel: "8 表 6 图 1 Word",
      folderActionLabel: "打开网页",
      folderActionUrl: "https://miaomiao041210.github.io/sks-ai-weekly-report/",
      previewSlips: [
        {
          tag: "可信护栏",
          title: "65.2% → 100%",
          sub: "引擎算数+LLM 解释+护栏兜底+人工终审"
        },
        {
          tag: "真实采纳",
          title: "8 表 6 图 1 Word",
          sub: "3 小时流程压缩至秒级生成"
        }
      ],
      highlights: [
        { label: "数字可信度", value: "无护栏 65.2% → 护栏后 100%" },
        { label: "交付形态", value: "秒级生成 8 表 6 图 1 Word" },
        { label: "业务落地", value: "自动化周报流程已被部门实际采用" }
      ],
      flowSteps: [
        { step: "01", title: "输入校验门禁", desc: "多源 Excel 口径与缺失值拦截" },
        { step: "02", title: "确定性引擎算数", desc: "计算全部交给代码引擎，杜绝幻觉" },
        { step: "03", title: "LLM 解释 + 护栏", desc: "分段语义绑定，校验每一处数字" },
        { step: "04", title: "人工审计与导出", desc: "导出前在线改稿与终审闭环" }
      ],
      caseStudyLabels: {
        block3: "03 AI 边界与核心洞察",
        block5: "05 上线交付、隐私与用户信任"
      },
      caseStudy: {
        problem:
          "部门每周需汇总多源 Excel 业务数据撰写周报，存在人工整理耗时长（约 3 小时）、跨表统计口径易错、直接使用大模型容易出现数字幻觉不可信三类核心障碍。",
        solution:
          "提出「引擎算数、LLM 解释、护栏兜底、人工终审」的可信 AI 周报架构，一键将多源表格秒级转化为 8 张标准数据表、6 张可视化图表与 1 份完整 Word 周报。",
        aiBoundary:
          "严格隔离“计算”与“表达”：所有数值指标由确定性规则引擎计算，LLM 仅负责业务归因与文字表达，并通过分段语义绑定护栏与导出前人工审计闭环兜底。",
        evaluation:
          "搭建同期与跨期可复现评测集，并引入分析接受度指标持续追踪；实验室数字准确率从 AI 无护栏时的 65.2% 提升至护栏后的 100%。",
        trustAndLaunch:
          "设计“公开脱敏 Demo + 私有真实闭环”分层交付架构，保障企业内部数据隐私隔离，推动整套自动化周报流程被部门日常实际采用。"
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
        "基于 946 份问卷与专家深访，完成高校生成式 AI 四类用户聚类画像与分人群产品增长策略。",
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
          "构建覆盖认知程度、使用场景、使用频率、满意度及顾虑因素的完整指标体系，结合 946 份问卷数据与专家深访，精准定位「准确性、数据安全、过度依赖」三大核心顾虑。",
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
    role: "市场运营实习生",
    period: "2026.03 — 2026.08",
    summary:
      "在真实B端渠道理解商业运转模式：统筹报货与领用双渠道日常运营与大促货盘策划，把复杂混乱的下单链路做成可复用的 SOP，也为后续孵化「AI 周报助手」加深了业务理解。",
    blocks: [
      {
        badge: "核心战役 · 端午营销",
        title: "48 款端午货盘搭建与双渠道 SOP 落地",
        metric: "+94%",
        metricSub: "端午节点销售额同比增长",
        secondaryChips: ["48 款分层货盘", "报货/领用双渠道 SOP", "输出营销策略与执行方案"],
        points: [
          "针对 6 月 Q2 冲刺节点双渠道 SKU 多、信息散、下单链路不清的痛点，结合往年销售与一线调研搭建 48 款端午货盘。",
          "按价格带、消费场景及目标人群分层推荐，锁定主推档位与核心卖点。",
          "输出完整报货执行方案（营销策略 + 下单指引 + 宣发物料）与双渠道标准化 SOP，整合卖点、价格、库存及运费信息，显著降低一线下单成本，最终推动销售额同比增长 94%。"
        ]
      },
      {
        badge: "日常引擎 · 渠道运营与协同",
        title: "多方跨部门联动与数据化复盘机制",
        metric: "10+",
        metricSub: "日均高效支撑经销商下订",
        secondaryChips: ["双渠道动销追踪", "周/月度经营复盘", "群内快速响应机制"],
        points: [
          "统筹报货、领用双渠道日常运营与节点大促，定期追踪多渠道销量与动销数据，输出周/月度复盘以动态调整推广策略。",
          "深度参与节令活动的前期调研、需求预测、营销策划、物料跟进与推广排期全链路。",
          "联动产品、供应链及一线销售与经销商，搭建群内需求快速响应机制与标准化下单指引，日均支撑 10+ 经销商高效下订。"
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
      title: "AI 产品边界与评测",
      subtitle: "金标体系 · 护栏设计 · 预期管理",
      badge: "核心能力",
      points: [
        "定义「AI 判断 + 规则校验 + 人工纠错」边界，降低幻觉风险",
        "搭建人工金标与可复现评测集（职诊室 84.4%、周报护栏 100%）",
        "重视隐私授权、额度控制、局限提示等真实上线细节"
      ]
    },
    {
      id: "data-tools",
      category: "DATA & TOOLS",
      tone: "mint",
      title: "数据与量化工具栈",
      subtitle: "SQL · 墨刀 · Python · Office",
      badge: "硬核技能",
      points: [
        "熟练掌握 Office、SQL、墨刀，本科修读 Python 高级编程与计量经济学",
        "擅长多源数据清洗、聚类画像分析（946 份样本）与渠道动销复盘",
        "能借助 AI 工具快速完成原型验证与 MVP 落地"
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
        "具备清晰的结构化书面表达能力，可独立输出业务 SOP、评测口径与项目复盘文档"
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
      subtitle: "可实习 6 个月 · 立即到岗",
      badge: "随时沟通",
      points: [
        "目标岗位：AI 产品实习生",
        "实习周期：可稳定实习 6 个月，目前即可立即到岗",
        "联系邮箱：18873157358@163.com"
      ]
    }
  ],

  interactiveDemos: {
    zhizhenshiSamples: [
      {
        id: "boundary",
        tab: "AI 边界与可信设计",
        jdLine: "需具备定义大模型应用边界与降低幻觉风险的产品设计能力",
        quote:
          "「定义“引擎算数、LLM 解释、护栏兜底、人工终审”的可信 AI 方案，实验室数字准确率由无护栏 65.2% 提升至 100%。」",
        verdict: "强证据",
        verdictTone: "strong",
        plan: "面试时可重点展示护栏前后对比用例，并补充上线后线上误报监控思路。"
      },
      {
        id: "eval",
        tab: "评测集与口径迭代",
        jdLine: "能搭建结构化评测体系，推动模型选型与效果持续调优",
        quote:
          "「建立人工金标与多轮验收机制，完成模型选型与判定口径校准，统一评测集一致率 84.4%，通过 757 项质量验收。」",
        verdict: "强证据",
        verdictTone: "strong",
        plan: "建议提炼 1 页“误判 Badcase 分类表”，直观呈现如何迭代至 84.4%。"
      },
      {
        id: "growth",
        tab: "冷启动与商业化增长",
        jdLine: "具备面向 C 端用户的规模化投放或商业化转化闭环经验",
        quote:
          "「完成 946 份高校调研与增长策略设计，并在三棵树B端渠道实现端午营销同比 +94%。」",
        verdict: "弱证据",
        verdictTone: "weak",
        plan: "PP 补强计划：将现有职诊室线上版补齐埋点漏斗，记录 2 周真实留存与转化数据。"
      }
    ],
    // 以下全部取自脱敏合成示例周报（7月1日-7月28日），不含任何真实企业敏感数据
    weeklyReportStates: {
      raw: {
        label: "无护栏直出",
        accuracy: 65.2,
        statusText: "发现 2 处跨表口径与数值幻觉",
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
        label: "引擎 + 护栏后",
        accuracy: 100,
        statusText: "全部数字通过确定性引擎绑定校验",
        tone: "safe",
        rows: [
          {
            metric: "7 月内销合计达成 / 达成率",
            engineVal: "918.0w / 104.4%",
            llmVal: "918.0w / 104.4%",
            status: "ok",
            note: "报货 348.3w + 领用 569.7w · 引擎锁值通过（表1）"
          },
          {
            metric: "年度累计达成率（表2）",
            engineVal: "58.8%",
            llmVal: "58.8%",
            status: "ok",
            note: "年度累计 4575w / 7781w · 分段语义绑定通过"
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
