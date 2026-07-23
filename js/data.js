/**
 * 大学生求职方向探索 Demo - Mock 数据
 *
 * 数据规模：
 * - 9 个方向（覆盖计算机类常见方向）
 * - 每个方向 3 个岗位
 * - 每个岗位 5-7 个核心技能
 * - 每个技能 2-3 个校内等效项
 *
 * 注意：以下数据为 Demo Mock，仅供演示。
 */

window.AppData = {
  // 预置学校列表（可模糊检索）
  // 来源：985/211/双一流 + 各省代表性本科，覆盖 150+ 主流院校
  schools: [
    // 北京
    "清华大学", "北京大学", "中国人民大学", "北京航空航天大学", "北京理工大学",
    "北京师范大学", "中央民族大学", "中国农业大学", "北京交通大学", "北京工业大学",
    "北京科技大学", "北京化工大学", "北京邮电大学", "北京林业大学", "北京中医药大学",
    "北京外国语大学", "中国传媒大学", "中央财经大学", "对外经济贸易大学", "北京体育大学",
    "中央音乐学院", "中国政法大学", "华北电力大学", "中国石油大学（北京）", "中国地质大学（北京）",
    "中国矿业大学（北京）", "首都师范大学", "首都经济贸易大学", "北京建筑大学", "北京信息科技大学",
    "国际关系学院", "北京电子科技学院",
    // 上海
    "复旦大学", "上海交通大学", "同济大学", "华东师范大学", "华东理工大学",
    "东华大学", "上海财经大学", "上海外国语大学", "上海大学", "上海海事大学",
    "上海理工大学", "上海师范大学", "上海中医药大学", "上海音乐学院", "上海戏剧学院",
    // 浙江
    "浙江大学", "宁波大学", "浙江工业大学", "浙江师范大学", "杭州电子科技大学",
    "浙江工商大学", "中国美术学院", "温州医科大学", "温州大学",
    // 江苏
    "南京大学", "东南大学", "南京航空航天大学", "南京理工大学", "河海大学",
    "江南大学", "中国矿业大学", "南京农业大学", "南京师范大学", "苏州大学",
    "南京邮电大学", "南京信息工程大学", "南京工业大学", "南京医科大学", "南京中医药大学",
    "南京财经大学", "扬州大学", "江苏大学", "中国药科大学",
    // 安徽
    "中国科学技术大学", "合肥工业大学", "安徽大学", "安徽师范大学", "安徽工业大学",
    "安徽理工大学", "安徽医科大学", "安徽财经大学",
    // 福建
    "厦门大学", "福州大学", "福建师范大学", "华侨大学", "福建农林大学",
    // 山东
    "山东大学", "中国海洋大学", "中国石油大学（华东）", "山东师范大学", "青岛大学",
    "山东科技大学", "青岛科技大学", "济南大学", "山东农业大学", "山东财经大学",
    // 湖北
    "武汉大学", "华中科技大学", "中国地质大学（武汉）", "武汉理工大学", "华中师范大学",
    "华中农业大学", "中南财经政法大学", "中南民族大学",
    // 湖南
    "湖南大学", "中南大学", "国防科技大学", "湖南师范大学", "湘潭大学",
    "长沙理工大学", "湖南科技大学",
    // 广东
    "中山大学", "华南理工大学", "暨南大学", "华南师范大学", "华南农业大学",
    "深圳大学", "广东工业大学", "南方医科大学", "广州大学", "广州中医药大学",
    "汕头大学",
    // 广西 / 海南
    "广西大学", "广西师范大学", "桂林电子科技大学", "海南大学",
    // 四川 / 重庆
    "四川大学", "电子科技大学", "西南交通大学", "西南财经大学", "四川农业大学",
    "成都理工大学", "西南民族大学", "重庆大学", "西南大学", "西南政法大学",
    "重庆邮电大学", "重庆交通大学",
    // 陕西 / 甘肃
    "西安交通大学", "西北工业大学", "西安电子科技大学", "陕西师范大学", "西北大学",
    "长安大学", "西北农林科技大学", "西北师范大学", "兰州大学", "兰州交通大学",
    "兰州理工大学",
    // 东北
    "大连理工大学", "东北大学", "辽宁大学", "大连海事大学", "大连医科大学",
    "东北师范大学", "吉林大学", "延边大学", "长春理工大学", "东北电力大学",
    "哈尔滨工业大学", "哈尔滨工程大学", "东北林业大学", "东北农业大学", "黑龙江大学",
    "哈尔滨医科大学",
    // 西部
    "内蒙古大学", "内蒙古工业大学", "内蒙古农业大学", "新疆大学", "石河子大学",
    "新疆师范大学", "宁夏大学", "北方民族大学", "青海大学", "青海师范大学",
    "西藏大学", "西藏民族大学", "云南大学", "昆明理工大学", "云南师范大学",
    "云南民族大学", "贵州大学", "贵州师范大学",
    // 河南 / 河北 / 山西 / 江西
    "郑州大学", "河南大学", "河南师范大学", "河南工业大学", "河南科技大学",
    "河南农业大学", "河南中医药大学", "华北水利水电大学", "燕山大学", "河北大学",
    "河北工业大学", "河北师范大学", "石家庄铁道大学", "华北理工大学", "太原理工大学",
    "山西大学", "中北大学", "山西师范大学", "南昌大学", "江西师范大学",
    "江西财经大学", "华东交通大学", "江西理工大学"
  ],

  // 9 个方向
  directions: [
    {
      id: "frontend",
      name: "前端开发",
      tagline: "把设计稿变成可交互的网页体验",
      description: "负责网页与 Web 应用的视觉与交互实现，使用 HTML / CSS / JavaScript 及现代框架（React / Vue）。",
      color: "#6366F1",
      tags: ["frontend", "mobile"],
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
            {
              id: "fe_html",
              name: "HTML / CSS 基础",
              jdOriginal: "熟练掌握 HTML5、CSS3 语法，能够独立完成页面布局",
              campusTranslation: "选修《Web 前端开发基础》课程，完成 2-3 个静态页面项目",
              campusEquivalents: [
                { type: "course", name: "《Web 前端开发基础》", semester: "本学期可执行" },
                { type: "self-study", name: "freeCodeCamp 响应式网页认证", semester: "本学期可执行" }
              ]
            },
            {
              id: "fe_js",
              name: "JavaScript 核心",
              jdOriginal: "熟悉 ES6+ 语法，理解闭包、原型、异步编程",
              campusTranslation: "系统学习 JS 基础 + 异步编程 + DOM 操作",
              campusEquivalents: [
                { type: "course", name: "《JavaScript 程序设计》", semester: "本学期可执行" },
                { type: "project", name: "实现一个 Todo List / 计算器", semester: "本学期可执行" }
              ]
            },
            {
              id: "fe_react",
              name: "React / Vue 框架",
              jdOriginal: "熟练使用至少一种主流框架，理解组件化开发思想",
              campusTranslation: "跟随官方文档完成一个完整的 SPA 项目",
              campusEquivalents: [
                { type: "self-study", name: "React 官方教程 + 完成官方示例", semester: "本学期可执行" },
                { type: "project", name: "个人博客或 TODO 工具", semester: "本学期可执行" }
              ]
            },
            {
              id: "fe_resp",
              name: "响应式布局与移动端适配",
              jdOriginal: "理解 Flex/Grid 布局，掌握移动端适配方案",
              campusTranslation: "完成 1 个支持手机/平板/桌面三端的页面",
              campusEquivalents: [
                { type: "project", name: "重做个人主页三端适配", semester: "本学期可执行" }
              ]
            },
            {
              id: "fe_git",
              name: "Git 与协作",
              jdOriginal: "熟悉 Git 工作流，能使用 GitHub 协作开发",
              campusTranslation: "参与一个开源项目并提交 PR",
              campusEquivalents: [
                { type: "self-study", name: "Learn Git Branching 互动教程", semester: "本学期可执行" },
                { type: "competition", name: "开源之夏 / 编程之夏", semester: "下学期可执行" }
              ]
            },
            {
              id: "fe_perf",
              name: "性能优化与浏览器原理",
              jdOriginal: "了解浏览器渲染流程，能进行基础性能优化",
              campusTranslation: "阅读《高性能网站建设指南》前 5 章",
              campusEquivalents: [
                { type: "self-study", name: "Google Web Fundamentals 课程", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "fe_mid",
          title: "高级前端开发工程师",
          level: "1-3 年经验",
          salaryRange: "20K-35K",
          companies: ["阿里", "腾讯", "百度", "滴滴"],
          skills: [
            {
              id: "fe_ts",
              name: "TypeScript",
              jdOriginal: "熟练使用 TypeScript 进行大型项目开发",
              campusTranslation: "用 TS 重构之前做过的 JS 项目",
              campusEquivalents: [
                { type: "self-study", name: "TypeScript 官方 Handbook 精读", semester: "本学期可执行" }
              ]
            },
            {
              id: "fe_state",
              name: "状态管理",
              jdOriginal: "熟悉 Redux/Zustand/Pinia 等状态管理方案",
              campusTranslation: "在个人项目中引入并对比两种方案",
              campusEquivalents: [
                { type: "project", name: "用 Redux 重构博客项目", semester: "本学期可执行" }
              ]
            },
            {
              id: "fe_test",
              name: "前端测试",
              jdOriginal: "掌握 Jest/Vitest 单元测试与 E2E 测试",
              campusTranslation: "为组件库编写测试用例",
              campusEquivalents: [
                { type: "self-study", name: "Vitest 官方文档 + 实战", semester: "本学期可执行" }
              ]
            },
            {
              id: "fe_eng",
              name: "工程化与构建工具",
              jdOriginal: "熟悉 Vite/Webpack/Rollup，理解模块化、打包、CI/CD",
              campusTranslation: "搭建一个组件库并发布到 npm",
              campusEquivalents: [
                { type: "project", name: "校园 UI 组件库", semester: "下学期可执行" }
              ]
            },
            {
              id: "fe_a11y",
              name: "可访问性 (A11Y)",
              jdOriginal: "理解 WCAG 规范，能编写无障碍页面",
              campusTranslation: "为个人项目添加键盘导航和 ARIA",
              campusEquivalents: [
                { type: "self-study", name: "MDN 可访问性教程", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "fe_react_native",
          title: "跨端开发工程师",
          level: "校招/1-3 年",
          salaryRange: "15K-30K",
          companies: ["美团", "京东", "得物", "小红书"],
          skills: [
            {
              id: "fe_rn",
              name: "React Native / Flutter",
              jdOriginal: "掌握至少一种跨端框架，理解其原理",
              campusTranslation: "跟随官方教程完成一个移动端 Demo",
              campusEquivalents: [
                { type: "self-study", name: "React Native 官方文档实战", semester: "本学期可执行" },
                { type: "project", name: "校园课表 App", semester: "下学期可执行" }
              ]
            },
            {
              id: "fe_native",
              name: "原生开发理解",
              jdOriginal: "了解 iOS/Android 基础概念",
              campusTranslation: "选修《移动应用开发》通识课",
              campusEquivalents: [
                { type: "course", name: "《移动应用开发》通识课", semester: "下学期可执行" }
              ]
            }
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
      tags: ["backend", "devops"],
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
            {
              id: "be_lang",
              name: "至少一门后端语言",
              jdOriginal: "熟练掌握 Java/Go/Python/C++ 中至少一门",
              campusTranslation: "选定一门语言深入学习，完成 2-3 个练手项目",
              campusEquivalents: [
                { type: "course", name: "《Java 程序设计》/《Go 语言基础》", semester: "本学期可执行" },
                { type: "project", name: "命令行版图书管理系统", semester: "本学期可执行" }
              ]
            },
            {
              id: "be_db",
              name: "数据库基础",
              jdOriginal: "熟悉 MySQL/PostgreSQL，理解索引、事务、SQL 优化",
              campusTranslation: "选修数据库课程 + 完成 SQL 刷题",
              campusEquivalents: [
                { type: "course", name: "《数据库系统原理》", semester: "本学期可执行" },
                { type: "self-study", name: "SQLZoo / LeetCode SQL 50 题", semester: "本学期可执行" }
              ]
            },
            {
              id: "be_http",
              name: "HTTP 与 RESTful API",
              jdOriginal: "理解 HTTP 协议，能设计符合 REST 规范的接口",
              campusTranslation: "阅读《图解 HTTP》+ 动手设计 API",
              campusEquivalents: [
                { type: "self-study", name: "《图解 HTTP》前 6 章", semester: "本学期可执行" },
                { type: "project", name: "个人博客 REST API", semester: "本学期可执行" }
              ]
            },
            {
              id: "be_os",
              name: "操作系统基础",
              jdOriginal: "了解进程/线程/内存/IO，能排查常见性能问题",
              campusTranslation: "选修操作系统课程 + 写一个简易 Shell",
              campusEquivalents: [
                { type: "course", name: "《操作系统》", semester: "本学期可执行" },
                { type: "project", name: "实现简易 Shell", semester: "下学期可执行" }
              ]
            },
            {
              id: "be_net",
              name: "计算机网络",
              jdOriginal: "熟悉 TCP/IP、HTTP、DNS，能分析抓包",
              campusTranslation: "选修计算机网络课程",
              campusEquivalents: [
                { type: "course", name: "《计算机网络》", semester: "本学期可执行" }
              ]
            },
            {
              id: "be_linux",
              name: "Linux 与命令行",
              jdOriginal: "熟练使用 Linux 常用命令，能编写 Shell 脚本",
              campusTranslation: "在 Linux 上完成日常开发",
              campusEquivalents: [
                { type: "self-study", name: "MIT Missing Semester 中文版", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "be_mid",
          title: "高级后端 / 架构师",
          level: "3-5 年经验",
          salaryRange: "25K-50K",
          companies: ["阿里", "腾讯", "字节", "蚂蚁"],
          skills: [
            {
              id: "be_micro",
              name: "微服务与分布式",
              jdOriginal: "理解微服务、消息队列、分布式事务",
              campusTranslation: "读《数据密集型应用系统设计》",
              campusEquivalents: [
                { type: "self-study", name: "DDIA 中文版前 5 章", semester: "本学期可执行" }
              ]
            },
            {
              id: "be_mq",
              name: "消息队列",
              jdOriginal: "熟悉 Kafka / RocketMQ，能处理消息幂等与顺序",
              campusTranslation: "在个人项目中引入 Redis Stream",
              campusEquivalents: [
                { type: "project", name: "校园活动报名系统", semester: "下学期可执行" }
              ]
            },
            {
              id: "be_cloud",
              name: "云原生 (K8s/Docker)",
              jdOriginal: "掌握 Docker、K8s，理解云原生理念",
              campusTranslation: "完成 K8s 入门课程并部署一个应用",
              campusEquivalents: [
                { type: "self-study", name: "Kubernetes 官方入门教程", semester: "下学期可执行" }
              ]
            }
          ]
        },
        {
          id: "be_security",
          title: "安全工程师",
          level: "校招/1-3 年",
          salaryRange: "15K-30K",
          companies: ["奇安信", "深信服", "字节安全", "蚂蚁安全"],
          skills: [
            {
              id: "be_sec_basic",
              name: "Web 安全基础",
              jdOriginal: "了解 XSS / CSRF / SQL 注入等常见漏洞",
              campusTranslation: "选修《网络安全》课程 + 完成靶场练习",
              campusEquivalents: [
                { type: "course", name: "《网络安全》", semester: "下学期可执行" },
                { type: "self-study", name: "DVWA / SQLi-Labs 靶场", semester: "本学期可执行" }
              ]
            },
            {
              id: "be_crypto",
              name: "密码学基础",
              jdOriginal: "理解对称/非对称加密、哈希、签名",
              campusTranslation: "选修《密码学》课程",
              campusEquivalents: [
                { type: "course", name: "《密码学基础》", semester: "下学期可执行" }
              ]
            }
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
      tags: ["ai", "research"],
      baseScore: 50,
      illustration: "algorithm",
      jobs: [
        {
          id: "alg_search",
          title: "搜索/推荐算法工程师",
          level: "校招/1-3 年",
          salaryRange: "20K-40K",
          companies: ["字节跳动", "美团", "快手", "B 站"],
          skills: [
            {
              id: "alg_ml",
              name: "机器学习基础",
              jdOriginal: "熟悉 LR / GBDT / FM / DNN 等经典模型",
              campusTranslation: "系统学习吴恩达 ML 课程 + 李宏毅 ML 课程",
              campusEquivalents: [
                { type: "course", name: "《机器学习》", semester: "本学期可执行" },
                { type: "self-study", name: "李宏毅《机器学习》公开课", semester: "本学期可执行" }
              ]
            },
            {
              id: "alg_dl",
              name: "深度学习",
              jdOriginal: "熟悉 CNN / RNN / Transformer，掌握 PyTorch",
              campusTranslation: "选修《深度学习》课程 + 完成 2 个项目",
              campusEquivalents: [
                { type: "course", name: "《深度学习》", semester: "下学期可执行" },
                { type: "project", name: "图像分类 / 文本分类", semester: "下学期可执行" }
              ]
            },
            {
              id: "alg_math",
              name: "数学基础",
              jdOriginal: "扎实的概率论、线性代数、最优化基础",
              campusTranslation: "重温《概率论》《线性代数》",
              campusEquivalents: [
                { type: "course", name: "《概率论与数理统计》", semester: "本学期可执行" }
              ]
            },
            {
              id: "alg_leetcode",
              name: "编程与算法题",
              jdOriginal: "能熟练解决中等及以上难度的算法题",
              campusTranslation: "系统刷 LeetCode 200+ 题",
              campusEquivalents: [
                { type: "self-study", name: "LeetCode 热题 HOT 100", semester: "本学期可执行" }
              ]
            },
            {
              id: "alg_recsys",
              name: "推荐系统",
              jdOriginal: "了解召回 / 排序 / 重排的经典架构",
              campusTranslation: "完成王喆《深度学习推荐系统》前 6 章",
              campusEquivalents: [
                { type: "self-study", name: "王喆《深度学习推荐系统》", semester: "下学期可执行" }
              ]
            }
          ]
        },
        {
          id: "alg_cv",
          title: "计算机视觉工程师",
          level: "1-3 年",
          salaryRange: "20K-40K",
          companies: ["商汤", "旷视", "字节", "百度"],
          skills: [
            {
              id: "alg_cnn",
              name: "CNN 与图像处理",
              jdOriginal: "熟悉 ResNet / YOLO / ViT 等模型",
              campusTranslation: "完成 CS231n 课程",
              campusEquivalents: [
                { type: "self-study", name: "CS231n (斯坦福) 公开课", semester: "本学期可执行" }
              ]
            },
            {
              id: "alg_seg",
              name: "图像分割/检测",
              jdOriginal: "能复现主流检测/分割模型",
              campusTranslation: "在 Kaggle 上完成 1 个图像任务",
              campusEquivalents: [
                { type: "competition", name: "Kaggle 入门赛", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "alg_nlp",
          title: "NLP 工程师",
          level: "1-3 年",
          salaryRange: "20K-40K",
          companies: ["百度", "阿里达摩院", "腾讯", "字节 AI Lab"],
          skills: [
            {
              id: "alg_transformer",
              name: "Transformer / LLM",
              jdOriginal: "深入理解 Transformer 架构，能基于预训练模型微调",
              campusTranslation: "完成李沐《动手学深度学习》NLP 章节",
              campusEquivalents: [
                { type: "self-study", name: "李沐《动手学深度学习》", semester: "本学期可执行" },
                { type: "project", name: "基于 BERT 的文本分类", semester: "下学期可执行" }
              ]
            }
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
      tags: ["data", "product"],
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
            {
              id: "da_sql",
              name: "SQL 熟练度",
              jdOriginal: "能编写复杂 SQL（窗口函数、多表关联）",
              campusTranslation: "完成 SQLZoo + LeetCode SQL 题",
              campusEquivalents: [
                { type: "self-study", name: "LeetCode SQL 50 题", semester: "本学期可执行" }
              ]
            },
            {
              id: "da_python",
              name: "Python 数据分析",
              jdOriginal: "熟练使用 Pandas / NumPy 进行数据处理",
              campusTranslation: "完成 Kaggle 微课 + 1 个完整项目",
              campusEquivalents: [
                { type: "course", name: "《Python 数据分析》", semester: "本学期可执行" },
                { type: "self-study", name: "Kaggle Pandas 教程", semester: "本学期可执行" }
              ]
            },
            {
              id: "da_viz",
              name: "数据可视化",
              jdOriginal: "能用 Tableau / PowerBI / 帆软 BI 制作报表",
              campusTranslation: "完成 1 个完整的可视化报告",
              campusEquivalents: [
                { type: "self-study", name: "Tableau 官方教程", semester: "本学期可执行" }
              ]
            },
            {
              id: "da_biz",
              name: "业务理解",
              jdOriginal: "能从业务角度提出问题并给出可执行建议",
              campusTranslation: "选修《管理学》或参与创业类社团",
              campusEquivalents: [
                { type: "self-study", name: "阅读《精益数据分析》", semester: "本学期可执行" }
              ]
            },
            {
              id: "da_stats",
              name: "统计学基础",
              jdOriginal: "熟悉假设检验、A/B 测试、置信区间",
              campusTranslation: "选修《统计学》课程",
              campusEquivalents: [
                { type: "course", name: "《统计学》", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "da_de",
          title: "数据工程师",
          level: "1-3 年",
          salaryRange: "18K-35K",
          companies: ["字节", "阿里", "腾讯", "美团"],
          skills: [
            {
              id: "da_spark",
              name: "大数据处理",
              jdOriginal: "熟悉 Spark / Flink / Hive 等大数据组件",
              campusTranslation: "学习《数据密集型应用系统设计》相关章节",
              campusEquivalents: [
                { type: "self-study", name: "DDIA 第 10-12 章", semester: "下学期可执行" }
              ]
            },
            {
              id: "da_etl",
              name: "ETL 与数仓",
              jdOriginal: "理解数仓分层、维度建模、ETL 流程",
              campusTranslation: "完成《大数据技术原理与应用》课程",
              campusEquivalents: [
                { type: "course", name: "《大数据技术原理》", semester: "下学期可执行" }
              ]
            }
          ]
        },
        {
          id: "da_science",
          title: "数据科学家 (DS)",
          level: "3-5 年",
          salaryRange: "25K-50K",
          companies: ["蚂蚁", "字节", "美团", "京东"],
          skills: [
            {
              id: "da_causal",
              name: "因果推断",
              jdOriginal: "理解 Do-Calculus、PSM、DID 等因果方法",
              campusTranslation: "阅读《为什么》+ 公开课",
              campusEquivalents: [
                { type: "self-study", name: "《The Book of Why》前 8 章", semester: "下学期可执行" }
              ]
            }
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
      tags: ["product", "design"],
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
            {
              id: "pm_doc",
              name: "需求文档撰写",
              jdOriginal: "能输出清晰的 PRD、用户故事、流程图",
              campusTranslation: "为校园项目写 1 份完整 PRD",
              campusEquivalents: [
                { type: "project", name: "校园活动管理系统 PRD", semester: "本学期可执行" }
              ]
            },
            {
              id: "pm_proto",
              name: "原型设计",
              jdOriginal: "熟练使用 Axure / Figma / 墨刀制作原型",
              campusTranslation: "完成 Figma 官方教程 + 1 个原型",
              campusEquivalents: [
                { type: "self-study", name: "Figma 官方教程", semester: "本学期可执行" }
              ]
            },
            {
              id: "pm_research",
              name: "用户调研",
              jdOriginal: "能设计问卷、进行用户访谈、输出洞察",
              campusTranslation: "选修《市场调研》或参与 1 个真实项目",
              campusEquivalents: [
                { type: "self-study", name: "阅读《洞察用户体验》", semester: "本学期可执行" }
              ]
            },
            {
              id: "pm_data",
              name: "数据敏感度",
              jdOriginal: "能用 SQL 查询数据，理解核心业务指标",
              campusTranslation: "完成 SQL 入门 + 学会看漏斗/留存",
              campusEquivalents: [
                { type: "self-study", name: "《精益数据分析》第 1-3 章", semester: "本学期可执行" }
              ]
            },
            {
              id: "pm_comm",
              name: "沟通与推动",
              jdOriginal: "能跨团队协调资源，推动项目落地",
              campusTranslation: "在学生会/社团主导 1 个项目",
              campusEquivalents: [
                { type: "competition", name: "互联网+ / 挑战杯", semester: "下学期可执行" }
              ]
            }
          ]
        },
        {
          id: "pm_growth",
          title: "增长产品经理",
          level: "2-4 年",
          salaryRange: "20K-40K",
          companies: ["字节", "拼多多", "美团", "滴滴"],
          skills: [
            {
              id: "pm_ab",
              name: "A/B 测试",
              jdOriginal: "能独立设计 A/B 实验并分析结果",
              campusTranslation: "选修《实验设计》课程",
              campusEquivalents: [
                { type: "course", name: "《实验设计与分析》", semester: "下学期可执行" }
              ]
            }
          ]
        },
        {
          id: "pm_strat",
          title: "策略产品经理",
          level: "2-5 年",
          salaryRange: "25K-50K",
          companies: ["蚂蚁", "美团", "字节", "腾讯"],
          skills: [
            {
              id: "pm_alg",
              name: "策略与算法理解",
              jdOriginal: "理解推荐/搜索/广告等策略，能与算法协作",
              campusTranslation: "学习《数据挖掘》基础 + 阅读策略案例",
              campusEquivalents: [
                { type: "course", name: "《数据挖掘》", semester: "下学期可执行" }
              ]
            }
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
      tags: ["testing", "backend"],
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
            {
              id: "qa_case",
              name: "用例设计",
              jdOriginal: "掌握等价类、边界值、场景法等用例设计方法",
              campusTranslation: "选修《软件测试》课程",
              campusEquivalents: [
                { type: "course", name: "《软件测试基础》", semester: "本学期可执行" }
              ]
            },
            {
              id: "qa_bug",
              name: "Bug 定位与跟踪",
              jdOriginal: "能用 Jira/禅道管理缺陷，清晰描述复现步骤",
              campusTranslation: "在个人项目中使用 GitHub Issues 跟踪 Bug",
              campusEquivalents: [
                { type: "self-study", name: "《探索式软件测试》前 4 章", semester: "本学期可执行" }
              ]
            },
            {
              id: "qa_sql",
              name: "SQL 与数据校验",
              jdOriginal: "能用 SQL 校验后端数据正确性",
              campusTranslation: "完成 SQL 入门刷题",
              campusEquivalents: [
                { type: "self-study", name: "LeetCode SQL 50 题", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "qa_auto",
          title: "自动化测试工程师",
          level: "1-3 年",
          salaryRange: "15K-28K",
          companies: ["字节", "美团", "腾讯", "网易"],
          skills: [
            {
              id: "qa_selenium",
              name: "Selenium / Playwright",
              jdOriginal: "能搭建 Web 自动化测试框架",
              campusTranslation: "完成 Playwright 官方教程 + 1 个项目",
              campusEquivalents: [
                { type: "self-study", name: "Playwright 官方文档", semester: "本学期可执行" }
              ]
            },
            {
              id: "qa_pytest",
              name: "Pytest 框架",
              jdOriginal: "熟悉 Python 自动化测试生态",
              campusTranslation: "完成 Pytest 官方文档 + 项目实践",
              campusEquivalents: [
                { type: "self-study", name: "Pytest 官方文档", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "qa_perf",
          title: "性能测试工程师",
          level: "2-4 年",
          salaryRange: "20K-35K",
          companies: ["阿里", "字节", "美团", "滴滴"],
          skills: [
            {
              id: "qa_jmeter",
              name: "JMeter / LoadRunner",
              jdOriginal: "能进行压力测试并出具报告",
              campusTranslation: "完成 JMeter 官方教程",
              campusEquivalents: [
                { type: "self-study", name: "JMeter 官方教程", semester: "下学期可执行" }
              ]
            }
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
      tags: ["devops", "backend"],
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
            {
              id: "ops_linux",
              name: "Linux 深入",
              jdOriginal: "熟悉 Linux 系统管理、内核调优",
              campusTranslation: "在云服务器上完成日常运维任务",
              campusEquivalents: [
                { type: "self-study", name: "《鸟哥的 Linux 私房菜》前 10 章", semester: "本学期可执行" }
              ]
            },
            {
              id: "ops_shell",
              name: "Shell 脚本",
              jdOriginal: "能编写自动化运维脚本",
              campusTranslation: "完成 10 个实用脚本练习",
              campusEquivalents: [
                { type: "self-study", name: "Shell 脚本编程 30 例", semester: "本学期可执行" }
              ]
            },
            {
              id: "ops_docker",
              name: "Docker 容器化",
              jdOriginal: "掌握 Docker，能编写 Dockerfile",
              campusTranslation: "完成 Docker 官方入门 + 部署 1 个应用",
              campusEquivalents: [
                { type: "self-study", name: "Docker 官方入门教程", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "sre",
          title: "SRE 工程师",
          level: "2-5 年",
          salaryRange: "25K-50K",
          companies: ["Google SRE", "字节", "阿里", "腾讯"],
          skills: [
            {
              id: "sre_k8s",
              name: "Kubernetes",
              jdOriginal: "深入理解 K8s 架构，能运维大规模集群",
              campusTranslation: "完成 CKA 认证学习路径",
              campusEquivalents: [
                { type: "self-study", name: "Kubernetes The Hard Way", semester: "下学期可执行" }
              ]
            },
            {
              id: "sre_mon",
              name: "监控与告警",
              jdOriginal: "熟悉 Prometheus / Grafana / ELK",
              campusTranslation: "为个人项目接入监控",
              campusEquivalents: [
                { type: "project", name: "个人服务接入 Prometheus", semester: "下学期可执行" }
              ]
            }
          ]
        },
        {
          id: "ops_cloud",
          title: "云平台工程师",
          level: "2-5 年",
          salaryRange: "20K-40K",
          companies: ["阿里云", "华为云", "腾讯云", "AWS"],
          skills: [
            {
              id: "ops_terraform",
              name: "Terraform / IaC",
              jdOriginal: "能使用代码管理云资源",
              campusTranslation: "完成 Terraform 官方教程",
              campusEquivalents: [
                { type: "self-study", name: "Terraform 官方教程", semester: "下学期可执行" }
              ]
            }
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
      tags: ["design", "product"],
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
            {
              id: "ui_figma",
              name: "Figma / Sketch",
              jdOriginal: "熟练使用至少一种设计工具",
              campusTranslation: "完成 Figma 官方教程 + 1 个完整项目",
              campusEquivalents: [
                { type: "self-study", name: "Figma 官方教程", semester: "本学期可执行" }
              ]
            },
            {
              id: "ui_visual",
              name: "视觉基础",
              jdOriginal: "掌握色彩、字体、构图、栅格等设计基础",
              campusTranslation: "选修《设计美学》或阅读《写给大家看的设计书》",
              campusEquivalents: [
                { type: "self-study", name: "《写给大家看的设计书》", semester: "本学期可执行" }
              ]
            },
            {
              id: "ui_spec",
              name: "设计规范",
              jdOriginal: "能输出设计规范文档与设计系统",
              campusTranslation: "为校园 App 设计视觉规范",
              campusEquivalents: [
                { type: "project", name: "校园社团视觉规范", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "ux_jr",
          title: "UX / 交互设计师",
          level: "1-3 年",
          salaryRange: "13K-25K",
          companies: ["字节", "腾讯", "蚂蚁", "京东"],
          skills: [
            {
              id: "ux_research",
              name: "用户研究",
              jdOriginal: "能进行用户访谈、可用性测试、调研分析",
              campusTranslation: "选修《人机交互》课程 + 完成 1 个调研",
              campusEquivalents: [
                { type: "course", name: "《人机交互》", semester: "下学期可执行" }
              ]
            },
            {
              id: "ux_proto",
              name: "原型与流程",
              jdOriginal: "能设计用户流程、信息架构、原型",
              campusTranslation: "完成 1 个完整 App 的 UX Case",
              campusEquivalents: [
                { type: "project", name: "校园 App 改版 Case Study", semester: "下学期可执行" }
              ]
            }
          ]
        },
        {
          id: "ux_brand",
          title: "品牌设计师",
          level: "2-5 年",
          salaryRange: "15K-30K",
          companies: ["字节", "美团", "小红书", "喜茶"],
          skills: [
            {
              id: "ux_brand",
              name: "品牌视觉",
              jdOriginal: "能完成品牌 VI、Logo、包装等设计",
              campusTranslation: "参加设计比赛积累作品",
              campusEquivalents: [
                { type: "competition", name: "全国大学生广告艺术大赛", semester: "下学期可执行" }
              ]
            }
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
      tags: ["ai", "research"],
      baseScore: 50,
      illustration: "ai",
      jobs: [
        {
          id: "ai_llm",
          title: "大模型应用工程师",
          level: "校招/1-3 年",
          salaryRange: "20K-45K",
          companies: ["字节", "阿里", "腾讯", "月之暗面", "百川"],
          skills: [
            {
              id: "ai_prompt",
              name: "Prompt Engineering",
              jdOriginal: "能设计复杂 Prompt 提升 LLM 输出质量",
              campusTranslation: "阅读 OpenAI / Anthropic Prompt Engineering 指南",
              campusEquivalents: [
                { type: "self-study", name: "DeepLearning.AI Prompt 课程", semester: "本学期可执行" }
              ]
            },
            {
              id: "ai_rag",
              name: "RAG / Agent",
              jdOriginal: "理解 RAG、Agent、Function Call 工作原理",
              campusTranslation: "完成 LangChain / LlamaIndex 教程 + 1 个项目",
              campusEquivalents: [
                { type: "self-study", name: "LangChain 官方教程", semester: "本学期可执行" },
                { type: "project", name: "校园知识库问答 Bot", semester: "下学期可执行" }
              ]
            },
            {
              id: "ai_finetune",
              name: "模型微调",
              jdOriginal: "能使用 LoRA / QLoRA 微调开源模型",
              campusTranslation: "完成 Hugging Face PEFT 教程",
              campusEquivalents: [
                { type: "self-study", name: "HF PEFT 官方文档", semester: "下学期可执行" }
              ]
            },
            {
              id: "ai_python",
              name: "Python 高级",
              jdOriginal: "熟悉异步、装饰器、并发编程",
              campusTranslation: "完成 Python 进阶课程",
              campusEquivalents: [
                { type: "course", name: "《Python 高级程序设计》", semester: "本学期可执行" }
              ]
            },
            {
              id: "ai_math",
              name: "数学基础",
              jdOriginal: "理解梯度下降、反向传播、矩阵运算",
              campusTranslation: "重温《线性代数》《概率论》",
              campusEquivalents: [
                { type: "self-study", name: "3Blue1Brown 线性代数合集", semester: "本学期可执行" }
              ]
            }
          ]
        },
        {
          id: "ai_mlops",
          title: "MLOps 工程师",
          level: "1-3 年",
          salaryRange: "20K-40K",
          companies: ["字节", "阿里", "蚂蚁", "京东"],
          skills: [
            {
              id: "ai_train",
              name: "分布式训练",
              jdOriginal: "理解 DeepSpeed / FSDP / Megatron",
              campusTranslation: "选修《高性能计算》课程",
              campusEquivalents: [
                { type: "course", name: "《高性能计算》", semester: "下学期可执行" }
              ]
            }
          ]
        },
        {
          id: "ai_research",
          title: "AI 研究员",
          level: "硕士/博士",
          salaryRange: "30K-60K",
          companies: ["字节 AI Lab", "阿里达摩院", "腾讯 AI Lab", "清华-智源"],
          skills: [
            {
              id: "ai_paper",
              name: "论文阅读与复现",
              jdOriginal: "能快速阅读顶会论文并复现核心方法",
              campusTranslation: "参加学校科研项目 + 复现 1 篇顶会论文",
              campusEquivalents: [
                { type: "project", name: "参与导师课题组", semester: "下学期可执行" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
