# 大学生求职方向探索 Demo - 技术架构文档

## 1. 架构设计

本项目为内部演示 Demo，采用**纯静态前端架构**，不涉及后端服务、数据库与外部 API。

```mermaid
flowchart TB
    subgraph 客户端["浏览器（Chrome/Edge 桌面端）"]
        HTML["HTML 页面（每页一个）"]
        CSS["CSS（style.css + 页面级样式）"]
        JS["JavaScript（main.js 交互逻辑）"]
        Data["data.js（Mock 数据）"]
        LS[("localStorage<br/>用户进度状态")]
    end

    HTML --> CSS
    HTML --> JS
    JS --> Data
    JS <--> LS

    subgraph 资源 ["CDN 资源"]
        Fonts["Google Fonts"]
        Icons["Lucide Icons"]
    end

    HTML -.引用.-> Fonts
    HTML -.引用.-> Icons
```

### 1.1 架构原则

- **零构建：** 双击 `index.html` 即可在浏览器中打开演示，无需任何构建步骤
- **零依赖：** 不引入 npm 依赖，不使用打包工具
- **零后端：** 全部数据 Mock，状态用 `localStorage` 持久化
- **零框架：** 使用原生 JavaScript，避免框架带来的学习成本

---

## 2. 技术栈选型

| 维度 | 选型 | 理由 |
|------|------|------|
| **结构** | 静态 HTML（每页一个文件） | 便于研发快速阅读、按页迭代 |
| **样式** | 原生 CSS + CSS 变量 | 主题色统一管理，避免 Tailwind 的类名污染 |
| **行为** | 原生 JavaScript（ES6+） | 无构建步骤，浏览器直接运行 |
| **数据** | `data.js` 暴露全局变量 | 集中管理 Mock 数据，便于研发替换为真实数据源 |
| **状态** | `localStorage` | 模拟用户进度，刷新后保持 |
| **字体** | Google Fonts CDN（Plus Jakarta Sans + Inter + PingFang SC） | 提升视觉品质，无本地化部署成本 |
| **图标** | Lucide Icons CDN | 线性图标，与活泼风互补 |
| **插画** | unDraw / Storyset 开源插画 | 扁平风格，与整体调性一致 |
| **动画** | CSS Transitions + Animations | 轻量过渡，无需 JS 动画库 |

> **注意：** 根据用户明确要求，本项目**不使用 React/Vue/Vite 等框架**，采用最简化的纯静态方案，以最大化演示场景下的可读性与可维护性。

---

## 3. 目录结构

```
e:\pycharm\py_project\work\center\
├── index.html                  # Demo 入口（启动页）
├── pages/                      # 12 步流程对应的各页面
│   ├── 01-start.html           # 步骤 1：启动页（备用，主页为 index.html）
│   ├── 02-form.html            # 步骤 2：信息填写页
│   ├── 03-map.html             # 步骤 3：方向地图页
│   ├── 04-ai-entry.html        # 步骤 4：AI 追问入口
│   ├── 05-ai-question.html     # 步骤 5：AI 追问页
│   ├── 06-direction-detail.html# 步骤 6：方向详情页
│   ├── 07-confirm.html         # 步骤 7：方向确认
│   ├── 08-gap.html             # 步骤 8：差距清单页
│   ├── 09-action-entry.html    # 步骤 9：行动建议入口
│   ├── 10-action.html          # 步骤 10：行动建议页
│   ├── 11-export.html          # 步骤 11：导出确认
│   └── 12-followup.html        # 步骤 12：行动回访
├── css/
│   └── style.css               # 全局样式与设计变量
├── js/
│   ├── data.js                 # Mock 数据（方向/岗位/技能/校内等效项）
│   ├── ai-questions.js         # AI 追问题库与权重规则
│   └── main.js                 # 页面跳转、状态管理、交互逻辑
├── assets/
│   ├── illustrations/          # 方向卡片插画
│   └── icons/                  # 自定义图标（备用，主体用 Lucide CDN）
└── .trae/
    └── documents/
        ├── PRD.md
        └── Tech-Architecture.md
```

---

## 4. 页面路由与状态

### 4.1 路由策略

由于是静态 HTML 演示，路由通过**页面文件跳转**实现：

