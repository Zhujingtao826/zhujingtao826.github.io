/* ==========================================================================
   祝京涛 · 学术主页 / Jingtao Zhu · Academic Homepage
   --------------------------------------------------------------------------
   这是唯一需要改的文件。所有中文、英文、日期与链接都在这里。
   修改后保存 → 刷新本地页面（npm run dev）即可看到；
   在 GitHub 网页上改完 commit，等待 Pages 重新发布即可上线。
   详细说明与示例见 README.md。
   ========================================================================== */

window.SITE_CONTENT = {
  "meta": {
    "title": {
      "zh": "祝京涛 | 安徽农业大学",
      "en": "Jingtao Zhu | Anhui Agricultural University"
    },
    "description": {
      "zh": "祝京涛，安徽农业大学数据科学与大数据技术专业 2023 级本科生，研究扰动观测器与控制、聚类与几何结构，以及视觉与检索增强大模型。",
      "en": "Jingtao Zhu is an undergraduate in Data Science and Big Data Technology at Anhui Agricultural University, working on disturbance observers and control, clustering, computer vision, and retrieval-augmented LLMs."
    },
    "lastUpdated": "2026.12"
  },

  "ui": {
    "skip": { "zh": "跳到主要内容", "en": "Skip to content" },
    "language": { "zh": "语言", "en": "Language" },
    "switchToZh": "切换到中文",
    "switchToEn": "Switch to English",
    "lastUpdated": { "zh": "最后更新", "en": "Last updated" },
    "external": { "zh": "在新窗口打开", "en": "Opens in a new tab" }
  },

  "profile": {
    "chineseName": "祝京涛",
    "latinName": "Jingtao Zhu",
    "role": {
      "zh": "安徽农业大学 · 数据科学与大数据技术\n2023 级本科生 · GPA 4.35 / 5.0",
      "en": "Anhui Agricultural University · Data Science and Big Data Technology\nUndergraduate, 2023–present · GPA 4.35 / 5.0"
    },
    "meta": {
      "zh": "王凯、梁松教授课题组",
      "en": "Kai Wang & Song Liang Research Group"
    },
    "affiliation": {
      "zh": "安徽农业大学",
      "en": "Anhui Agricultural University"
    },
    "jobTitle": {
      "zh": "本科生",
      "en": "Undergraduate student"
    },
    "email": "c_jingtaozhu@163.com",
    "github": "https://github.com/Zhujingtao826",
    "links": [],
    "photo": "assets/images/portrait-480x600.jpg",
    "photo2x": "assets/images/portrait-960x1200.jpg",
    "photoAlt": {
      "zh": "祝京涛的证件照",
      "en": "Portrait of Jingtao Zhu"
    }
  },

  "sections": {
    "about": {
      "title": { "zh": "个人简介", "en": "About" }
    },
    "research": {
      "title": { "zh": "研究方向", "en": "Research" }
    },
    "news": {
      "title": { "zh": "近期动态", "en": "News" }
    }
  },

  "about": [
    {
      "zh": "我是祝京涛，安徽农业大学数据科学与大数据技术专业 2023 级本科生。",
      "en": "I am Jingtao Zhu, an undergraduate in Data Science and Big Data Technology at Anhui Agricultural University."
    },
    {
      "zh": "2023 年 10 月起，我在王凯、梁松教授课题组开展机器学习、数据挖掘、自然语言处理与自动化控制方向的研究。",
      "en": "Since October 2023, I have been working with Prof. Kai Wang and Prof. Song Liang on machine learning, data mining, natural language processing, and automatic control."
    },
    {
      "zh": "我的研究兴趣包括深度学习、机器学习、计算机视觉、多模态大模型与控制。我喜欢从具体的系统问题出发，用数学与代码把想法验证出来；本科期间参与完成省级大学生创新创业训练计划项目，并登记软件著作权 1 项。",
      "en": "My interests include deep learning, machine learning, computer vision, multimodal large models, and control. I enjoy starting from concrete systems problems and testing ideas with mathematics and code. I also completed a provincial undergraduate innovation and entrepreneurship training project and registered one software copyright."
    }
  ],

  "research": [
    {
      "title": { "zh": "扰动观测器与控制", "en": "Disturbance observers & control" },
      "description": {
        "zh": "在测量不确定性下，研究低阶与高阶 ϵ 型扰动观测器，在更小的观测器增益下实现更快、更稳定的收敛；相关成果以第一作者发表于 European Journal of Control（2026）。",
        "en": "Working on low- and higher-order ϵ-type disturbance observers that achieve faster, more stable convergence with a smaller observer gain under measurement uncertainty. The work is published as a first-author paper in European Journal of Control (2026)."
      }
    },
    {
      "title": { "zh": "聚类与几何结构", "en": "Clustering & geometric structure" },
      "description": {
        "zh": "研究多条相交直线的密度聚类，探索一种改进的 DBSCAN 算法，在交点附近保留每条直线各自的簇结构；论文正在准备中。",
        "en": "Studying density-based clustering of multiple intersecting straight lines. A modified DBSCAN algorithm is being prepared to preserve each line's cluster structure through intersections."
      }
    },
    {
      "title": { "zh": "视觉系统与检索增强大模型", "en": "Vision systems & retrieval-augmented LLMs" },
      "description": {
        "zh": "关注计算机视觉识别、实时数据处理流程，以及基于 LangChain 与微调大模型的检索增强生成（RAG）应用。",
        "en": "Working with computer-vision recognition, real-time data-processing pipelines, and retrieval-augmented generation (RAG) applications built with LangChain and fine-tuned language models."
      }
    }
  ],

  "news": [
    {
      "date": "2026.11",
      "iso": "2026-11",
      "text": {
        "zh": "第一作者论文《Low order and higher order ϵ type disturbance observers with faster convergence and smaller observer gain》发表于 European Journal of Control（Vol. 92, 101686）。",
        "en": "First-author paper “Low order and higher order ϵ type disturbance observers with faster convergence and smaller observer gain” published in European Journal of Control (Vol. 92, 101686)."
      },
      "links": [
        {
          "label": { "zh": "DOI", "en": "DOI" },
          "href": "https://doi.org/10.1016/j.ejcon.2026.101686"
        }
      ]
    },
    {
      "date": "2026",
      "iso": "2026",
      "text": {
        "zh": "获安徽省大学生计算机设计大赛、安徽省大学生计算机博弈大赛省一等奖。",
        "en": "Received provincial first prizes in the Anhui University Student Computer Design Competition and the Anhui University Student Computer Game Competition."
      }
    },
    {
      "date": "2025",
      "iso": "2025",
      "text": {
        "zh": "获全国大学生市场调查与分析大赛国家三等奖。",
        "en": "Received a national third prize in the National University Student Market Survey and Analysis Competition."
      }
    },
    {
      "date": "2024–2025",
      "iso": "2024",
      "text": {
        "zh": "获安徽省大学生统计建模大赛省一等奖、国家励志奖学金、校本科特等奖学金（2 次），以及优秀共青团员、校级三好学生等荣誉。",
        "en": "Received a provincial first prize in the Anhui University Student Statistical Modeling Competition, the National Endeavor Scholarship, the University Undergraduate Special Scholarship (twice), and honors including Outstanding Communist Youth League Member and University-Level Merit Student."
      }
    },
    {
      "date": "2023–2024",
      "iso": "2023",
      "text": {
        "zh": "获安徽省大学生数学建模竞赛省三等奖，以及省级二等奖、三等奖共 4 项。",
        "en": "Received a provincial third prize in the Anhui University Student Mathematical Modeling Contest, plus four other provincial second and third prizes."
      }
    }
  ]
};
