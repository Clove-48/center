/**
 * 金融类专业模板
 * 6 个方向：投行 / 券商研究 / 资管 / 商业银行 / 金融科技 / 风控合规
 */
(function () {
  window.__DATA_FINANCE = {
    id: "finance",
    name: "金融类",
    icon: "landmark",
    color: "#0EA5E9",
    directions: [
      {
        id: "ibd",
        name: "投资银行 (IBD)",
        tagline: "为企业融资、并购、上市提供专业服务",
        description: "负责 IPO、再融资、并购重组、债券承销等业务的执行，工作强度大但收入高。",
        color: "#0EA5E9",
        tags: ["finance", "research"],
        baseScore: 50,
        illustration: "finance",
        jobs: [
          {
            id: "ibd_analyst",
            title: "投行分析师 / Associate",
            level: "校招/1-3 年",
            salaryRange: "30K-80K",
            companies: ["中金", "中信证券", "华泰联合", "高盛", "摩根士丹利"],
            skills: [
              { id: "ibd_model", name: "财务建模", jdOriginal: "熟练搭建 DCF / LBO / Comps 模型", campusTranslation: "选修《公司金融》+ 完成 1 个完整 DCF 模型", campusEquivalents: [{ type: "course", name: "《公司金融》", semester: "本学期可执行" }, { type: "project", name: "Bloomberg 模拟 DCF 模型", semester: "本学期可执行" }] },
              { id: "ibd_ppt", name: "Pitch Book / 招股书", jdOriginal: "能输出专业 Pitch Book 与招股书章节", campusTranslation: "读《手把手教你读招股书》", campusEquivalents: [{ type: "self-study", name: "读 5 个真实招股书案例", semester: "本学期可执行" }] },
              { id: "ibd_law", name: "证券与法规", jdOriginal: "熟悉证券法、上市公司监管", campusTranslation: "选修《证券法》或读相关法规", campusEquivalents: [{ type: "course", name: "《证券法》", semester: "下学期可执行" }] },
              { id: "ibd_english", name: "英文工作能力", jdOriginal: "能用英文撰写 Memo 与演示", campusTranslation: "通过 CFA 一级或 GMAT 700+", campusEquivalents: [{ type: "self-study", name: "CFA Level 1", semester: "下学期可执行" }] }
            ]
          },
          {
            id: "ibd_vp",
            title: "投行 VP / SVP",
            level: "5-8 年经验",
            salaryRange: "80K-200K",
            companies: ["中金", "中信", "高盛", "摩根士丹利"],
            skills: [
              { id: "ibd_deal", name: "项目执行与客户管理", jdOriginal: "能独立带项目并维护客户关系", campusTranslation: "在社团/学生会主导大型活动", campusEquivalents: [{ type: "project", name: "主导 1 场 500 人活动", semester: "本学期可执行" }] },
              { id: "ibd_license", name: "保荐代表人 / CPA", jdOriginal: "具备保荐代表人资格", campusTranslation: "通过 CPA 考试", campusEquivalents: [{ type: "self-study", name: "CPA 专业课", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "research",
        name: "券商研究员 (Sell-side)",
        tagline: "用研究为投资决策提供专业判断",
        description: "覆盖行业/公司研究，发布研究报告、为买方提供投资建议。",
        color: "#0284C7",
        tags: ["finance", "research"],
        baseScore: 50,
        illustration: "research",
        jobs: [
          {
            id: "eq_research",
            title: "行业研究员",
            level: "校招/1-3 年",
            salaryRange: "20K-40K",
            companies: ["中信证券", "海通证券", "招商证券", "国泰君安"],
            skills: [
              { id: "r_ind", name: "行业研究方法", jdOriginal: "能搭建行业研究框架", campusTranslation: "选修《行业分析》课程", campusEquivalents: [{ type: "course", name: "《行业分析》", semester: "本学期可执行" }] },
              { id: "r_model", name: "财务模型与估值", jdOriginal: "能搭建公司 DCF / 相对估值", campusTranslation: "完成 1 个完整公司估值案例", campusEquivalents: [{ type: "project", name: "新能源汽车公司估值", semester: "本学期可执行" }] },
              { id: "r_interview", name: "专家访谈", jdOriginal: "能组织专家访谈获取洞察", campusTranslation: "选修《市场调研》", campusEquivalents: [{ type: "course", name: "《市场调研》", semester: "本学期可执行" }] },
              { id: "r_data", name: "Wind / 彭博使用", jdOriginal: "熟练使用 Wind / Bloomberg", campusTranslation: "Wind 终端实操训练", campusEquivalents: [{ type: "self-study", name: "Wind 公开课", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "macro",
            title: "宏观 / 策略研究员",
            level: "1-5 年",
            salaryRange: "25K-60K",
            companies: ["中金", "中信", "高盛"],
            skills: [
              { id: "r_macro", name: "宏观经济框架", jdOriginal: "理解货币政策、财政政策传导", campusTranslation: "选修《宏观经济学》", campusEquivalents: [{ type: "course", name: "《宏观经济学》", semester: "本学期可执行" }] },
              { id: "r_quant", name: "量化分析", jdOriginal: "能使用 Python 进行宏观数据分析", campusTranslation: "选修《计量经济学》", campusEquivalents: [{ type: "course", name: "《计量经济学》", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "am",
        name: "公募基金 / 资管",
        tagline: "用专业能力为投资者创造长期回报",
        description: "负责基金产品管理、投资组合管理、研究支持等。买方视角，长期价值导向。",
        color: "#06B6D4",
        tags: ["finance"],
        baseScore: 50,
        illustration: "am",
        jobs: [
          {
            id: "am_analyst",
            title: "基金研究员",
            level: "校招/1-3 年",
            salaryRange: "20K-50K",
            companies: ["易方达", "华夏基金", "嘉实基金", "高瓴"],
            skills: [
              { id: "am_research", name: "公司深度研究", jdOriginal: "能撰写深度公司研究报告", campusTranslation: "完成 1 个上市公司深度报告", campusEquivalents: [{ type: "project", name: "1 篇 30 页公司深度报告", semester: "本学期可执行" }] },
              { id: "am_financial", name: "财务报表分析", jdOriginal: "熟练三表分析", campusTranslation: "选修《财务报表分析》", campusEquivalents: [{ type: "course", name: "《财务报表分析》", semester: "本学期可执行" }] },
              { id: "am_cfa", name: "CFA 证书", jdOriginal: "CFA Level 2/3 通过", campusTranslation: "CFA 一级通过", campusEquivalents: [{ type: "self-study", name: "CFA Level 1", semester: "下学期可执行" }] },
              { id: "am_mindset", name: "长期价值思维", jdOriginal: "理解复利、安全边际", campusTranslation: "读《证券分析》《聪明的投资者》", campusEquivalents: [{ type: "self-study", name: "《证券分析》", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "am_pm",
            title: "基金经理",
            level: "5+ 年",
            salaryRange: "50K-300K+",
            companies: ["易方达", "高瓴", "红杉"],
            skills: [
              { id: "am_track", name: "业绩与回撤控制", jdOriginal: "有长期可持续业绩记录", campusTranslation: "在雪球/同花顺模拟盘稳定收益", campusEquivalents: [{ type: "self-study", name: "模拟盘 1 年", semester: "下学期可执行" }] },
              { id: "am_compliance", name: "合规与风控意识", jdOriginal: "理解基金业协会监管", campusTranslation: "选修《金融监管》", campusEquivalents: [{ type: "course", name: "《金融监管》", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "cb",
        name: "商业银行 (管培生)",
        tagline: "在金融体系的血管中稳健成长",
        description: "通过管培生项目进入国有大行/股份行，轮岗后定岗。稳定、福利好、上升路径清晰。",
        color: "#10B981",
        tags: ["finance"],
        baseScore: 50,
        illustration: "bank",
        jobs: [
          {
            id: "cb_mtp",
            title: "管培生 (MTP)",
            level: "校招",
            salaryRange: "15K-30K",
            companies: ["工行", "建行", "招行", "中行", "平安银行"],
            skills: [
              { id: "cb_finance", name: "金融基础知识", jdOriginal: "熟悉商业银行经营、信贷流程", campusTranslation: "选修《商业银行经营管理》", campusEquivalents: [{ type: "course", name: "《商业银行经营管理》", semester: "本学期可执行" }] },
              { id: "cb_acc", name: "会计与税务", jdOriginal: "熟悉会计准则", campusTranslation: "通过初级会计职称", campusEquivalents: [{ type: "self-study", name: "初级会计职称", semester: "本学期可执行" }] },
              { id: "cb_cet", name: "英语六级 550+", jdOriginal: "通过 CET-6", campusTranslation: "通过 CET-6 550+", campusEquivalents: [{ type: "self-study", name: "CET-6 备考", semester: "本学期可执行" }] },
              { id: "cb_soft", name: "客户服务与沟通", jdOriginal: "能与客户建立信任关系", campusTranslation: "在学生会/社团锻炼", campusEquivalents: [{ type: "project", name: "学生会外联部", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "cb_credit",
            title: "公司客户经理",
            level: "2-5 年",
            salaryRange: "20K-50K",
            companies: ["工行", "招行", "建行"],
            skills: [
              { id: "cb_credit", name: "信贷风险评估", jdOriginal: "能独立评估企业信贷风险", campusTranslation: "选修《信用风险计量》", campusEquivalents: [{ type: "course", name: "《信用风险》", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "fintech",
        name: "金融科技 (FinTech)",
        tagline: "用技术重塑金融服务的效率",
        description: "互联网金融、支付、区块链、量化交易等技术与金融的交叉领域。",
        color: "#8B5CF6",
        tags: ["finance", "tech"],
        baseScore: 50,
        illustration: "fintech",
        jobs: [
          {
            id: "fintech_pm",
            title: "金融科技产品经理",
            level: "校招/1-3 年",
            salaryRange: "20K-40K",
            companies: ["蚂蚁集团", "京东金融", "腾讯金融", "微众银行"],
            skills: [
              { id: "fp_pay", name: "支付与清算", jdOriginal: "理解支付清算流程与监管", campusTranslation: "选修《支付清算》", campusEquivalents: [{ type: "course", name: "《支付与清算》", semester: "下学期可执行" }] },
              { id: "fp_credit", name: "信贷风控理解", jdOriginal: "理解互联网信贷风控逻辑", campusTranslation: "读《互联网消费金融》", campusEquivalents: [{ type: "self-study", name: "《互联网消费金融》", semester: "本学期可执行" }] },
              { id: "fp_data", name: "SQL + Python", jdOriginal: "能用 SQL / Python 处理数据", campusTranslation: "完成 SQL 50 题 + Python 入门", campusEquivalents: [{ type: "self-study", name: "LeetCode SQL 50 题", semester: "本学期可执行" }] },
              { id: "fp_proto", name: "原型设计", jdOriginal: "能输出产品原型", campusTranslation: "完成 Figma 教程", campusEquivalents: [{ type: "self-study", name: "Figma 官方教程", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "quant",
            title: "量化研究员",
            level: "校招/1-3 年",
            salaryRange: "30K-80K",
            companies: ["九坤", "明汯", "幻方", "Citadel"],
            skills: [
              { id: "q_math", name: "数学与统计", jdOriginal: "扎实的随机过程、统计学", campusTranslation: "选修《随机过程》《时间序列》", campusEquivalents: [{ type: "course", name: "《随机过程》", semester: "下学期可执行" }] },
              { id: "q_python", name: "Python 量化", jdOriginal: "能用 Python 实现策略回测", campusTranslation: "完成 1 个完整策略回测", campusEquivalents: [{ type: "project", name: "双均线策略回测", semester: "本学期可执行" }] },
              { id: "q_factor", name: "因子模型", jdOriginal: "理解多因子模型", campusTranslation: "读《主动投资组合管理》", campusEquivalents: [{ type: "self-study", name: "《主动投资组合管理》", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "risk",
        name: "风控 / 合规",
        tagline: "金融体系的守夜人",
        description: "负责信用风险、市场风险、操作风险、合规审计等。工作稳定、监管方向明确。",
        color: "#F59E0B",
        tags: ["finance"],
        baseScore: 50,
        illustration: "risk",
        jobs: [
          {
            id: "risk_jr",
            title: "风险分析师",
            level: "校招/1-3 年",
            salaryRange: "15K-30K",
            companies: ["蚂蚁", "微众", "招行风险", "四大咨询"],
            skills: [
              { id: "risk_model", name: "风控模型", jdOriginal: "理解评分卡、A/B 卡、机器学习风控", campusTranslation: "选修《信用风险计量》", campusEquivalents: [{ type: "course", name: "《信用风险计量》", semester: "下学期可执行" }] },
              { id: "risk_reg", name: "巴塞尔协议", jdOriginal: "了解 Basel III 监管框架", campusTranslation: "读《巴塞尔协议》解读", campusEquivalents: [{ type: "self-study", name: "巴塞尔协议 III 中文版", semester: "下学期可执行" }] },
              { id: "risk_data", name: "SQL + Python", jdOriginal: "能用 SQL 提取数据", campusTranslation: "完成 SQL 50 题", campusEquivalents: [{ type: "self-study", name: "LeetCode SQL 50 题", semester: "本学期可执行" }] },
              { id: "risk_cpa", name: "CPA / FRM", jdOriginal: "通过 FRM Part 1/2 或 CPA", campusTranslation: "了解 FRM 体系", campusEquivalents: [{ type: "self-study", name: "FRM Part 1 备考", semester: "下学期可执行" }] }
            ]
          },
          {
            id: "compliance",
            title: "合规专员",
            level: "1-5 年",
            salaryRange: "18K-35K",
            companies: ["蚂蚁", "中金", "招行合规部"],
            skills: [
              { id: "comp_law", name: "金融法规", jdOriginal: "熟悉证券法、基金法", campusTranslation: "选修《金融法》", campusEquivalents: [{ type: "course", name: "《金融法》", semester: "下学期可执行" }] },
              { id: "comp_aml", name: "反洗钱 (AML)", jdOriginal: "了解反洗钱合规", campusTranslation: "读 FATF 指引", campusEquivalents: [{ type: "self-study", name: "FATF 40 项建议", semester: "下学期可执行" }] }
            ]
          }
        ]
      }
    ]
  };
})();
