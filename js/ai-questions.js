/**
 * AI 追问模块 - Mock 题库与权重规则
 *
 * 每道题包含：
 * - id: 题号
 * - question: 问题文本
 * - options: 选项数组，每个含 label 和 value
 * - weight: 该题对方向排序的影响规则
 *
 * 权重规则示例：选 "code" → algorithm/backend +20
 */

window.AIQuestions = [
  {
    id: "q1",
    question: "你更喜欢与什么打交道？",
    hint: "选择最贴近你本能反应的答案",
    options: [
      {
        value: "code",
        label: "代码与机器",
        desc: "享受敲代码、调 Bug、看程序跑通的感觉",
        weight: { algorithm: 20, backend: 15, ai: 15, frontend: 5, devops: 10, testing: 5 }
      },
      {
        value: "people",
        label: "人与业务",
        desc: "喜欢与人沟通、协调、推动事情落地",
        weight: { product: 25, design: 15, data: 5 }
      },
      {
        value: "either",
        label: "都可以",
        desc: "视场景而定，没有特别偏好",
        weight: {}
      }
    ]
  },
  {
    id: "q2",
    question: "你更看重工作的哪个方面？",
    hint: "没有对错，请诚实选择",
    options: [
      {
        value: "salary",
        label: "薪资天花板",
        desc: "希望未来收入有较大想象空间",
        weight: { algorithm: 20, ai: 20, data: 10 }
      },
      {
        value: "balance",
        label: "工作生活平衡",
        desc: "希望少加班、节奏稳定",
        weight: { testing: 20, devops: 10, design: 5 }
      },
      {
        value: "growth",
        label: "成长速度",
        desc: "希望快速积累经验、突破能力边界",
        weight: { frontend: 10, product: 15, ai: 10 }
      }
    ]
  },
  {
    id: "q3",
    question: "你倾向哪种工作环境？",
    hint: "选择你未来 2-3 年更想去的",
    options: [
      {
        value: "bigco",
        label: "大厂稳定",
        desc: "体系成熟、流程规范、福利完善",
        weight: { backend: 10, data: 10, devops: 10 }
      },
      {
        value: "startup",
        label: "创业成长",
        desc: "高速迭代、身兼多职、上升空间大",
        weight: { product: 15, frontend: 10, design: 10 }
      },
      {
        value: "academic",
        label: "科研深造",
        desc: "希望未来读研 / 走学术路线",
        weight: { ai: 20, algorithm: 15 }
      }
    ]
  }
];
