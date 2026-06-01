window.GUIDEBOOK_DATA = {
  "title": "AI Native Company Guidebook v1.1",
  "subtitle": "公司知识库与内部培训版",
  "meta": [
    "适用对象：创始团队、管理层、业务负责人、AI OS DRI、各职能 DRI、Agent/Automation owner",
    "版本日期：2026-05-30 | 本版基于原路线图、指定 PDF、YC/YouTube、Bttr、Anthropic Claude 与 Google Cloud 资料重写。"
  ],
  "sourceFile": "AI_Native_Company_Guidebook_v1.1_知识库版.docx",
  "buildTime": "2026-05-31 02:25",
  "blocks": [
    {
      "type": "title",
      "text": "AI Native Company Guidebook v1.1"
    },
    {
      "type": "subtitle",
      "text": "公司知识库与内部培训版"
    },
    {
      "type": "meta",
      "text": "适用对象：创始团队、管理层、业务负责人、AI OS DRI、各职能 DRI、Agent/Automation owner"
    },
    {
      "type": "meta",
      "text": "版本日期：2026-05-30 | 本版基于原路线图、指定 PDF、YC/YouTube、Bttr、Anthropic Claude 与 Google Cloud 资料重写。"
    },
    {
      "type": "table",
      "id": "table-01",
      "rows": [
        [
          "本文件的定位 这是一份公司知识库文件，不是 AI 工具清单，也不是宣传材料。它定义公司如何用 AI 重新设计知识、流程、责任、质量和学习机制。"
        ]
      ]
    },
    {
      "type": "table",
      "id": "table-02",
      "rows": [
        [
          "使用场景",
          "应该如何使用"
        ],
        [
          "管理层共识",
          "用于统一 AI native company 的定义、边界和建设顺序。"
        ],
        [
          "内部培训",
          "用于解释员工行为要求、DRI 责任、AI Loop 设计和质量门。"
        ],
        [
          "流程改造",
          "用于评审候选 AI Loop，判断是否进入 MVP 或扩大使用。"
        ],
        [
          "知识库维护",
          "用于规范 Company Brain、Artifact、Prompt、Agent 和 Failure Log 的写法。"
        ],
        [
          "风险治理",
          "用于判断数据、工具、动作和输出是否需要审批或禁止。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-01",
      "text": "目录"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "本 Guidebook 解决什么问题"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "AI Native Company 的工作定义"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "AI-native 组织的基本形态"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "Company Brain：公司的可查询记忆"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "AI Loop：把 AI 放进真实流程"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "Agent：从助手到可管理的系统能力"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "产品与研发：软件工厂的工作方式"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "人才与责任：DRI、角色和团队结构"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "治理：Policy、Quality Gate 与风险分层"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "知识库运营：如何让本文件持续有用"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "指标与复盘：怎样判断系统变好"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "90 天落地路线"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "内部培训设计"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "FAQ"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "附录 A：模板清单"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "附录 B：参考资料"
    },
    {
      "type": "heading1",
      "id": "section-02-1",
      "text": "1. 本 Guidebook 解决什么问题"
    },
    {
      "type": "paragraph",
      "text": "公司进入 AI native 阶段以后，最大风险不是员工不会使用某个工具，而是组织仍然沿用旧的工作方式：知识留在个人脑中，决策散落在聊天记录里，流程依赖人记得去做，AI 输出没有来源和审核，失败没有被记录。这样的公司即使用了很多 AI，也很难形成可持续的组织能力。"
    },
    {
      "type": "paragraph",
      "text": "本 Guidebook 解决三个问题。第一，定义公司为什么建设 AI native，以及哪些做法不属于 AI native。第二，把 Company Brain、AI Loop、Agent、DRI、Policy、Quality Gate、Failure Log 等概念变成可执行的工作制度。第三，给出 90 天内可以落地的最小系统，而不是让各团队零散试用工具。"
    },
    {
      "type": "table",
      "id": "table-03",
      "rows": [
        [
          "判断标准 如果一项 AI 使用没有明确业务目标、输入来源、输出位置、责任人、审核规则和复盘机制，它只是一次工具使用，不是公司能力。"
        ]
      ]
    },
    {
      "type": "table",
      "id": "table-04",
      "rows": [
        [
          "常见误区",
          "为什么有风险",
          "本 Guidebook 的做法"
        ],
        [
          "把 AI native 等同于工具采购",
          "工具更新很快，采购本身不会改变流程。",
          "先定义流程、责任和质量门，再决定工具。"
        ],
        [
          "把原型当作验证",
          "AI 让原型很容易，但原型存在不等于用户需要。",
          "Idea 和 MVP 阶段都以证据为准，而不是以产出速度为准。"
        ],
        [
          "把自动化当作无人负责",
          "AI 可以执行动作，但不能承担业务责任。",
          "每个关键 Loop 必须有 DRI。"
        ],
        [
          "把知识库当作文件夹",
          "文档堆积不会自动变成可查询、可引用的公司记忆。",
          "每个数据源要有 owner、权限、引用、更新和 QA。"
        ],
        [
          "把使用率当成成果",
          "高使用率可能只是更多内容和更多噪音。",
          "用业务结果、质量、风险和学习速度衡量。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-03-2",
      "text": "2. AI Native Company 的工作定义"
    },
    {
      "type": "table",
      "id": "table-05",
      "rows": [
        [
          "定义 AI Native Company 是把 AI 作为公司操作系统的一部分来设计的公司。它让关键知识可查询，让高频流程可被 AI 参与，让重要输出可审核，让失败可复盘，让关键结果有明确责任人。"
        ]
      ]
    },
    {
      "type": "paragraph",
      "text": "这个定义刻意避开了三个不可靠的指标：用了多少工具、生成了多少内容、节省了多少零散时间。公司真正需要的是可重复的组织能力。AI native 不是让每个人单独变快，而是让公司整体更清楚地知道自己知道什么、正在做什么、谁负责什么、什么结果可以被信任。"
    },
    {
      "type": "table",
      "id": "table-06",
      "rows": [
        [
          "组成部分",
          "含义",
          "最低要求"
        ],
        [
          "Company Brain",
          "公司的可查询记忆和上下文层。",
          "数据源、权限、引用、QA、反馈和更新机制齐备。"
        ],
        [
          "AI Loop",
          "一个可重复运行的 AI 参与流程。",
          "有触发、输入、规则、工具、输出、写回、审核、指标和学习。"
        ],
        [
          "Agent",
          "能在约束内读取信息、调用工具并完成任务的系统能力。",
          "任务边界、权限、日志、质量门和人工升级路径明确。"
        ],
        [
          "DRI",
          "单一最终负责人。",
          "每个关键结果只有一个最终 owner。"
        ],
        [
          "Artifact",
          "可复用、可查询、可追溯的工作产物。",
          "重要会议、决策、客户反馈、任务、AI 输出和失败都要沉淀。"
        ],
        [
          "Quality Gate",
          "输出进入使用前的检查机制。",
          "来源、事实、权限、合规、语气、业务逻辑和审批状态可检查。"
        ],
        [
          "Learning System",
          "把失败转化为系统改进的机制。",
          "Failure Log、Prompt/Skill 更新、SOP 更新和回归测试。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-01-2-1",
      "text": "2.1 本公司的建设原则"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "先有证据，再有建设。AI 降低了构建成本，但没有降低判断错误的代价。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "先有流程，再有工具。工具应服务于 AI Loop，而不是反过来塑造公司的工作方式。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "先有上下文，再谈自动化。没有 Company Brain 的自动化会放大误解和重复劳动。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "先有人类责任，再谈 agent 执行。AI 可以执行动作，但业务责任必须由人承担。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "先做少数高质量 Loop，再扩大范围。v1.1 阶段不追求多，而追求真实运行、可复用、可审计。"
    },
    {
      "type": "heading1",
      "id": "section-04-3",
      "text": "3. AI-native 组织的基本形态"
    },
    {
      "type": "paragraph",
      "text": "AI-native 组织不是把现有组织图旁边加一个 AI 部门。更准确的理解是：公司中间有一个可查询、可维护的知识和流程层；边缘是人负责判断、关系、承诺和例外处理；AI 负责在清晰边界内完成检索、生成、分类、分析、更新和提醒。"
    },
    {
      "type": "table",
      "id": "table-07",
      "rows": [
        [
          "组织图的变化 传统组织依赖人把信息从一个系统搬到另一个系统。AI-native 组织把这些搬运、整理和初步判断沉淀成 Loop，让人集中处理高杠杆判断。"
        ]
      ]
    },
    {
      "type": "table",
      "id": "table-08",
      "rows": [
        [
          "层级",
          "主要职责",
          "不应该承担的事"
        ],
        [
          "人",
          "定义问题、判断取舍、维护客户关系、承担承诺、处理例外、做最终审批。",
          "重复搬运信息、机械整理、每次从零解释背景。"
        ],
        [
          "Company Brain",
          "提供可信上下文、来源、历史决策、客户反馈、流程规则和状态。",
          "替代事实核验、替代权限管理、替代责任判断。"
        ],
        [
          "AI Loop",
          "在可重复流程中完成初稿、总结、分类、检查、更新、提醒。",
          "处理未定义目标、未授权数据、高风险承诺。"
        ],
        [
          "Agent",
          "在明确权限内调用工具、执行步骤、记录结果。",
          "自行改变策略、绕过审批、自动对外承诺或付款。"
        ],
        [
          "治理系统",
          "定义边界、质量门、日志、复盘和升级路径。",
          "把所有问题都变成审批，导致系统无法运行。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-02-3-1",
      "text": "3.1 从 headcount 到 system capacity"
    },
    {
      "type": "paragraph",
      "text": "外部资料中反复出现一个判断：AI-native startup 不应过早用招聘解决所有问题。更好的顺序是先消耗 token、算力和自动化预算，换取流程验证、知识沉淀和系统能力；当某类工作已经被验证为高价值、复杂且需要持续判断时，再招聘人员承接和放大这套系统。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "可以先用 AI 的工作：研究、资料整理、会议纪要、初稿、分类、代码草拟、测试生成、CRM 更新、支持工单分流。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "不能简单交给 AI 的工作：战略取舍、客户信任、组织冲突、定价承诺、合同条款、人员评价、合规判断。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "招聘的理由不应是“事情太多”，而应是“已有系统证明这个职能值得放大”。"
    },
    {
      "type": "heading1",
      "id": "section-05-4",
      "text": "4. Company Brain：公司的可查询记忆"
    },
    {
      "type": "paragraph",
      "text": "Company Brain 的任务是让公司减少重复解释和信息损耗。它不是一个文档仓库，而是一个带权限、来源、更新和反馈机制的上下文系统。对员工来说，它回答“公司已经知道什么”。对 AI 来说，它提供可引用的工作背景。对管理层来说，它让决策、客户反馈和执行状态可被检查。"
    },
    {
      "type": "heading2",
      "id": "topic-03-4-1",
      "text": "4.1 Company Brain 的内容边界"
    },
    {
      "type": "table",
      "id": "table-09",
      "rows": [
        [
          "内容类型",
          "应进入 Company Brain 的信息",
          "不应进入或需限制的信息"
        ],
        [
          "会议",
          "正式会议纪要、决策、行动项、DRI、截止时间。",
          "闲聊、未确认观点、无业务价值的录音转写。"
        ],
        [
          "客户",
          "客户反馈、痛点、场景、原话、证据、后续承诺。",
          "未授权个人信息、超出权限的客户敏感资料。"
        ],
        [
          "产品/研发",
          "PRD、架构决策、验收标准、发布记录、事故复盘。",
          "密钥、凭证、未经批准的生产数据。"
        ],
        [
          "销售/运营",
          "CRM 记录、跟进计划、报价规则、支持工单、SOP。",
          "未审批商业条款、私人关系信息。"
        ],
        [
          "财务/HR/法务",
          "政策、流程、模板、已批准口径。",
          "薪酬、合同、个人隐私、融资等限制访问内容。"
        ],
        [
          "AI 系统",
          "Prompt、Skill、Agent 说明、失败案例、质量门记录。",
          "绕过审批的工具日志、不可追溯输出。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-04-4-2",
      "text": "4.2 进入 Company Brain 的最低标准"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "有 owner。每个数据源必须有人负责质量、权限和更新。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "有来源。答案必须能回到会议、文档、任务、客户记录或系统记录。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "有权限。AI 检索必须遵守与人相同或更严格的权限边界。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "有时间。任何知识都要知道创建时间、更新时间和过期条件。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "有反馈。错误、缺失、过时和权限异常必须能被标记并进入修复流程。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "有 QA。公司应维护 30 到 50 个标准问题，定期测试 Company Brain 的准确率和引用质量。"
    },
    {
      "type": "heading2",
      "id": "topic-05-4-3",
      "text": "4.3 知识条目的写法"
    },
    {
      "type": "table",
      "id": "table-10",
      "rows": [
        [
          "字段",
          "写法要求"
        ],
        [
          "标题",
          "用业务问题命名，避免只写“会议纪要”“资料整理”。"
        ],
        [
          "适用范围",
          "说明这条知识适用于哪个团队、客户、产品或流程。"
        ],
        [
          "结论",
          "先写可以被引用的结论，再写背景。"
        ],
        [
          "依据",
          "列出来源链接、会议、客户记录、数据表或决策日志。"
        ],
        [
          "责任人",
          "写明 owner 和复盘人，不写“大家共同维护”。"
        ],
        [
          "更新规则",
          "写明何时更新、什么情况失效、谁负责更新。"
        ],
        [
          "权限等级",
          "公开、内部、敏感或限制访问。"
        ],
        [
          "关联项",
          "链接到任务、PRD、客户、AI Loop、Failure Log 或 Policy。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-06-5",
      "text": "5. AI Loop：把 AI 放进真实流程"
    },
    {
      "type": "paragraph",
      "text": "AI Loop 是本公司建设 AI native 的最小运行单元。一个 Loop 必须能在真实业务中重复运行，而不是只在演示中成立。它要有清楚的触发条件、输入、规则、工具、输出、写回位置、质量门和学习机制。"
    },
    {
      "type": "table",
      "id": "table-11",
      "rows": [
        [
          "模块",
          "要回答的问题",
          "典型产物"
        ],
        [
          "Trigger",
          "什么事件触发这个流程？",
          "客户会议结束、工单进入、PRD 创建、合同上传等。"
        ],
        [
          "Sensor / Data",
          "AI 读取什么数据？来源、权限和新鲜度如何？",
          "输入数据清单、Source Registry 链接。"
        ],
        [
          "Policy",
          "AI 可以做什么、不能做什么、什么要审批？",
          "Policy Matrix 行项。"
        ],
        [
          "Tool",
          "需要调用哪些工具、系统、模型或 agent？",
          "工具清单、权限、API 或人工入口。"
        ],
        [
          "Output",
          "输出什么 artifact？",
          "纪要、PRD 初稿、CRM 更新、报告、代码、任务清单。"
        ],
        [
          "Write-back",
          "输出写回哪里？",
          "任务系统、CRM、知识库、文档库、代码仓库。"
        ],
        [
          "Quality Gate",
          "谁审核？按什么标准通过？",
          "Checklist、审核人、审核记录。"
        ],
        [
          "Learning",
          "错误如何被记录和修复？",
          "Failure Log、Prompt 更新、SOP 更新、回归测试。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-06-5-1",
      "text": "5.1 先做哪些 Loop"
    },
    {
      "type": "paragraph",
      "text": "首批 Loop 应选择高频、低到中风险、数据已经存在、输出位置清楚的流程。不要从高风险、跨系统、强审批、数据混乱的流程开始。"
    },
    {
      "type": "table",
      "id": "table-12",
      "rows": [
        [
          "候选 Loop",
          "为什么适合先做",
          "验收方式"
        ],
        [
          "会议到行动项",
          "数据容易取得，价值清楚，能改善组织记忆。",
          "连续 5 次正式会议在 2 小时内生成纪要和任务，并由会议 owner 审核。"
        ],
        [
          "客户反馈到产品判断",
          "连接销售、客户成功和产品，是核心业务闭环。",
          "至少 20 条反馈完成归类、来源、频率和产品判断。"
        ],
        [
          "销售电话到 CRM / Follow-up",
          "直接影响响应速度和商业效率。",
          "客户会后 2 小时内完成 CRM 更新和跟进初稿，客户 owner 审核后发送。"
        ],
        [
          "支持工单分流",
          "规则清楚，能减少响应延迟。",
          "工单分类准确率、升级率和首响时间达到目标。"
        ],
        [
          "研发变更摘要",
          "有助于减少跨团队沟通成本。",
          "PR 或发布后生成变更说明、影响范围和测试摘要，由技术 DRI 审核。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-07-5-2",
      "text": "5.2 不应进入 MVP 的 Loop"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "没有 DRI 的流程。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "输入数据来源不清或权限不清的流程。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "输出无法写回业务系统的流程。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "主要依赖高风险判断，且没有成熟质量门的流程。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "只是为了展示 AI 能力，而没有明确业务指标的流程。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "一旦出错会直接造成客户承诺、付款、合同、薪酬、合规或生产事故的流程。"
    },
    {
      "type": "heading2",
      "id": "topic-08-5-3",
      "text": "5.3 AI Loop Card"
    },
    {
      "type": "table",
      "id": "table-13",
      "rows": [
        [
          "字段",
          "填写要求"
        ],
        [
          "Loop 名称",
          "用业务结果命名，例如“客户反馈到 PRD”，不要写“AI 客服机器人”。"
        ],
        [
          "业务目标",
          "说明要减少什么成本、提升什么质量或缩短什么周期。"
        ],
        [
          "DRI",
          "唯一最终负责人。"
        ],
        [
          "触发条件",
          "清楚说明什么时候启动。"
        ],
        [
          "输入数据",
          "列出数据源、权限等级、更新频率。"
        ],
        [
          "AI 动作",
          "总结、分类、检索、生成、更新、提醒、检查等。"
        ],
        [
          "输出 artifact",
          "输出内容、格式和质量要求。"
        ],
        [
          "写回位置",
          "任务系统、CRM、知识库、文档库或代码仓库。"
        ],
        [
          "质量门",
          "审核人、检查项、通过条件、不通过处理。"
        ],
        [
          "指标",
          "时间、质量、使用率、错误率、业务影响。"
        ],
        [
          "学习机制",
          "Failure Log、Prompt/Skill 更新、SOP 更新、回归测试。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-07-6",
      "text": "6. Agent：从助手到可管理的系统能力"
    },
    {
      "type": "paragraph",
      "text": "Agent 不应被理解为“更聪明的聊天窗口”。在公司场景中，agent 是一个能在明确目标和权限内读取上下文、调用工具、执行步骤、记录结果并在不确定时升级给人的系统能力。它的价值来自可管理，而不是来自看起来像人。"
    },
    {
      "type": "table",
      "id": "table-14",
      "rows": [
        [
          "Agent 建设原则 先从低风险、边界清楚、反馈快的任务开始。每个 agent 都必须有任务边界、权限、日志、质量门、人工升级路径和停用条件。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-09-6-1",
      "text": "6.1 Agent 的适用场景"
    },
    {
      "type": "table",
      "id": "table-15",
      "rows": [
        [
          "适合 agent 的工作",
          "原因",
          "例子"
        ],
        [
          "重复、规则清楚、结果可检查",
          "容易定义通过标准和回归测试。",
          "工单分类、会议行动项、CRM 字段补全。"
        ],
        [
          "跨工具搬运但判断较低",
          "AI 可以减少人工切换系统。",
          "从会议纪要提取任务并写入任务系统。"
        ],
        [
          "需要持续监控和提醒",
          "agent 可以按规则定期检查状态。",
          "客户承诺到期提醒、项目延期预警。"
        ],
        [
          "需要先检索再生成",
          "RAG 和来源引用可以降低幻觉风险。",
          "基于知识库生成客户答复初稿。"
        ],
        [
          "需要模板化专业输出",
          "可以把专家经验写成 Skill 或 SOP。",
          "PRD 初稿、周报、复盘、合同摘要。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-10-6-2",
      "text": "6.2 不适合直接交给 agent 的工作"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "需要商业承诺、价格让步、合同签署、付款、删除数据、权限变更的动作。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "涉及员工薪酬、招聘淘汰、绩效评价、敏感个人信息的判断。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "输入数据缺失、规则未定义、结果难以检查的复杂任务。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "一旦错误会对客户、合规、财务或生产系统造成高影响的流程。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "需要建立信任、处理情绪或进行高 stakes 谈判的工作。"
    },
    {
      "type": "heading2",
      "id": "topic-11-6-3",
      "text": "6.3 从 prototype 到 production 的 AgentOps"
    },
    {
      "type": "paragraph",
      "text": "Google Cloud 的资料把从原型到生产的 agent 建设分为模型、工具、RAG、可观察性、CI/CD、基础设施和责任 AI 等部分。对本公司来说，可以把 AgentOps 落成以下检查项。"
    },
    {
      "type": "table",
      "id": "table-16",
      "rows": [
        [
          "检查项",
          "最低要求"
        ],
        [
          "任务定义",
          "输入、输出、成功标准和失败条件写清楚。"
        ],
        [
          "上下文与 RAG",
          "重要回答必须基于批准数据源，并返回来源。"
        ],
        [
          "工具权限",
          "每个工具调用有最小权限、动作范围和日志。"
        ],
        [
          "可观察性",
          "记录触发、读取数据、工具调用、输出、审核人、异常。"
        ],
        [
          "测试",
          "有正常样例、边界样例、失败样例和回归测试。"
        ],
        [
          "质量门",
          "高风险输出必须人工审核。"
        ],
        [
          "停用机制",
          "出现高严重度错误时可以暂停 agent 或降级为人工流程。"
        ],
        [
          "版本管理",
          "Prompt、Skill、工具权限和评估集都要版本化。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-08-7",
      "text": "7. 产品与研发：软件工厂的工作方式"
    },
    {
      "type": "paragraph",
      "text": "AI 让写代码、生成测试和搭建原型的速度大幅提高。研发管理的核心问题也随之改变：瓶颈不再只是产能，而是选择什么、如何保持架构一致、如何避免 agentic technical debt，以及如何让每次 AI 协作都继承前一次的上下文。"
    },
    {
      "type": "heading2",
      "id": "topic-12-7-1",
      "text": "7.1 从需求到代码的最小工作流"
    },
    {
      "type": "table",
      "id": "table-17",
      "rows": [
        [
          "步骤",
          "产物",
          "质量要求"
        ],
        [
          "问题定义",
          "Problem Brief",
          "用户、场景、频率、痛点和证据清楚。"
        ],
        [
          "范围定义",
          "Scope Note",
          "明确做什么、不做什么，以及新增范围的证据门槛。"
        ],
        [
          "架构约束",
          "Architecture Decision Record",
          "关键技术选择、边界、风险和替代方案可追溯。"
        ],
        [
          "实现计划",
          "Implementation Plan",
          "任务拆分、测试策略、回滚方案、影响范围明确。"
        ],
        [
          "代码生成与修改",
          "PR / Changeset",
          "AI 生成内容必须经过人类审查和自动测试。"
        ],
        [
          "验证",
          "Test Report",
          "单元、集成、权限、安全和回归测试按风险匹配。"
        ],
        [
          "上线后学习",
          "Release Note / Failure Log",
          "真实使用数据、错误和改进进入知识库。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-13-7-2",
      "text": "7.2 防止 AI 技术债"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "任何进入主代码库的 AI 生成代码，都必须有清楚的需求、范围和测试。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "不要让每次 AI session 重新解释系统。代码库需要稳定的上下文文件、架构说明和约束文档。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "MVP 阶段可以接受局部技术债，但必须记录债务、触发条件和清理计划。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "功能可以快，安全不能省。认证、授权、数据访问、日志和回滚必须在进入真实用户前检查。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "每次大改动后要更新相关知识条目，否则 Company Brain 会逐渐失真。"
    },
    {
      "type": "heading2",
      "id": "topic-14-7-3",
      "text": "7.3 研发质量门"
    },
    {
      "type": "table",
      "id": "table-18",
      "rows": [
        [
          "检查项",
          "问题"
        ],
        [
          "范围",
          "这次变更是否仍在已批准的 scope 内？"
        ],
        [
          "架构",
          "是否违反已有架构约束或引入重复实现？"
        ],
        [
          "安全",
          "是否影响认证、授权、数据访问、密钥、日志或依赖？"
        ],
        [
          "测试",
          "是否覆盖正常路径、异常路径和回归场景？"
        ],
        [
          "可维护性",
          "后续开发者和 AI 是否能读懂这次变更？"
        ],
        [
          "可回滚",
          "出现问题是否能快速恢复？"
        ],
        [
          "知识库",
          "相关 ADR、SOP、Release Note 是否更新？"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-09-8",
      "text": "8. 人才与责任：DRI、角色和团队结构"
    },
    {
      "type": "paragraph",
      "text": "AI-native 公司不会减少责任，反而要求责任更清楚。因为 AI 能把动作放大，任何模糊的目标、权限和审核都会被放大成系统性风险。DRI 机制的作用，是让每个关键结果都有唯一最终负责人。"
    },
    {
      "type": "heading2",
      "id": "topic-15-8-1",
      "text": "8.1 DRI 的职责"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "定义目标、范围、成功标准、截止时间和交付物。"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "设计 AI Loop，包括输入、工具、输出、写回和质量门。"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "确认数据来源、权限、引用规则和更新机制。"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "决定哪些输出可直接使用，哪些必须审核，哪些禁止自动执行。"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "处理风险、例外、升级、回滚和暂停。"
    },
    {
      "type": "list",
      "listType": "number",
      "text": "组织复盘，把失败转化为 SOP、Prompt、Skill、权限或数据结构改进。"
    },
    {
      "type": "heading2",
      "id": "topic-16-8-2",
      "text": "8.2 关键角色"
    },
    {
      "type": "table",
      "id": "table-19",
      "rows": [
        [
          "角色",
          "职责",
          "典型产物"
        ],
        [
          "Company AI OS DRI",
          "维护公司 AI 操作系统、Guidebook、Scorecard 和跨团队优先级。",
          "Roadmap、Scorecard、Company OS Update。"
        ],
        [
          "Function AI DRI",
          "负责本职能的 AI Worklog、候选 Loop、培训和案例沉淀。",
          "团队 Loop Inventory、案例库、培训记录。"
        ],
        [
          "AI Loop DRI",
          "负责单个 Loop 的目标、上线、质量、风险和复盘。",
          "AI Loop Card、Quality Gate、Failure Log。"
        ],
        [
          "Data Owner",
          "负责数据源质量、权限、更新和引用。",
          "Source Registry、权限说明、QA 修复。"
        ],
        [
          "Agent Owner",
          "负责 agent 的任务边界、权限、日志、测试和停用。",
          "Agent Card、Action Log、测试集。"
        ],
        [
          "Reviewer",
          "按质量门审核输出。",
          "审核记录、修改意见、通过/退回决定。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-17-8-3",
      "text": "8.3 招聘与组织扩张原则"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "优先招聘能定义问题、管理系统、审查输出和改进流程的人。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "不要因为流程混乱而招聘。先把流程写清楚，再判断是否需要人。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "招聘应放大已经验证的系统能力，而不是替代尚未建立的系统。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "每个新岗位都应说明：哪些工作由人做，哪些工作由 AI 做，哪些质量门由人负责。"
    },
    {
      "type": "heading1",
      "id": "section-10-9",
      "text": "9. 治理：Policy、Quality Gate 与风险分层"
    },
    {
      "type": "paragraph",
      "text": "治理不是为了减慢 AI 使用，而是为了让 AI 使用可以扩大。没有治理的 AI 使用会形成两类问题：一类是数据和合规风险，另一类是质量和责任风险。本公司采用风险分层，而不是对所有 AI 使用一刀切。"
    },
    {
      "type": "heading2",
      "id": "topic-18-9-1",
      "text": "9.1 数据等级"
    },
    {
      "type": "table",
      "id": "table-20",
      "rows": [
        [
          "等级",
          "例子",
          "默认规则"
        ],
        [
          "公开",
          "官网、公开资料、公开招聘信息。",
          "可用于批准工具，仍需注明来源。"
        ],
        [
          "内部",
          "一般会议纪要、内部 SOP、非敏感项目资料。",
          "仅用于公司批准工具，对外使用前需审核。"
        ],
        [
          "敏感",
          "客户名单、报价、合同、财务、HR、源码、未发布产品。",
          "不得进入未批准工具，需要 DRI 审核和日志。"
        ],
        [
          "限制访问",
          "薪酬、融资、重大商业条款、核心密钥、受监管数据。",
          "仅授权人员和批准系统处理，通常禁止外部模型直接读取。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-19-9-2",
      "text": "9.2 风险等级"
    },
    {
      "type": "table",
      "id": "table-21",
      "rows": [
        [
          "风险",
          "场景",
          "AI 权限",
          "人类责任"
        ],
        [
          "低",
          "内部摘要、公开资料整理、头脑风暴。",
          "可生成初稿。",
          "使用者确认。"
        ],
        [
          "中",
          "客户邮件、PRD、销售分析、招聘初筛。",
          "可生成建议和初稿。",
          "DRI 审核。"
        ],
        [
          "高",
          "合同、薪酬、融资、客户承诺、生产代码、财务付款。",
          "只辅助分析或草拟。",
          "DRI 或管理层审批。"
        ],
        [
          "禁止",
          "上传敏感数据到未批准工具、绕过审批、自动承诺商业条款。",
          "禁止。",
          "违规处理。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-20-9-3",
      "text": "9.3 Quality Gate"
    },
    {
      "type": "table",
      "id": "table-22",
      "rows": [
        [
          "检查项",
          "问题",
          "不通过处理"
        ],
        [
          "来源",
          "输出是否有可访问来源？来源是否过期？",
          "补来源；无法补充则不得用于决策。"
        ],
        [
          "事实",
          "数字、日期、客户、合同、功能状态是否准确？",
          "返工并记录错误类型。"
        ],
        [
          "权限",
          "是否读取或暴露了不该访问的数据？",
          "停止使用并升级。"
        ],
        [
          "合规",
          "是否涉及个人信息、版权、监管或内容安全？",
          "合规或法务确认。"
        ],
        [
          "业务逻辑",
          "是否符合战略、客户承诺、产品路线和交付能力？",
          "DRI 判断或升级。"
        ],
        [
          "语气",
          "是否符合公司表达和客户关系？",
          "人工改写。"
        ],
        [
          "可执行性",
          "是否有 owner、deadline、写回位置？",
          "补全后再通过。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-11-10",
      "text": "10. 知识库运营：如何让本文件持续有用"
    },
    {
      "type": "paragraph",
      "text": "本 Guidebook 本身也是 Company Brain 的一部分。它不能写完就冻结。AI 工具、监管、业务流程和组织结构都会变化，因此知识库需要明确的维护节奏和修改规则。"
    },
    {
      "type": "heading2",
      "id": "topic-21-10-1",
      "text": "10.1 维护机制"
    },
    {
      "type": "table",
      "id": "table-23",
      "rows": [
        [
          "机制",
          "频率",
          "产出"
        ],
        [
          "Company OS Review",
          "每月",
          "更新 Guidebook、Policy、模板和术语。"
        ],
        [
          "AI Loop Portfolio Review",
          "每月",
          "决定哪些 Loop 扩大、暂停、合并或废弃。"
        ],
        [
          "Company Brain QA Review",
          "每两周",
          "检查标准问题正确率、引用质量和权限问题。"
        ],
        [
          "Failure Review",
          "每周",
          "查看高频错误、严重错误和修复进展。"
        ],
        [
          "Prompt / Skill Review",
          "每月",
          "版本化重要 Prompt、Skill 和 agent 指令。"
        ],
        [
          "Training Update",
          "每月",
          "根据新案例更新培训材料。"
        ]
      ]
    },
    {
      "type": "heading2",
      "id": "topic-22-10-2",
      "text": "10.2 知识库写作风格"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "先写结论，再写背景。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "能用具体规则就不用抽象形容词。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "避免“赋能、打通、闭环生态、全面智能化”等空泛表达。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "每一条要求都尽量写清 owner、输入、输出、验收和例外。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "引用外部资料时，说明它对本公司的启发，不把外部案例直接当成公司结论。"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "所有制度性条目都要说明适用范围和更新责任。"
    },
    {
      "type": "heading1",
      "id": "section-12-11",
      "text": "11. 指标与复盘：怎样判断系统变好"
    },
    {
      "type": "paragraph",
      "text": "AI-native 建设不能只看活跃人数和调用次数。更可靠的指标应同时覆盖记录性、查询性、流程运行、质量控制、学习速度、业务结果和风险。"
    },
    {
      "type": "table",
      "id": "table-24",
      "rows": [
        [
          "维度",
          "指标"
        ],
        [
          "记录性",
          "正式会议纪要覆盖率、Decision Log 完整度、客户反馈来源完整度。"
        ],
        [
          "查询性",
          "Company Brain 标准问题正确率、引用准确率、过期信息比例。"
        ],
        [
          "流程运行",
          "AI Loop MVP 数、真实运行次数、写回成功率、持续使用率。"
        ],
        [
          "质量控制",
          "Quality Gate 覆盖率、一次通过率、退回原因分布。"
        ],
        [
          "学习速度",
          "Failure Log 数、修复率、回归测试通过率、Prompt/SOP 更新次数。"
        ],
        [
          "业务结果",
          "客户响应时间、研发周期、销售跟进速度、支持首响时间、交付质量。"
        ],
        [
          "风险控制",
          "数据违规、越权访问、未经审批动作、高严重度错误。"
        ],
        [
          "组织能力",
          "员工 AI Worklog 质量、DRI 覆盖率、培训完成率、可复用案例数。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-13-12",
      "text": "12. 90 天落地路线"
    },
    {
      "type": "paragraph",
      "text": "90 天路线不是硬性排期，而是依赖关系。共识、责任、记录和规则必须在扩大自动化之前完成。"
    },
    {
      "type": "table",
      "id": "table-25",
      "rows": [
        [
          "阶段",
          "周期",
          "主要动作",
          "通过标准"
        ],
        [
          "A 共识与边界",
          "第 1-2 周",
          "发布 Guidebook；明确 AI OS DRI；发布数据等级、工具清单和红线。",
          "管理层确认定义和边界，全员知道可做和不可做。"
        ],
        [
          "B 记录与知识库",
          "第 2-4 周",
          "上线 Meeting Notes、Decision Log、AI Worklog、Source Registry。",
          "90% 正式会议有纪要，关键决策和客户反馈可追溯。"
        ],
        [
          "C Brain MVP",
          "第 4-6 周",
          "接入 3-5 类核心数据；建立 30-50 个标准问题；建立反馈机制。",
          "标准问题正确率达到 70% 以上，答案有来源。"
        ],
        [
          "D Loop MVP",
          "第 6-10 周",
          "选择 2-3 个 Loop，完成 Loop Card、Policy、Quality Gate 和 Failure Log。",
          "每个 Loop 真实运行 5 次以上，输出写回系统。"
        ],
        [
          "E Agent 与扩展",
          "第 10-12 周",
          "把稳定 Loop 中低风险步骤产品化为 agent 或自动化。",
          "有 Action Log、测试集、人工升级和停用机制。"
        ],
        [
          "F 固化",
          "持续",
          "每周 Demo Review，每月 Portfolio Review 和 Guidebook 更新。",
          "AI native 成为管理节奏，而不是一次性项目。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-14-13",
      "text": "13. 内部培训设计"
    },
    {
      "type": "paragraph",
      "text": "培训目标不是教员工记住工具功能，而是让他们掌握新的工作方式：如何留下可复用 artifact，如何判断数据能不能用，如何设计 AI Loop，如何审核 AI 输出，如何把失败写进系统。"
    },
    {
      "type": "table",
      "id": "table-26",
      "rows": [
        [
          "培训模块",
          "对象",
          "核心内容",
          "练习"
        ],
        [
          "AI native 共识",
          "全员",
          "定义、反面清单、员工行为要求。",
          "判断 5 个案例是否属于 AI native。"
        ],
        [
          "数据与安全",
          "全员",
          "数据等级、工具边界、禁止动作。",
          "给 10 个数据样例分类。"
        ],
        [
          "Artifact 与知识库",
          "全员",
          "会议纪要、Decision Log、客户反馈、AI Worklog。",
          "把一次会议转成可检索条目。"
        ],
        [
          "AI Loop 设计",
          "DRI/管理者",
          "Trigger、Data、Policy、Output、Write-back、Quality Gate。",
          "填写一张 AI Loop Card。"
        ],
        [
          "AgentOps",
          "技术/运营 owner",
          "权限、日志、测试、RAG、停用机制。",
          "设计一个低风险 agent 的上线检查。"
        ],
        [
          "质量门与复盘",
          "Reviewer/DRI",
          "来源、事实、权限、合规、业务逻辑、Failure Log。",
          "审核一份 AI 生成输出并写复盘。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-15-14",
      "text": "14. FAQ"
    },
    {
      "type": "table",
      "id": "table-27",
      "rows": [
        [
          "问题",
          "回答"
        ],
        [
          "1. AI native 是不是让所有人都用 AI？",
          "不是。重点是公司关键知识可查询，高频流程可被 AI 参与，重要输出可审核，失败可复盘。"
        ],
        [
          "2. 为什么不直接多招人？",
          "招聘可以放大能力，但不能替代流程和知识系统。先用 AI 和流程验证工作是否值得长期放大。"
        ],
        [
          "3. AI 输出出错谁负责？",
          "使用该输出进入业务结果的人和对应 DRI 负责。AI 不是责任主体。"
        ],
        [
          "4. 没有来源的回答能不能用？",
          "可用于启发或草稿，不能用于关键决策、客户承诺、合同、财务、HR、生产系统或对外发布。"
        ],
        [
          "5. 什么是好的 AI Loop？",
          "目标清楚、输入可靠、风险可控、输出写回、质量可审、失败可学、使用者愿意持续用。"
        ],
        [
          "6. 什么情况下必须人工审核？",
          "涉及客户、合同、付款、薪酬、招聘、敏感数据、生产系统、监管或对外公开内容。"
        ],
        [
          "7. Agent 和自动化有什么区别？",
          "自动化按固定规则执行；agent 可以基于上下文和工具完成多步任务，但因此更需要权限、日志和质量门。"
        ],
        [
          "8. 为什么要写 Failure Log？",
          "因为手工修一版不会让系统变好。错误必须变成数据、提示词、SOP、权限或质量门的改进。"
        ],
        [
          "9. Guidebook 谁维护？",
          "Company AI OS DRI 负责版本；各职能 DRI 负责本团队条目；Data Owner 和 Agent Owner 负责对应资产。"
        ],
        [
          "10. 多久更新一次？",
          "v1.1 发布后每月更新一次，遇到重大工具、监管、数据或高严重度失败时随时更新。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-16-a",
      "text": "附录 A：模板清单"
    },
    {
      "type": "table",
      "id": "table-28",
      "rows": [
        [
          "模板",
          "用途",
          "最低字段"
        ],
        [
          "AI Loop Card",
          "设计和评审单个 AI Loop。",
          "名称、目标、DRI、触发、输入、动作、输出、写回、质量门、指标、学习。"
        ],
        [
          "Company Brain Source Registry",
          "登记可检索数据源。",
          "名称、位置、owner、类型、等级、更新频率、权限、引用能力、状态。"
        ],
        [
          "AI Worklog",
          "发现可复用案例和候选 Loop。",
          "原任务、AI 参与方式、工具、数据等级、输出、质量变化、可复用性。"
        ],
        [
          "Decision Log",
          "沉淀关键决策。",
          "标题、日期、DRI、背景、选项、决定、依据、影响、链接、复盘日期。"
        ],
        [
          "Quality Gate Checklist",
          "审核 AI 输出。",
          "输出类型、风险等级、必查项、审核人、通过标准、不通过处理。"
        ],
        [
          "Failure Log",
          "记录错误并推动改进。",
          "错误、Loop、类型、影响、根因、修复、owner、回归测试、状态。"
        ],
        [
          "Prompt / Skill Registry",
          "版本化重要提示词和技能。",
          "名称、版本、用途、输入、输出、测试样例、修改原因、审批状态。"
        ],
        [
          "Agent Card",
          "定义 agent 的任务边界。",
          "目标、权限、工具、输入、输出、日志、质量门、升级、停用条件。"
        ],
        [
          "Agent Action Log",
          "审计 agent 动作。",
          "时间、触发、读取数据、工具调用、输出、写回、审核、异常、日志链接。"
        ],
        [
          "AI-native Scorecard",
          "管理层追踪成熟度。",
          "记录性、查询性、流程运行、质量控制、学习速度、业务结果、风险。"
        ]
      ]
    },
    {
      "type": "heading1",
      "id": "section-17-b",
      "text": "附录 B：参考资料"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "The Founder's Playbook: Building an AI-Native Startup：本地 PDF：The Founder's Playbook-Building an AI-Native Startup.pdf"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "Y Combinator, The Playbook For Building An AI-Native Company：https://www.ycombinator.com/library/OX-the-playbook-for-building-an-ai-native-company"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "YouTube, The Playbook for Building an AI Native Company：https://www.youtube.com/watch?v=X_JsIHUfUjc"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "Wave transcript mirror for the YC episode：https://pod.wave.co/podcast/y-combinator-startup-podcast/the-playbook-for-building-an-ai-native-company"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "Bttr, Burn Tokens, Not Headcount：https://www.makebttr.com/insights/burn-tokens-not-headcount"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "Anthropic Claude, Building AI Agents for Startups：https://claude.com/blog/building-ai-agents-for-startups"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "Google Cloud, Startup technical guide: AI agents：https://cloud.google.com/resources/content/building-ai-agents"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "NIST AI Risk Management Framework：https://www.nist.gov/itl/ai-risk-management-framework"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "ISO/IEC 42001 AI management system：https://www.iso.org/standard/42001"
    },
    {
      "type": "list",
      "listType": "bullet",
      "text": "工业和信息化部等，生成式人工智能服务管理暂行办法：https://www.miit.gov.cn/zcfg/qtl/art/2023/art_f4e8f71ae1dc43b0980b962907b7738f.html"
    },
    {
      "type": "heading1",
      "id": "section-18",
      "text": "版本记录"
    },
    {
      "type": "table",
      "id": "table-29",
      "rows": [
        [
          "版本",
          "日期",
          "说明"
        ],
        [
          "v1.0",
          "2026-05-30",
          "基于原路线图形成内部执行版。"
        ],
        [
          "v1.1",
          "2026-05-30",
          "按知识库和内部培训用途重写，加入指定 PDF、YC/YouTube、Bttr、Claude、Google Cloud 等资料。"
        ]
      ]
    }
  ],
  "versions": [
    {
      "id": "v01",
      "slug": "version-01-command-center",
      "name": "Command Center",
      "cn_name": "指挥中心版",
      "kicker": "Company OS Command Center",
      "concept": "深色企业控制台，把 Company Brain、AI Loop、治理和责任机制呈现为公司操作系统的指挥中心，适合管理层宣贯和全员大会投屏。"
    },
    {
      "id": "v02",
      "slug": "version-02-knowledge-atlas",
      "name": "Knowledge Atlas",
      "cn_name": "知识地图版",
      "kicker": "Searchable Knowledge Atlas",
      "concept": "明亮、克制的知识地图风格，强调可检索、可追溯、可维护，适合放进公司知识库首页长期阅读。"
    },
    {
      "id": "v03",
      "slug": "version-03-neon-protocol",
      "name": "Neon Protocol",
      "cn_name": "协议矩阵版",
      "kicker": "AI Native Protocol Matrix",
      "concept": "高对比、偏工程协议感的视觉，把制度、检查项和质量门做成可执行协议，适合技术、Agent owner 与流程负责人使用。"
    },
    {
      "id": "v04",
      "slug": "version-04-executive-briefing",
      "name": "Executive Briefing",
      "cn_name": "管理简报版",
      "kicker": "Executive AI Native Briefing",
      "concept": "精致商务简报风格，降低视觉噪音、突出制度可信度，适合高管、业务负责人和跨部门评审会议。"
    },
    {
      "id": "v05",
      "slug": "version-05-workflow-lab",
      "name": "Workflow Lab",
      "cn_name": "流程实验室版",
      "kicker": "Workflow Lab for Real AI Loops",
      "concept": "实验室和流程工位感，突出 Trigger、Data、Policy、Tool、Output、Write-back、Quality Gate 的运行链路，适合做 Loop 设计工作坊。"
    },
    {
      "id": "v06",
      "slug": "version-06-training-studio",
      "name": "Training Studio",
      "cn_name": "培训工作坊版",
      "kicker": "Internal Training Studio",
      "concept": "更温和的培训界面，阅读节奏更轻，强调 FAQ、培训模块和员工行为要求，适合全员学习和新人 onboarding。"
    },
    {
      "id": "v07",
      "slug": "version-07-governance-console",
      "name": "Governance Console",
      "cn_name": "治理审计版",
      "kicker": "Policy, Risk & Quality Gates",
      "concept": "治理与审计台风格，强调数据等级、风险等级、Quality Gate 和 Failure Log，适合安全、合规、管理者做边界宣贯。"
    },
    {
      "id": "v08",
      "slug": "version-08-product-ops-deck",
      "name": "Product Ops Deck",
      "cn_name": "产品运营版",
      "kicker": "Product & Engineering Operating Deck",
      "concept": "产品运营驾驶舱风格，密度更高、扫描效率更强，适合研发、产品、运营在日常工作中快速查表和复用模板。"
    },
    {
      "id": "v09",
      "slug": "version-09-black-book",
      "name": "Black Book",
      "cn_name": "黑皮书版",
      "kicker": "AI Native Company Black Book",
      "concept": "极简黑白手册风格，去掉多余装饰、突出正文和表格的权威感，适合发布成正式制度手册。"
    },
    {
      "id": "v10",
      "slug": "version-10-future-os",
      "name": "Future OS Canvas",
      "cn_name": "未来操作系统版",
      "kicker": "Future Company Operating System",
      "concept": "沉浸式未来 OS 风格，以大型主视觉和动态面板营造科技公司气质，适合内部发布会、AI native 专题页和宣传入口。"
    }
  ],
  "stats": {
    "blocks": 162,
    "sections": 18,
    "heading2": 22,
    "tables": 29,
    "faqRows": 10
  }
};
