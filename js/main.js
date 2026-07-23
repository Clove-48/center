/**
 * 大学生求职方向探索 Demo - 主交互逻辑
 *
 * 职责：
 * - Store: localStorage 状态管理
 * - Score: 方向匹配度计算
 * - Nav: 页面跳转与进度管理
 * - UI: 通用 UI 工具（toast、进度条渲染等）
 */

(function () {
  "use strict";

  // ============================================================
  // 1. Store - 状态管理
  // ============================================================
  const STORE_KEY = "demo_user_state";

  const Store = {
    _read() {
      try {
        return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      } catch (e) {
        return {};
      }
    },
    _write(state) {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    },
    get(key) {
      return this._read()[key];
    },
    set(key, value) {
      const state = this._read();
      state[key] = value;
      this._write(state);
    },
    setMany(patch) {
      const state = this._read();
      Object.assign(state, patch);
      this._write(state);
    },
    clear() {
      localStorage.removeItem(STORE_KEY);
    },
    getAll() {
      return this._read();
    }
  };

  // ============================================================
  // 2. Score - 方向匹配度计算
  // 偏好标签已移除（产品目的就是探明兴趣），只用基础分 + AI 回答
  // ============================================================
  function calculateMatchScore(direction, aiAnswers) {
    let score = direction.baseScore || 50;

    // AI 追问加权：3 题回答对每个方向的加权（最高 +20 / 题）
    (window.AIQuestions || []).forEach((q) => {
      const answer = aiAnswers && aiAnswers[q.id];
      if (!answer) return;
      const opt = q.options.find((o) => o.value === answer);
      if (!opt || !opt.weight) return;
      const addScore = opt.weight[direction.id] || 0;
      score += addScore;
    });

    // 限制范围 0-100
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  // ============================================================
  // 3. UI 工具
  // ============================================================
  const UI = {
    // 渲染顶部进度条
    renderProgress(currentStep) {
      const steps = [
        { num: 1, label: "启动" },
        { num: 2, label: "填写信息" },
        { num: 3, label: "方向地图" },
        { num: 4, label: "差距清单" },
        { num: 5, label: "行动建议" }
      ];
      const segWidth = 100 / steps.length;
      const html = `
        <div class="progress-track">
          ${steps
            .map(
              (s) => `
            <div class="progress-seg ${s.num <= currentStep ? "is-done" : ""} ${
                s.num === currentStep ? "is-active" : ""
              }" style="left:${s.num - 1 * segWidth}%; width:${segWidth}%">
              <span class="progress-dot">${s.num}</span>
              <span class="progress-label">${s.label}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      const container = document.querySelector("[data-progress]");
      if (container) container.innerHTML = html;
    },

    // Toast 提示
    toast(message, type = "info") {
      let host = document.getElementById("toast-host");
      if (!host) {
        host = document.createElement("div");
        host.id = "toast-host";
        host.className = "toast-host";
        document.body.appendChild(host);
      }
      const el = document.createElement("div");
      el.className = `toast toast-${type}`;
      el.innerHTML = `
        <i data-lucide="${type === "success" ? "check-circle" : "info"}"></i>
        <span>${message}</span>
      `;
      host.appendChild(el);
      if (window.lucide) window.lucide.createIcons();
      requestAnimationFrame(() => el.classList.add("is-visible"));
      setTimeout(() => {
        el.classList.remove("is-visible");
        setTimeout(() => el.remove(), 300);
      }, 2400);
    },

    // 确认对话框
    confirm(message) {
      return window.confirm(message);
    },

    // 复制到剪贴板
    async copy(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        // 降级方案
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        return true;
      }
    }
  };

  // ============================================================
  // 4. 业务工具
  // ============================================================
  // 名称到 ID 的映射（专业名是中文，bucket key 是英文 id）
  const MAJOR_NAME_TO_ID = {
    "计算机类": "cs",
    "金融类": "finance",
    "设计类": "design"
  };
  function getCurrentMajorId() {
    const state = Store.getAll();
    return MAJOR_NAME_TO_ID[state.major] || "cs";
  }

  // 老数据迁移：把单值的 visitedDirections / mapVisitCount / favoriteDirections
  // 迁移到按专业分桶
  (function migrateLegacyBuckets() {
    const state = Store._read();
    let dirty = false;
    if (!state.visitedByMajor) {
      const curId = MAJOR_NAME_TO_ID[state.major] || "cs";
      const legacyVisited = Array.isArray(state.visitedDirections) ? state.visitedDirections : [];
      state.visitedByMajor = { cs: [], finance: [], design: [] };
      state.visitedByMajor[curId] = legacyVisited.slice();
      delete state.visitedDirections;
      dirty = true;
    }
    if (!state.mapVisitByMajor) {
      const curId = MAJOR_NAME_TO_ID[state.major] || "cs";
      state.mapVisitByMajor = { cs: 0, finance: 0, design: 0 };
      if (typeof state.mapVisitCount === "number") {
        state.mapVisitByMajor[curId] = state.mapVisitCount;
      }
      delete state.mapVisitCount;
      dirty = true;
    }
    if (!state.fatigueDismissedByMajor) {
      const curId = MAJOR_NAME_TO_ID[state.major] || "cs";
      state.fatigueDismissedByMajor = { cs: 0, finance: 0, design: 0 };
      if (typeof state.fatigueDismissedAt === "number") {
        state.fatigueDismissedByMajor[curId] = state.fatigueDismissedAt;
      }
      delete state.fatigueDismissedAt;
      dirty = true;
    }
    if (!state.favoriteByMajor) {
      const curId = MAJOR_NAME_TO_ID[state.major] || "cs";
      const legacyFavs = Array.isArray(state.favoriteDirections) ? state.favoriteDirections : [];
      state.favoriteByMajor = { cs: [], finance: [], design: [] };
      state.favoriteByMajor[curId] = legacyFavs.slice();
      delete state.favoriteDirections;
      dirty = true;
    }
    if (dirty) Store._write(state);
  })();

  // 通用：拿当前专业的某 bucket（默认空数组/0）
  function getMajorBucket(key, defaultValue) {
    const state = Store._read();
    const id = getCurrentMajorId();
    const map = state[key] || {};
    return map[id] !== undefined ? map[id] : defaultValue;
  }
  // 通用：写当前专业的某 bucket
  function setMajorBucket(key, value) {
    const state = Store._read();
    const id = getCurrentMajorId();
    if (!state[key] || typeof state[key] !== "object") {
      state[key] = {};
    }
    state[key][id] = value;
    Store._write(state);
  }

  const Util = {
    // 读取方向数据
    getDirection(id) {
      return window.AppData.directions.find((d) => d.id === id);
    },

    // 获取所有方向并按当前状态排序
    getRankedDirections() {
      const state = Store.getAll();
      const directions = window.AppData.directions.map((d) => ({
        ...d,
        matchScore: calculateMatchScore(d, state.aiAnswers || {})
      }));
      return directions.sort((a, b) => b.matchScore - a.matchScore);
    },

    // URL 参数获取
    getQueryParam(key) {
      return new URLSearchParams(window.location.search).get(key);
    },

    // ===== 按专业分桶的工具 =====
    getCurrentMajorId,
    getVisitedDirections() {
      return getMajorBucket("visitedByMajor", []);
    },
    markVisited(id) {
      const list = this.getVisitedDirections().slice();
      if (!list.includes(id)) {
        list.push(id);
        setMajorBucket("visitedByMajor", list);
      }
      return list;
    },
    getMapVisitCount() {
      return getMajorBucket("mapVisitByMajor", 0);
    },
    incrementMapVisitCount() {
      const n = (this.getMapVisitCount() || 0) + 1;
      setMajorBucket("mapVisitByMajor", n);
      return n;
    },
    getFatigueDismissedAt() {
      return getMajorBucket("fatigueDismissedByMajor", 0);
    },
    setFatigueDismissedAt(ts) {
      setMajorBucket("fatigueDismissedByMajor", ts);
    },

    // ===== 收藏按专业分桶 =====
    getFavoriteDirections() {
      return getMajorBucket("favoriteByMajor", []);
    },
    isFavorited(id) {
      return this.getFavoriteDirections().includes(id);
    },
    toggleFavorite(id) {
      const list = this.getFavoriteDirections().slice();
      const idx = list.indexOf(id);
      if (idx >= 0) {
        list.splice(idx, 1);
        setMajorBucket("favoriteByMajor", list);
        return { favorited: false, count: list.length };
      } else {
        list.push(id);
        setMajorBucket("favoriteByMajor", list);
        return { favorited: true, count: list.length };
      }
    },
    clearFavorites() {
      setMajorBucket("favoriteByMajor", []);
    },
    setFavorites(list) {
      setMajorBucket("favoriteByMajor", Array.isArray(list) ? list.slice() : []);
    },

    // ===== 清空所有"行为数据"（保留基础信息：school/major/grade/currentStep/aiAnswers） =====
    // 用于"新会话"开始——清空浏览/收藏/访问次数/疲劳冷却/犹豫条
    // 让研发每次从首页进入都能从干净状态演示 AI 主动询问
    clearBehaviorData() {
      const state = Store._read();
      delete state.visitedByMajor;       // 浏览过的方向（按专业）
      delete state.favoriteByMajor;      // 收藏（按专业）
      delete state.mapVisitByMajor;      // 访问地图次数（按专业）
      delete state.fatigueDismissedByMajor; // 疲劳横幅关闭时间
      delete state.hesitationBarDismissedAt; // 详情页犹豫条关闭时间
      delete state.confirmedDirection;   // 已确认方向（让疲劳机制重新生效）
      delete state.visitedDirections;    // 旧版兼容
      delete state.favoriteDirections;   // 旧版兼容
      delete state.mapVisitCount;        // 旧版
      delete state.mapLastVisitByMajor;  // 最后访问时间
      delete state.mapLastVisitTs;       // 旧版
      delete state.fatigueDismissedAt;   // 旧版
      delete state.lastStepBeforeClear;  // 清空前的步骤（用于演示恢复）
      Store._write(state);
    }
  };

  // ============================================================
  // 5. 暴露全局
  // ============================================================
  window.App = {
    Store,
    UI,
    Util,
    calculateMatchScore
  };

  // 页面加载完成后初始化图标
  document.addEventListener("DOMContentLoaded", function () {
    if (window.lucide) window.lucide.createIcons();
  });
})();