| 逻辑步骤 | 物理文件 | 上一步 | 下一步 |
|:---:|------|------|------|
| 1 | `index.html` | - | `pages/02-form.html` |
| 2 | `pages/02-form.html` | `index.html` | `pages/03-map.html` |
| 3 | `pages/03-map.html` | `pages/02-form.html` | `pages/04-ai-entry.html` 或 `pages/06-direction-detail.html` |
| 4 | `pages/04-ai-entry.html` | `pages/03-map.html` | `pages/05-ai-question.html` 或 `pages/03-map.html` |
| 5 | `pages/05-ai-question.html` | - | `pages/03-map.html`（重排序后） |
| 6 | `pages/06-direction-detail.html` | `pages/03-map.html` | `pages/07-confirm.html` |
| 7 | `pages/07-confirm.html` | - | `pages/08-gap.html` |
| 8 | `pages/08-gap.html` | `pages/07-confirm.html` | `pages/09-action-entry.html` |
| 9 | `pages/09-action-entry.html` | - | `pages/10-action.html` |
| 10 | `pages/10-action.html` | `pages/09-action-entry.html` | `pages/11-export.html` |
| 11 | `pages/11-export.html` | - | `pages/12-followup.html` |
| 12 | `pages/12-followup.html` | - | `index.html`（重新开始） |

### 4.2 状态管理（localStorage Schema）

```javascript
// 用户基本信息
{
  major: "计算机类",          // 专业
  grade: "大一" | "大二",      // 年级
  preferences: ["前端", "AI"], // 选中的偏好标签
  aiAnswers: {                // AI 追问回答
    q1: "code" | "people" | "skip",
    q2: "...",
    q3: "..."
  },
  favoriteDirections: ["前端", "数据"], // 收藏的方向
  confirmedDirection: "前端",  // 确认的目标方向
  skillChecks: {              // 技能勾选状态
    "skill_1": "have" | "lack" | null,
    "skill_2": "have" | "lack" | null
  },
  currentStep: 3              // 当前步骤（用于进度条）
}
```

### 4.3 状态管理工具函数（main.js 暴露）

```javascript
const Store = {
  get(key)              // 获取状态字段
  set(key, value)       // 设置状态字段
  clear()               // 清空所有状态
  getUserProfile()      // 获取完整用户画像
}
```

---

## 5. 核心数据模型

### 5.1 方向（Direction）

```javascript
{
  id: "frontend",
  name: "前端开发",
  tagline: "把设计稿变成可交互的网页体验",
  illustration: "assets/illustrations/frontend.svg",
  matchScore: 85,        // 基于偏好计算的匹配度
  jobs: [Job, Job, ...]  // 3-5 个岗位
}
```

### 5.2 岗位（Job）

```javascript
{
  id: "fe_1",
  title: "初级前端开发工程师",
  salaryRange: "12K-20K",
  companies: ["字节跳动", "美团", "小米"],
  skills: [Skill, Skill, ...]  // 8-10 个技能
}
```

### 5.3 技能（Skill）

```javascript
{
  id: "skill_html",
  name: "HTML / CSS 基础",
  jdOriginal: "熟练掌握 HTML5、CSS3 语法，能够独立完成页面布局",
  campusTranslation: "选修《Web 前端开发基础》课程，完成 2-3 个静态页面项目",
  campusEquivalents: [
    "《Web 前端开发基础》课程",
    "腾讯前端 T-Star 训练营入门项目"
  ]
}
```

### 5.4 校内等效项（CampusEquivalent）

```javascript
{
  type: "course" | "project" | "competition" | "self-study",
  name: "《Web 前端开发基础》",
  semester: "本学期可执行" | "下学期可执行"
}
```

---

## 6. AI 追问模块设计

### 6.1 预置追问题库（3-5 题）

| 题号 | 问题 | 选项 | 影响的权重 |
|:---:|------|------|----------|
| Q1 | 你更喜欢与代码打交道还是与人打交道？ | A. 代码 / B. 人 / C. 都行 | A: 算法/后端 +20，B: 产品/设计 +20 |
| Q2 | 你更看重薪资前景还是工作生活平衡？ | A. 薪资 / B. 平衡 / C. 都要 | A: 算法/AI +15，B: 测试/运维 +15 |
| Q3 | 你倾向大厂稳定还是创业公司成长？ | A. 大厂 / B. 创业 / C. 看情况 | A: 后端/数据 +10，B: 前端/产品 +10 |

