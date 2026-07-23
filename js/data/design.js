/**
 * 设计类专业模板
 * 6 个方向：UI/UX / 视觉品牌 / 插画 / 动画动效 / 工业设计 / 影视后期
 */
(function () {
  window.__DATA_DESIGN = {
    id: "design",
    name: "设计类",
    icon: "palette",
    color: "#F43F5E",
    directions: [
      {
        id: "uiux",
        name: "UI/UX 设计",
        tagline: "用视觉与体验让产品更有温度",
        description: "负责 App / Web 产品的视觉与交互设计，连接用户与产品。",
        color: "#F43F5E",
        tags: ["design"],
        baseScore: 50,
        illustration: "design",
        jobs: [
          {
            id: "uiux_jr",
            title: "UI 设计师",
            level: "校招/1-3 年",
            salaryRange: "10K-20K",
            companies: ["字节", "腾讯", "阿里", "小米"],
            skills: [
              { id: "uiux_figma", name: "Figma / Sketch", jdOriginal: "熟练使用 Figma/Sketch", campusTranslation: "完成 Figma 官方教程", campusEquivalents: [{ type: "self-study", name: "Figma 官方教程", semester: "本学期可执行" }, { type: "project", name: "1 个完整 App UI", semester: "本学期可执行" }] },
              { id: "uiux_visual", name: "视觉基础", jdOriginal: "掌握色彩、字体、构图", campusTranslation: "读《写给大家看的设计书》", campusEquivalents: [{ type: "self-study", name: "《写给大家看的设计书》", semester: "本学期可执行" }] },
              { id: "uiux_spec", name: "设计规范", jdOriginal: "能输出设计系统", campusTranslation: "为校园 App 做完整设计规范", campusEquivalents: [{ type: "project", name: "校园社团视觉规范", semester: "本学期可执行" }] },
              { id: "uiux_a11y", name: "可访问性", jdOriginal: "理解 WCAG 规范", campusTranslation: "选修《人机交互》", campusEquivalents: [{ type: "course", name: "《人机交互》", semester: "下学期可执行" }] }
            ]
          },
          {
            id: "ux_research",
            title: "UX 交互设计师",
            level: "1-3 年",
            salaryRange: "13K-25K",
            companies: ["字节", "腾讯", "蚂蚁", "京东"],
            skills: [
              { id: "ux_research", name: "用户研究", jdOriginal: "能进行用户访谈、可用性测试", campusTranslation: "选修《人机交互》+ 1 个调研", campusEquivalents: [{ type: "course", name: "《人机交互》", semester: "下学期可执行" }] },
              { id: "ux_proto", name: "原型与流程", jdOriginal: "能设计信息架构、用户流程", campusTranslation: "完成 1 个完整 App UX Case", campusEquivalents: [{ type: "project", name: "校园 App 改版 Case", semester: "下学期可执行" }] },
              { id: "ux_data", name: "数据驱动设计", jdOriginal: "能用数据验证设计假设", campusTranslation: "读《精益 UX》", campusEquivalents: [{ type: "self-study", name: "《精益 UX》", semester: "本学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "visual",
        name: "视觉 / 品牌设计",
        tagline: "用视觉语言传递品牌价值",
        description: "负责品牌 VI、Logo、海报、画册等视觉物料的创意与执行。",
        color: "#EC4899",
        tags: ["design"],
        baseScore: 50,
        illustration: "visual",
        jobs: [
          {
            id: "visual_jr",
            title: "品牌设计师",
            level: "校招/1-3 年",
            salaryRange: "10K-20K",
            companies: ["字节", "美团", "小红书", "喜茶", "完美日记"],
            skills: [
              { id: "v_logo", name: "Logo 与 VI", jdOriginal: "能完成完整品牌 VI 系统", campusTranslation: "完成 1 套完整品牌 VI 作品", campusEquivalents: [{ type: "project", name: "校园品牌 VI 作品集", semester: "本学期可执行" }] },
              { id: "v_typography", name: "字体与版式", jdOriginal: "掌握字体设计与排版", campusTranslation: "读《字体故事》+ 大量排版练习", campusEquivalents: [{ type: "self-study", name: "《字体故事》", semester: "本学期可执行" }] },
              { id: "v_color", name: "色彩理论", jdOriginal: "理解色彩心理学与搭配", campusTranslation: "选修《色彩构成》", campusEquivalents: [{ type: "course", name: "《色彩构成》", semester: "本学期可执行" }] },
              { id: "v_software", name: "Adobe 全家桶", jdOriginal: "熟练使用 PS/AI/ID", campusTranslation: "完成 Adobe 官方教程", campusEquivalents: [{ type: "self-study", name: "PS/AI/ID 官方教程", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "art_dir",
            title: "美术指导 (AD)",
            level: "3-5 年",
            salaryRange: "20K-40K",
            companies: ["4A 广告公司", "互联网大厂设计中心"],
            skills: [
              { id: "v_camp", name: "Campaign 创意", jdOriginal: "能独立操盘品牌 Campaign", campusTranslation: "参加大广赛/学院奖", campusEquivalents: [{ type: "competition", name: "全国大学生广告艺术大赛", semester: "下学期可执行" }] },
              { id: "v_team", name: "团队管理与提案", jdOriginal: "能带设计团队并提案", campusTranslation: "在设计社团带项目", campusEquivalents: [{ type: "project", name: "设计部部长 1 年", semester: "本学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "illust",
        name: "插画师",
        tagline: "用画笔讲述独一无二的故事",
        description: "商业插画、出版物插画、IP 形象、游戏原画等。",
        color: "#A855F7",
        tags: ["design"],
        baseScore: 50,
        illustration: "illust",
        jobs: [
          {
            id: "illust_jr",
            title: "商业插画师",
            level: "校招/1-3 年",
            salaryRange: "8K-20K",
            companies: ["字节", "腾讯", "小红书", "中信出版社"],
            skills: [
              { id: "i_draw", name: "手绘基础", jdOriginal: "扎实的手绘功底", campusTranslation: "选修《素描》《色彩》", campusEquivalents: [{ type: "course", name: "《素描基础》", semester: "本学期可执行" }] },
              { id: "i_digital", name: "数字绘画", jdOriginal: "熟练使用 Procreate / Photoshop", campusTranslation: "完成 1 套完整数字插画作品集", campusEquivalents: [{ type: "project", name: "数字插画作品集 30 张", semester: "本学期可执行" }] },
              { id: "i_style", name: "风格塑造", jdOriginal: "有独特的视觉风格", campusTranslation: "临摹 100+ 商业插画并形成风格", campusEquivalents: [{ type: "self-study", name: "插画临摹 100 张", semester: "本学期可执行" }] },
              { id: "i_portfolio", name: "作品集", jdOriginal: "有高质量作品集", campusTranslation: "在 Behance / 小红书持续更新", campusEquivalents: [{ type: "self-study", name: "Behance 持续更新", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "ip",
            title: "IP 形象设计师",
            level: "1-3 年",
            salaryRange: "12K-25K",
            companies: ["泡泡玛特", "LINE", "腾讯 IP"],
            skills: [
              { id: "i_ip", name: "IP 形象系统", jdOriginal: "能设计完整 IP 形象体系", campusTranslation: "完成 1 套校园 IP 形象设计", campusEquivalents: [{ type: "project", name: "校园 IP 形象全套", semester: "本学期可执行" }] },
              { id: "i_3d", name: "3D 建模", jdOriginal: "了解 ZBrush / Blender", campusTranslation: "选修《三维建模》", campusEquivalents: [{ type: "course", name: "《三维建模》", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "motion",
        name: "动效 / 动画",
        tagline: "让静态画面活起来",
        description: "负责 UI 动效、MG 动画、二维/三维动画、游戏特效等。",
        color: "#06B6D4",
        tags: ["design"],
        baseScore: 50,
        illustration: "motion",
        jobs: [
          {
            id: "motion_jr",
            title: "MG 动画师",
            level: "校招/1-3 年",
            salaryRange: "10K-20K",
            companies: ["字节", "B 站", "小红书", "广告公司"],
            skills: [
              { id: "m_ae", name: "After Effects", jdOriginal: "熟练使用 AE", campusTranslation: "完成 AE 官方教程", campusEquivalents: [{ type: "self-study", name: "AK 大神 AE 教程", semester: "本学期可执行" }] },
              { id: "m_principle", name: "动效设计原理", jdOriginal: "理解缓动、节奏、缓动曲线", campusTranslation: "读《动画师生存手册》", campusEquivalents: [{ type: "self-study", name: "《动画师生存手册》", semester: "本学期可执行" }] },
              { id: "m_illust", name: "美术基础", jdOriginal: "能完成角色与场景绘制", campusTranslation: "选修《原画设计》", campusEquivalents: [{ type: "course", name: "《原画设计》", semester: "本学期可执行" }] },
              { id: "m_audio", name: "音频同步", jdOriginal: "能根据音乐/配音调整动画", campusTranslation: "自学 Premiere 基础", campusEquivalents: [{ type: "self-study", name: "Premiere 官方教程", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "ui_motion",
            title: "UI 动效设计师",
            level: "1-3 年",
            salaryRange: "15K-30K",
            companies: ["字节", "腾讯", "蚂蚁", "Apple"],
            skills: [
              { id: "m_lottie", name: "Lottie / Bodymovin", jdOriginal: "能输出生产级 Lottie 动效", campusTranslation: "完成 Lottie 教程", campusEquivalents: [{ type: "self-study", name: "Lottie 官方文档", semester: "本学期可执行" }] },
              { id: "m_3d", name: "3D 动效 (C4D/Blender)", jdOriginal: "能完成三维动效", campusTranslation: "选修《Cinema 4D》", campusEquivalents: [{ type: "course", name: "《Cinema 4D 基础》", semester: "下学期可执行" }] },
              { id: "m_principle2", name: "Principle / Origami", jdOriginal: "能产出高保真交互原型", campusTranslation: "完成 Principle 教程", campusEquivalents: [{ type: "self-study", name: "Principle 中文教程", semester: "本学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "industrial",
        name: "工业 / 产品设计",
        tagline: "让产品既好用又好看",
        description: "负责消费电子、家具、交通工具等实体产品的造型与结构设计。",
        color: "#84CC16",
        tags: ["design"],
        baseScore: 50,
        illustration: "industrial",
        jobs: [
          {
            id: "id_jr",
            title: "工业设计师",
            level: "校招/1-3 年",
            salaryRange: "10K-20K",
            companies: ["小米", "华为", "美的", "大疆", "蔚来"],
            skills: [
              { id: "id_sketch", name: "手绘表达", jdOriginal: "快速表达设计意图", campusTranslation: "选修《产品手绘》", campusEquivalents: [{ type: "course", name: "《产品手绘》", semester: "本学期可执行" }] },
              { id: "id_rhino", name: "Rhino / SolidWorks", jdOriginal: "熟练使用三维建模", campusTranslation: "完成 Rhino 教程", campusEquivalents: [{ type: "self-study", name: "Rhino 原厂教程", semester: "本学期可执行" }] },
              { id: "id_keyshot", name: "Keyshot 渲染", jdOriginal: "能完成产品级渲染", campusTranslation: "完成 Keyshot 教程", campusEquivalents: [{ type: "self-study", name: "Keyshot 中文教程", semester: "本学期可执行" }] },
              { id: "id_cmty", name: "材料与工艺", jdOriginal: "了解常见材料与生产工艺", campusTranslation: "选修《材料与工艺》", campusEquivalents: [{ type: "course", name: "《材料与工艺》", semester: "下学期可执行" }] }
            ]
          },
          {
            id: "id_senior",
            title: "高级工业设计师",
            level: "3-5 年",
            salaryRange: "20K-40K",
            companies: ["小米", "大疆", "蔚来"],
            skills: [
              { id: "id_project", name: "全流程项目经验", jdOriginal: "能独立完成概念到量产", campusTranslation: "参加 1 个完整设计比赛", campusEquivalents: [{ type: "competition", name: "红点/IF 概念奖", semester: "下学期可执行" }] }
            ]
          }
        ]
      },
      {
        id: "video",
        name: "影视 / 后期",
        tagline: "用镜头与剪辑讲述故事",
        description: "负责视频拍摄、剪辑、调色、特效等影视后期全流程。",
        color: "#F97316",
        tags: ["design"],
        baseScore: 50,
        illustration: "video",
        jobs: [
          {
            id: "edit_jr",
            title: "剪辑师",
            level: "校招/1-3 年",
            salaryRange: "8K-18K",
            companies: ["字节", "B 站", "小红书", "影视公司"],
            skills: [
              { id: "v_pr", name: "Premiere Pro", jdOriginal: "熟练使用 PR 剪辑", campusTranslation: "完成 PR 官方教程", campusEquivalents: [{ type: "self-study", name: "PR 官方教程", semester: "本学期可执行" }] },
              { id: "v_da", name: "达芬奇调色", jdOriginal: "理解色彩理论与调色", campusTranslation: "完成达芬奇教程", campusEquivalents: [{ type: "self-study", name: "达芬奇官方教程", semester: "本学期可执行" }] },
              { id: "v_story", name: "叙事与节奏", jdOriginal: "理解镜头语言", campusTranslation: "选修《影视语言》", campusEquivalents: [{ type: "course", name: "《影视语言》", semester: "本学期可执行" }] },
              { id: "v_portfolio", name: "作品集", jdOriginal: "有 3 个以上完整作品", campusTranslation: "完成 3 个完整短片", campusEquivalents: [{ type: "project", name: "3 个 1 分钟短片", semester: "本学期可执行" }] }
            ]
          },
          {
            id: "vfx",
            title: "视效 / 合成 (VFX)",
            level: "1-3 年",
            salaryRange: "12K-30K",
            companies: ["Base FX", "MoreVFX", "影视后期公司"],
            skills: [
              { id: "v_nuke", name: "Nuke / After Effects", jdOriginal: "熟练使用合成软件", campusTranslation: "完成 Nuke 教程", campusEquivalents: [{ type: "self-study", name: "Nuke 官方教程", semester: "下学期可执行" }] },
              { id: "v_track", name: "抠像与跟踪", jdOriginal: "理解镜头跟踪与抠像", campusTranslation: "选修《数字合成》", campusEquivalents: [{ type: "course", name: "《数字合成》", semester: "下学期可执行" }] }
            ]
          }
        ]
      }
    ]
  };
})();
