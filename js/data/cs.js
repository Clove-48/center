/**
 * 计算机类专业模板
 * 9 个方向：前端 / 后端 / 算法 / 数据分析 / 产品经理 / 测试 / DevOps / UI/UX / AI
 * 每个方向 2-3 个岗位，每个岗位 5-7 个核心技能
 */
(function () {
  window.__DATA_CS = {
    id: "cs",
    name: "计算机类",
    icon: "code-2",
    color: "#6366F1",
    directions: [
      {
        id: "frontend",
        name: "前端开发",
        tagline: "把设计稿变成可交互的网页体验",
        description: "负责网页与 Web 应用的视觉与交互实现，使用 HTML / CSS / JavaScript 及现代框架（React / Vue）。",
        color: "#6366F1",
        tags: ["frontend"],
        baseScore: 50,
        illustration: "frontend",
        jobs: [
          {
            id: "fe_jr",
            title: "初级前端开发工程师",
            level: "校招/实习",
            salaryRange: "12K-20K",
            companies: ["字节跳动", "美团", "小米", "Shopee"],
            skills: [
              { id: "fe_html", name: "HTML / CSS 基础", jdOriginal: "熟练掌握 HTML5、CSS3 语法", campusTranslation: "选修《Web 前端开发基础》课程", campusEquivalents: [{ type: "course", name: "《Web 前端开发基础》", semester: "本学期可执行" }, { type: "self-study", name: "freeCodeCamp 响应式网页认证", semester: "本学期可执行" }] },
              { id: "fe_js", name: "JavaScript 核心", jdOriginal: "熟悉 ES6+ 语法", campusTranslation: "系统学习 JS 基础 + 异步编程", campusEquivalents: [{ type: "course", name: "《JavaScript 程序设计》", semester: "本学期可执行" }, { type: "project", name: "实现一个 Todo List", semester: "本学期可执行" }] },
              { id: "fe_react", name: "React / Vue 框架", jdOriginal: "熟练使用至少一种主流框架", campusTranslation: "跟随官方文档完成一个 SPA", campusEquivalents: [{ type: "self-study", name: "React 官方教程", semester: "本学期可执行" }] },
              { id: "fe_git", name: "Git 与协作", jdOriginal: "熟悉 Git 工作流", campusTranslation: "参与一个开源项目并提交 PR", campusEquivalents: [{ type: "self-study", name: "Learn Git Branching", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "fe_mid",
            title: "高级前端开发工程师",
            level: "1-3 年经验",
            salaryRange: "20K-35K",
            companies: ["阿里", "腾讯", "百度", "滴滴"],
            skills: [
              { id: "fe_ts", name: "TypeScript", jdOriginal: "熟练使用 TypeScript 大型项目", campusTranslation: "用 TS 重构之前做过的 JS 项目", campusEquivalents: [{ type: "self-study", name: "TypeScript Handbook 精读", semester: "本学期可执行" }] },
              { id: "fe_state", name: "状态管理", jdOriginal: "熟悉 Redux/Zustand 等", campusTranslation: "在个人项目中引入状态管理", campusEquivalents: [{ type: "project", name: "用 Redux 重构博客", semester: "本学期可执行" }] },
              { id: "fe_eng", name: "工程化与构建", jdOriginal: "熟悉 Vite/Webpack", campusTranslation: "搭建一个组件库并发布到 npm", campusEquivalents: [{ type: "project", name: "校园 UI 组件库", semester: "下学期可执行" }] },
              { id: "fe_a11y", name: "可访问性 (A11Y)", jdOriginal: "理解 WCAG 规范", campusTranslation: "为个人项目添加键盘导航和 ARIA", campusEquivalents: [{ type: "self-study", name: "MDN 可访问性教程", semester: "本学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "backend",
        name: "后端开发",
        tagline: "让数据在服务端高效、安全地流转",
        description: "负责服务端业务逻辑、数据库设计、API 开发，关注高并发、高可用与安全。",
        color: "#0EA5E9",
        tags: ["backend"],
        baseScore: 50,
        illustration: "backend",
        jobs: [
          {
            id: "be_jr",
            title: "后端开发工程师",
            level: "校招/实习",
            salaryRange: "13K-22K",
            companies: ["字节跳动", "美团", "Shopee", "B 站"],
            skills: [
              { id: "be_lang", name: "至少一门后端语言", jdOriginal: "熟练 Java/Go/Python/C++ 一门", campusTranslation: "选定一门语言深入学习", campusEquivalents: [{ type: "course", name: "《Java 程序设计》", semester: "本学期可执行" }, { type: "project", name: "命令行图书管理系统", semester: "本学期可执行" }] },
              { id: "be_db", name: "数据库基础", jdOriginal: "熟悉 MySQL/PostgreSQL", campusTranslation: "选修数据库课程 + SQL 刷题", campusEquivalents: [{ type: "course", name: "《数据库系统原理》", semester: "本学期可执行" }, { type: "self-study", name: "LeetCode SQL 50 题", semester: "本学期可执行" }] },
              { id: "be_http", name: "HTTP 与 RESTful API", jdOriginal: "理解 HTTP 协议", campusTranslation: "阅读《图解 HTTP》", campusEquivalents: [{ type: "self-study", name: "《图解 HTTP》前 6 章", semester: "本学期可执行" }] },
              { id: "be_linux", name: "Linux 与命令行", jdOriginal: "熟练使用 Linux 常用命令", campusTranslation: "在 Linux 上完成日常开发", campusEquivalents: [{ type: "self-study", name: "MIT Missing Semester 中文版", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "be_mid",
            title: "高级后端 / 架构师",
            level: "3-5 年经验",
            salaryRange: "25K-50K",
            companies: ["阿里", "腾讯", "字节", "蚂蚁"],
            skills: [
              { id: "be_micro", name: "微服务与分布式", jdOriginal: "理解微服务、消息队列", campusTranslation: "读《数据密集型应用系统设计》", campusEquivalents: [{ type: "self-study", name: "DDIA 中文版前 5 章", semester: "本学期可执行" }] },
              { id: "be_mq", name: "消息队列", jdOriginal: "熟悉 Kafka / RocketMQ", campusTranslation: "在个人项目中引入 Redis Stream", campusEquivalents: [{ type: "project", name: "校园活动报名系统", semester: "下学期可执行" }] },
              { id: "be_cloud", name: "云原生", jdOriginal: "掌握 Docker、K8s", campusTranslation: "完成 K8s 入门并部署应用", campusEquivalents: [{ type: "self-study", name: "Kubernetes 官方教程", semester: "下学期可执行" }] },
              { id: "be_os", name: "操作系统基础", jdOriginal: "了解进程/线程/内存/IO", campusTranslation: "选修操作系统课程", campusEquivalents: [{ type: "course", name: "《操作系统》", semester: "本学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "algorithm",
        name: "算法工程师",
        tagline: "用数学与代码解决复杂问题",
        description: "面向搜索、推荐、广告、CV、NLP 等场景，设计和实现核心算法。",
        color: "#10B981",
        tags: ["ai"],
        baseScore: 50,
        illustration: "algorithm",
        jobs: [
          {
            id: "alg_ml",
            title: "机器学习工程师",
            level: "校招/1-3 年",
            salaryRange: "20K-40K",
            companies: ["字节", "美团", "快手", "B 站"],
            skills: [
              { id: "alg_ml", name: "机器学习基础", jdOriginal: "熟悉 LR / GBDT / FM / DNN", campusTranslation: "学习李宏毅 ML 课程", campusEquivalents: [{ type: "course", name: "《机器学习》", semester: "本学期可执行" }, { type: "self-study", name: "李宏毅《机器学习》公开课", semester: "本学期可执行" }] },
              { id: "alg_dl", name: "深度学习", jdOriginal: "熟悉 CNN/RNN/Transformer", campusTranslation: "选修《深度学习》课程", campusEquivalents: [{ type: "course", name: "《深度学习》", semester: "下学期可执行" }] },
              { id: "alg_math", name: "数学基础", jdOriginal: "扎实的概率论、线性代数", campusTranslation: "重温《概率论》《线性代数》", campusEquivalents: [{ type: "course", name: "《概率论与数理统计》", semester: "本学期可执行" }] },
              { id: "alg_leetcode", name: "编程与算法题", jdOriginal: "能熟练解决中等难度算法题", campusTranslation: "系统刷 LeetCode 200+ 题", campusEquivalents: [{ type: "self-study", name: "LeetCode 热题 HOT 100", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "alg_cv",
            title: "计算机视觉工程师",
            level: "1-3 年",
            salaryRange: "20K-40K",
            companies: ["商汤", "旷视", "字节", "百度"],
            skills: [
              { id: "alg_cnn", name: "CNN 与图像处理", jdOriginal: "熟悉 ResNet / YOLO / ViT", campusTranslation: "完成 CS231n 课程", campusEquivalents: [{ type: "self-study", name: "CS231n 公开课", semester: "本学期可执行" }] },
              { id: "alg_seg", name: "图像分割/检测", jdOriginal: "能复现主流检测/分割模型", campusTranslation: "在 Kaggle 完成 1 个图像任务", campusEquivalents: [{ type: "competition", name: "Kaggle 入门赛", semester: "本学期可执行" }] },
              { id: "alg_recsys", name: "推荐系统", jdOriginal: "了解召回/排序/重排", campusTranslation: "读《深度学习推荐系统》", campusEquivalents: [{ type: "self-study", name: "王喆《深度学习推荐系统》", semester: "下学期可执行" }] },
              { id: "alg_transformer", name: "Transformer / LLM", jdOriginal: "深入理解 Transformer", campusTranslation: "读《动手学深度学习》", campusEquivalents: [{ type: "self-study", name: "李沐《动手学深度学习》", semester: "本学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "data",
        name: "数据分析",
        tagline: "让数据说出业务的故事",
        description: "通过数据采集、清洗、分析、可视化，为业务决策提供支持。",
        color: "#F59E0B",
        tags: ["data"],
        baseScore: 50,
        illustration: "data",
        jobs: [
          {
            id: "da_bi",
            title: "商业数据分析师",
            level: "校招/1-3 年",
            salaryRange: "13K-25K",
            companies: ["美团", "京东", "滴滴", "快手"],
            skills: [
              { id: "da_sql", name: "SQL 熟练度", jdOriginal: "能编写复杂 SQL", campusTranslation: "完成 SQLZoo + LeetCode SQL", campusEquivalents: [{ type: "self-study", name: "LeetCode SQL 50 题", semester: "本学期可执行" }] },
              { id: "da_python", name: "Python 数据分析", jdOriginal: "熟练使用 Pandas / NumPy", campusTranslation: "完成 Kaggle 微课 + 1 个项目", campusEquivalents: [{ type: "course", name: "《Python 数据分析》", semester: "本学期可执行" }] },
              { id: "da_viz", name: "数据可视化", jdOriginal: "能用 Tableau / PowerBI 制作报表", campusTranslation: "完成 1 个完整的可视化报告", campusEquivalents: [{ type: "self-study", name: "Tableau 官方教程", semester: "本学期可执行" }] },
              { id: "da_biz", name: "业务理解", jdOriginal: "能从业务角度提出建议", campusTranslation: "选修《管理学》", campusEquivalents: [{ type: "self-study", name: "《精益数据分析》", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "da_de",
            title: "数据工程师",
            level: "1-3 年",
            salaryRange: "18K-35K",
            companies: ["字节", "阿里", "腾讯", "美团"],
            skills: [
              { id: "da_spark", name: "大数据处理", jdOriginal: "熟悉 Spark / Flink / Hive", campusTranslation: "读 DDIA 10-12 章", campusEquivalents: [{ type: "self-study", name: "DDIA 10-12 章", semester: "下学期可执行" }] },
              { id: "da_etl", name: "ETL 与数仓", jdOriginal: "理解数仓分层、维度建模", campusTranslation: "选修《大数据技术》", campusEquivalents: [{ type: "course", name: "《大数据技术原理》", semester: "下学期可执行" }] },
              { id: "da_stats", name: "统计学基础", jdOriginal: "熟悉假设检验、A/B 测试", campusTranslation: "选修《统计学》", campusEquivalents: [{ type: "course", name: "《统计学》", semester: "本学期可执行" }] },
              { id: "da_causal", name: "因果推断", jdOriginal: "理解 Do-Calculus、PSM、DID", campusTranslation: "读《The Book of Why》", campusEquivalents: [{ type: "self-study", name: "《The Book of Why》前 8 章", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "product",
        name: "产品经理",
        tagline: "把用户需求变成可落地的产品方案",
        description: "负责需求挖掘、产品设计、跨团队协作与项目推进。",
        color: "#EC4899",
        tags: ["product"],
        baseScore: 50,
        illustration: "product",
        jobs: [
          {
            id: "pm_jr",
            title: "产品经理 / 产品助理",
            level: "校招/实习",
            salaryRange: "12K-22K",
            companies: ["字节", "腾讯", "美团", "小红书"],
            skills: [
              { id: "pm_doc", name: "需求文档撰写", jdOriginal: "能输出清晰的 PRD", campusTranslation: "为校园项目写 1 份完整 PRD", campusEquivalents: [{ type: "project", name: "校园活动管理系统 PRD", semester: "本学期可执行" }] },
              { id: "pm_proto", name: "原型设计", jdOriginal: "熟练使用 Figma / 墨刀", campusTranslation: "完成 Figma 官方教程", campusEquivalents: [{ type: "self-study", name: "Figma 官方教程", semester: "本学期可执行" }] },
              { id: "pm_research", name: "用户调研", jdOriginal: "能设计问卷、用户访谈", campusTranslation: "选修《市场调研》", campusEquivalents: [{ type: "self-study", name: "《洞察用户体验》", semester: "本学期可执行" }] },
              { id: "pm_data", name: "数据敏感度", jdOriginal: "能用 SQL 查询数据", campusTranslation: "完成 SQL 入门", campusEquivalents: [{ type: "self-study", name: "《精益数据分析》第 1-3 章", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "pm_growth",
            title: "增长产品经理",
            level: "2-4 年",
            salaryRange: "20K-40K",
            companies: ["字节", "拼多多", "美团", "滴滴"],
            skills: [
              { id: "pm_ab", name: "A/B 测试", jdOriginal: "能独立设计 A/B 实验", campusTranslation: "选修《实验设计》", campusEquivalents: [{ type: "course", name: "《实验设计与分析》", semester: "下学期可执行" }] },
              { id: "pm_comm", name: "沟通与推动", jdOriginal: "能跨团队协调资源", campusTranslation: "在学生会主导 1 个项目", campusEquivalents: [{ type: "competition", name: "互联网+/挑战杯", semester: "下学期可执行" }] },
              { id: "pm_alg", name: "策略与算法理解", jdOriginal: "理解推荐/搜索/广告策略", campusTranslation: "学习《数据挖掘》", campusEquivalents: [{ type: "course", name: "《数据挖掘》", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "testing",
        name: "测试工程师",
        tagline: "守护产品质量的最后一道防线",
        description: "负责功能测试、自动化测试、性能测试，保障上线质量。",
        color: "#14B8A6",
        tags: ["testing"],
        baseScore: 50,
        illustration: "testing",
        jobs: [
          {
            id: "qa_manual",
            title: "功能测试工程师",
            level: "校招/实习",
            salaryRange: "10K-18K",
            companies: ["阿里", "腾讯", "京东", "网易"],
            skills: [
              { id: "qa_case", name: "用例设计", jdOriginal: "掌握等价类、边界值", campusTranslation: "选修《软件测试》", campusEquivalents: [{ type: "course", name: "《软件测试基础》", semester: "本学期可执行" }] },
              { id: "qa_bug", name: "Bug 定位与跟踪", jdOriginal: "能用 Jira 跟踪缺陷", campusTranslation: "在个人项目用 GitHub Issues", campusEquivalents: [{ type: "self-study", name: "《探索式软件测试》", semester: "本学期可执行" }] },
              { id: "qa_sql", name: "SQL 与数据校验", jdOriginal: "能用 SQL 校验数据", campusTranslation: "完成 SQL 入门刷题", campusEquivalents: [{ type: "self-study", name: "LeetCode SQL 50 题", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "qa_auto",
            title: "自动化测试工程师",
            level: "1-3 年",
            salaryRange: "15K-28K",
            companies: ["字节", "美团", "腾讯", "网易"],
            skills: [
              { id: "qa_selenium", name: "Selenium / Playwright", jdOriginal: "能搭建 Web 自动化框架", campusTranslation: "完成 Playwright 教程", campusEquivalents: [{ type: "self-study", name: "Playwright 官方文档", semester: "本学期可执行" }] },
              { id: "qa_pytest", name: "Pytest 框架", jdOriginal: "熟悉 Python 自动化测试", campusTranslation: "完成 Pytest 教程", campusEquivalents: [{ type: "self-study", name: "Pytest 官方文档", semester: "本学期可执行" }] },
              { id: "qa_jmeter", name: "JMeter 性能测试", jdOriginal: "能进行压力测试", campusTranslation: "完成 JMeter 教程", campusEquivalents: [{ type: "self-study", name: "JMeter 官方教程", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "devops",
        name: "运维 / DevOps",
        tagline: "让服务稳定、高效、安全地运行",
        description: "负责服务器管理、CI/CD、监控、日志、SRE 相关工作。",
        color: "#8B5CF6",
        tags: ["devops"],
        baseScore: 50,
        illustration: "devops",
        jobs: [
          {
            id: "ops_jr",
            title: "运维开发工程师",
            level: "校招/1-3 年",
            salaryRange: "12K-22K",
            companies: ["阿里云", "腾讯云", "字节", "美团"],
            skills: [
              { id: "ops_linux", name: "Linux 深入", jdOriginal: "熟悉 Linux 系统管理", campusTranslation: "在云服务器完成日常运维", campusEquivalents: [{ type: "self-study", name: "《鸟哥的 Linux 私房菜》", semester: "本学期可执行" }] },
              { id: "ops_shell", name: "Shell 脚本", jdOriginal: "能编写自动化脚本", campusTranslation: "完成 10 个实用脚本练习", campusEquivalents: [{ type: "self-study", name: "Shell 脚本 30 例", semester: "本学期可执行" }] },
              { id: "ops_docker", name: "Docker 容器化", jdOriginal: "掌握 Docker", campusTranslation: "完成 Docker 官方入门", campusEquivalents: [{ type: "self-study", name: "Docker 官方教程", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "sre",
            title: "SRE 工程师",
            level: "2-5 年",
            salaryRange: "25K-50K",
            companies: ["字节", "阿里", "腾讯", "SRE 团队"],
            skills: [
              { id: "sre_k8s", name: "Kubernetes", jdOriginal: "深入理解 K8s 架构", campusTranslation: "完成 CKA 认证学习路径", campusEquivalents: [{ type: "self-study", name: "Kubernetes The Hard Way", semester: "下学期可执行" }] },
              { id: "sre_mon", name: "监控与告警", jdOriginal: "熟悉 Prometheus / Grafana", campusTranslation: "为个人项目接入监控", campusEquivalents: [{ type: "project", name: "个人服务接 Prometheus", semester: "下学期可执行" }] },
              { id: "ops_terraform", name: "Terraform / IaC", jdOriginal: "能使用代码管理云资源", campusTranslation: "完成 Terraform 教程", campusEquivalents: [{ type: "self-study", name: "Terraform 官方教程", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "design",
        name: "UI/UX 设计",
        tagline: "用视觉与体验让产品更有温度",
        description: "负责界面视觉设计、交互设计、品牌设计，提升产品易用性与美学。",
        color: "#F43F5E",
        tags: ["design"],
        baseScore: 50,
        illustration: "design",
        jobs: [
          {
            id: "ui_jr",
            title: "UI 设计师",
            level: "校招/1-3 年",
            salaryRange: "10K-20K",
            companies: ["字节", "腾讯", "阿里", "小米"],
            skills: [
              { id: "ui_figma", name: "Figma / Sketch", jdOriginal: "熟练使用至少一种设计工具", campusTranslation: "完成 Figma 官方教程", campusEquivalents: [{ type: "self-study", name: "Figma 官方教程", semester: "本学期可执行" }] },
              { id: "ui_visual", name: "视觉基础", jdOriginal: "掌握色彩、字体、构图", campusTranslation: "读《写给大家看的设计书》", campusEquivalents: [{ type: "self-study", name: "《写给大家看的设计书》", semester: "本学期可执行" }] },
              { id: "ui_spec", name: "设计规范", jdOriginal: "能输出设计规范文档", campusTranslation: "为校园 App 设计视觉规范", campusEquivalents: [{ type: "project", name: "校园社团视觉规范", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "ux_jr",
            title: "UX / 交互设计师",
            level: "1-3 年",
            salaryRange: "13K-25K",
            companies: ["字节", "腾讯", "蚂蚁", "京东"],
            skills: [
              { id: "ux_research", name: "用户研究", jdOriginal: "能进行用户访谈", campusTranslation: "选修《人机交互》", campusEquivalents: [{ type: "course", name: "《人机交互》", semester: "下学期可执行" }] },
              { id: "ux_proto", name: "原型与流程", jdOriginal: "能设计用户流程", campusTranslation: "完成 1 个完整 App UX Case", campusEquivalents: [{ type: "project", name: "校园 App 改版 Case", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "ai",
        name: "AI 工程师",
        tagline: "让机器拥有理解与创造的能力",
        description: "聚焦大模型、生成式 AI、多模态等前沿方向，构建智能应用。",
        color: "#A855F7",
        tags: ["ai"],
        baseScore: 50,
        illustration: "ai",
        jobs: [
          {
            id: "ai_llm",
            title: "大模型应用工程师",
            level: "校招/1-3 年",
            salaryRange: "20K-45K",
            companies: ["字节", "阿里", "腾讯", "月之暗面"],
            skills: [
              { id: "ai_prompt", name: "Prompt Engineering", jdOriginal: "能设计复杂 Prompt", campusTranslation: "读 OpenAI/Anthropic Prompt 指南", campusEquivalents: [{ type: "self-study", name: "DeepLearning.AI Prompt 课程", semester: "本学期可执行" }] },
              { id: "ai_rag", name: "RAG / Agent", jdOriginal: "理解 RAG、Agent 工作原理", campusTranslation: "完成 LangChain 教程", campusEquivalents: [{ type: "self-study", name: "LangChain 官方教程", semester: "本学期可执行" }] },
              { id: "ai_finetune", name: "模型微调", jdOriginal: "能使用 LoRA 微调", campusTranslation: "完成 Hugging Face PEFT 教程", campusEquivalents: [{ type: "self-study", name: "HF PEFT 官方文档", semester: "下学期可执行" }] },
              { id: "ai_python", name: "Python 高级", jdOriginal: "熟悉异步、装饰器、并发", campusTranslation: "完成 Python 进阶", campusEquivalents: [{ type: "course", name: "《Python 高级程序设计》", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "ai_mlops",
            title: "MLOps 工程师",
            level: "1-3 年",
            salaryRange: "20K-40K",
            companies: ["字节", "阿里", "蚂蚁", "京东"],
            skills: [
              { id: "ai_train", name: "分布式训练", jdOriginal: "理解 DeepSpeed / FSDP", campusTranslation: "选修《高性能计算》", campusEquivalents: [{ type: "course", name: "《高性能计算》", semester: "下学期可执行" }] },
              { id: "ai_math", name: "数学基础", jdOriginal: "理解梯度下降、反向传播", campusTranslation: "读 3Blue1Brown 线性代数", campusEquivalents: [{ type: "self-study", name: "3Blue1Brown 线性代数", semester: "本学期可执行" }] },
              { id: "ai_paper", name: "论文阅读与复现", jdOriginal: "能快速阅读顶会论文", campusTranslation: "参加学校科研 + 复现论文", campusEquivalents: [{ type: "project", name: "参与导师课题组", semester: "下学期可执行" }] }
            ]
          }
        ]
      }
    ]
  };
})();