### 6.2 追问交互流程

1. 进入追问页 → 展示第一题
2. 用户选择选项 → 点击下一题
3. 展示下一题（最多 3 题）
4. 全部答完或中途跳过 → 返回方向地图页
5. 方向地图页根据答案**重新排序**

### 6.3 排序算法

```javascript
function calculateMatchScore(direction, preferences, aiAnswers) {
  let score = 50; // 基础分
  // 偏好加权
  preferences.forEach(p => {
    if (direction.tags.includes(p)) score += 15;
  });
  // AI 答案加权
  if (aiAnswers.q1 === "code" && direction.tags.includes("code-heavy")) score += 20;
  if (aiAnswers.q2 === "salary" && direction.tags.includes("high-salary")) score += 15;
  // ...
  return Math.min(score, 100);
}
```

---

## 7. 设计系统（CSS 变量）

```css
:root {
  /* 主色 */
  --color-primary: #6366F1;
  --color-primary-light: #8B5CF6;
  --color-primary-dark: #4F46E5;
  --color-accent: #F59E0B;
  --color-accent-light: #FCD34D;

  /* 背景 */
  --color-bg: #F9FAFB;
  --color-bg-card: #FFFFFF;
  --color-bg-subtle: #F3F4F6;

  /* 文字 */
  --color-text-primary: #111827;
  --color-text-secondary: #6B7280;
  --color-text-tertiary: #9CA3AF;
  --color-text-inverse: #FFFFFF;

  /* 状态色 */
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #EF4444;

  /* 圆角 */
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-full: 9999px;

  /* 阴影 */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md: 0 4px 12px rgba(99,102,241,0.08);
  --shadow-lg: 0 8px 24px rgba(99,102,241,0.12);
  --shadow-xl: 0 16px 40px rgba(99,102,241,0.16);

  /* 间距 */
  --space-1: 8px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 32px;
  --space-6: 48px;
  --space-8: 64px;

  /* 字号 */
  --text-h1: 36px;
  --text-h2: 24px;
  --text-h3: 20px;
  --text-body: 16px;
  --text-caption: 13px;

  /* 动效 */
  --transition-fast: 150ms ease-out;
  --transition-base: 250ms ease-out;
  --transition-slow: 400ms ease-out;
}
```

---

## 8. 浏览器兼容性与性能

### 8.1 兼容性

| 浏览器 | 版本 | 支持情况 |
|--------|------|---------|
| Chrome | 最新版 | ✅ 主目标 |
| Edge | 最新版 | ✅ 主目标 |
| Firefox | 最新版 | ✅ 兼容 |
| Safari | 最新版 | ✅ 兼容 |

### 8.2 性能预算

- 单页 HTML 文件 < 30KB
- 总 CSS < 50KB（含全部页面）
- 总 JS < 100KB（含 Mock 数据）
- 首屏加载 < 500ms（本地 file:// 协议）
- 页面切换 < 100ms（纯静态跳转）

---

## 9. 演示使用说明

### 9.1 启动方式

1. 双击 `index.html` 在浏览器中打开
2. 或使用本地 HTTP 服务器：`python -m http.server 8000` 后访问 `http://localhost:8000`

### 9.2 演示路径建议

**主路径（约 3 分钟）：**
启动页 → 信息填写（计算机类/大一/前端+AI）→ 方向地图 → 跳过 AI 追问 → 前端方向详情 → 收藏 → 确认 → 差距清单 → 行动建议 → 导出

**AI 追问路径（约 4 分钟）：**
主路径 + 在方向地图点击"用 AI 追问" → 完成 3 题 → 看到排序变化

### 9.3 重置状态

```javascript
// 在浏览器控制台执行
localStorage.clear();
location.reload();
```

---

## 10. 未来扩展（研发讨论参考）

- [ ] 接入真实 LLM API（替换追问 Mock）
- [ ] 接入真实职位数据（替换 JD Mock）
- [ ] 用户账号体系与进度持久化
- [ ] 移动端适配
- [ ] 数据可视化（方向分布饼图、技能雷达图）
- [ ] 分享功能（导出为图片/PDF）
- [ ] 校内等效项的实时校准（与学校教务系统对接）
