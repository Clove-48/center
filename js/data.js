/**
 * 大学生求职方向探索 Demo - 公共数据 & 模板注册
 *
 * 多专业模板架构：
 * - data/cs.js     → 计算机类（9 个方向）
 * - data/finance.js → 金融类（6 个方向）
 * - data/design.js  → 设计类（6 个方向）
 * - data.js（当前文件）= 公共数据 + 模板注册 + 懒加载
 *
 * 模板按 major id 懒加载到 window.__DATA_XXX，AppData.directions getter
 * 返回当前专业对应的方向数组，向后兼容 main.js 的旧 API。
 */

(function () {
  // 专业注册表
  const MAJOR_REGISTRY = {
    cs:      { id: "cs",      name: "计算机类", short: "CS",   icon: "code-2",    color: "#6366F1", source: "__DATA_CS"      },
    finance: { id: "finance", name: "金融类",   short: "FIN",  icon: "landmark",  color: "#0EA5E9", source: "__DATA_FINANCE" },
    design:  { id: "design",  name: "设计类",   short: "DSN",  icon: "palette",   color: "#F43F5E", source: "__DATA_DESIGN"  }
  };

  // 当前选中的专业（默认 CS，02 表单可切换）
  let currentMajorId = "cs";
  let currentTemplate = null;

  // 预置学校列表
  const schools = [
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
  ];

  // 专业 → 数据模板 id 映射（02 表单选 "计算机类" 对应 "cs" 模板）
  // 这里直接用 major 字段的 id 部分作为 key
  function getTemplateMajorId(major) {
    // "计算机类" → "cs", "金融类" → "finance", "设计类" → "design"
    if (!major) return "cs";
    if (major.includes("计算机")) return "cs";
    if (major.includes("金融") || major.includes("经济")) return "finance";
    if (major.includes("设计") || major.includes("艺术")) return "design";
    return "cs";
  }

  function setMajor(major) {
    const id = getTemplateMajorId(major);
    currentMajorId = id;
    currentTemplate = null; // 强制重新加载
  }

  function ensureLoaded() {
    if (currentTemplate && currentTemplate.__majorId === currentMajorId) {
      return currentTemplate;
    }
    const meta = MAJOR_REGISTRY[currentMajorId] || MAJOR_REGISTRY.cs;
    const tpl = (window[meta.source] && window[meta.source].directions) || [];
    currentTemplate = {
      __majorId: currentMajorId,
      meta: meta,
      directions: tpl
    };
    return currentTemplate;
  }

  // 暴露 AppData
  window.AppData = {
    schools: schools,
    majors: Object.values(MAJOR_REGISTRY),

    // 模板切换
    setMajor: setMajor,
    getCurrentMajorId: function () { return currentMajorId; },
    getCurrentMajorMeta: function () { return (MAJOR_REGISTRY[currentMajorId] || MAJOR_REGISTRY.cs); },

    // 兼容旧 API：getter 返回当前专业的方向数组
    get directions() { return ensureLoaded().directions; },

    // 兼容 main.js 的 getDirection(id) — 已通过 App.Util.getDirection
    // 这里提供直接查询
    findDirection: function (id) {
      return ensureLoaded().directions.find((d) => d.id === id) || null;
    }
  };

  // 自动从 localStorage 同步当前 major（页面加载时立即生效）
  // 不依赖 main.js 加载顺序，跨页面通用
  (function autoSyncMajor() {
    try {
      const raw = localStorage.getItem("demo_user_state");
      if (!raw) return;
      const state = JSON.parse(raw);
      if (state && state.major) {
        setMajor(state.major);
      }
    } catch (e) {
      // 静默失败
    }
  })();
})();
