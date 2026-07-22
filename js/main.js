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
  // ============================================================
  function calculateMatchScore(direction, preferences, aiAnswers) {
    let score = direction.baseScore || 50;

    // (1) 偏好加权：每个选中的偏好 +15
    (preferences || []).forEach((prefId) => {
      const mappedTags = window.AppData.preferenceMap[prefId] || [];
      if (mappedTags.some((tag) => direction.tags.includes(tag))) {
        score += 15;
      }
    });

    // (2) AI 追问加权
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
        matchScore: calculateMatchScore(d, state.preferences || [], state.aiAnswers || {})
      }));
      return directions.sort((a, b) => b.matchScore - a.matchScore);
    },

    // URL 参数获取
    getQueryParam(key) {
      return new URLSearchParams(window.location.search).get(key);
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
