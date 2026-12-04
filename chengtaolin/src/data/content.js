// Bilingual (EN / ZH) content for the portfolio. Single source of truth.

import profileImage from '../assets/images/profile_image.jpeg'

export const profileImg = profileImage

// Page copy for the minimal, text-first site (Home, /swe, /ai-ml).
// Rich paragraphs are arrays: plain strings, or { text, href } for an
// external link, or { text, page } for a link to another page of the site
// ('home' | 'swe' | 'ai-ml').
export const site = {
  en: {
    name: 'Chengtao Lin',
    tagline: 'AI & Software Engineer',
    nav: { home: 'Home', swe: 'SWE', aiml: 'AI/ML', resume: 'Resume' },
    location: 'Boston, MA',
    email: 'Email',
    resumePdf: 'Résumé (PDF)',
    emailMe: 'Email me',
    stackLabel: 'Stack',
    impactLabel: 'Impact',
    projectsLabel: 'Projects',
    alsoLabel: 'Also:',
    langToggle: '中文',
    langToggleLabel: 'Switch to Chinese',
    portraitAlt: 'Portrait of Chengtao Lin',
    footer: '© 2026 Chengtao Lin',
    home: {
      intro: [
        [
          'I’m a software engineer and researcher who builds AI tooling, backend systems and apps. I finished my MS in Computer Science at UMass Amherst in 2026. Most recently I ',
          { text: 'benchmarked how fast LLMs respond under load', page: 'ai-ml' },
          ' and ran a pre-registered study of training data for AI characters that stay in character.',
        ],
        [
          'I’m looking for full-time roles in ',
          { text: 'AI/ML engineering', page: 'ai-ml' },
          ' or ',
          { text: 'software engineering', page: 'swe' },
          ', in Boston or US-remote.',
        ],
      ],
      sections: [
        {
          heading: 'Academic',
          paragraphs: [
            ['MS, Computer Science, UMass Amherst (2025–2026). BS, Computer Science, UMass Boston (2019–2024).'],
            [
              'From 2024 to 2026 I was a Research Fellow in the UMass Boston Artificial Intelligence Lab, where I built reusable Python experiment pipelines and ran a pre-registered study of whether sentence structure helps a frozen hallucination detector. I also built the LM-judge evaluation pipeline for ',
              { text: 'Rethinking Patient Education as Multi-turn Multi-modal Interaction', href: 'https://arxiv.org/abs/2604.14656' },
              ', accepted to Findings of EACL 2027.',
            ],
          ],
        },
        {
          heading: 'Professional',
          paragraphs: [
            ['At CodePath (2024–2025) I was a Tech Fellow for live classes of 150+ students, leading 5–6 breakout groups through labs and reviewing code. I was nominated “Best Tech Fellow”.'],
            [
              'Outside of work I build at hackathons: ',
              { text: 'Ree-See.it', href: 'https://devpost.com/software/ree-see-it' },
              ' won at HackUMass XI, and ',
              { text: 'Snapback', href: 'https://devpost.com/software/snapback' },
              ' was my YHack 2026 project. More in ',
              { text: 'SWE projects', page: 'swe' },
              ' and ',
              { text: 'AI/ML projects', page: 'ai-ml' },
              '.',
            ],
          ],
        },
      ],
    },
  },
  zh: {
    name: '林程涛',
    tagline: 'AI 与软件工程师',
    nav: { home: '首页', swe: '软件工程', aiml: 'AI/ML', resume: '简历' },
    location: '波士顿，MA',
    email: '邮箱',
    resumePdf: '简历（PDF）',
    emailMe: '发邮件',
    stackLabel: '技术栈',
    impactLabel: '成果',
    projectsLabel: '项目',
    alsoLabel: '其他：',
    langToggle: 'English',
    langToggleLabel: '切换到英文',
    portraitAlt: '林程涛的照片',
    footer: '© 2026 林程涛',
    home: {
      intro: [
        [
          '我是一名软件工程师和研究者，主要做 AI 工具、后端系统和应用开发。2026 年在 UMass Amherst 获得计算机科学硕士学位。最近我',
          { text: '测量了大模型在高负载下的响应速度', page: 'ai-ml' },
          '，并完成了一项预注册研究，探讨怎样的训练数据能让 AI 角色「不出戏」。',
        ],
        [
          '我正在寻找',
          { text: 'AI/ML 工程', page: 'ai-ml' },
          '或',
          { text: '软件工程', page: 'swe' },
          '方向的全职岗位，地点波士顿或美国远程。',
        ],
      ],
      sections: [
        {
          heading: '学术',
          paragraphs: [
            ['计算机科学硕士，UMass Amherst（2025–2026）；计算机科学学士，UMass Boston（2019–2024）。'],
            [
              '2024 至 2026 年，我在 UMass Boston 人工智能实验室担任研究员，搭建可复用的 Python 实验管线，并完成了一项预注册研究：检验句法结构能否帮助一个冻结的幻觉检测模型。我还为论文',
              { text: '《Rethinking Patient Education as Multi-turn Multi-modal Interaction》', href: 'https://arxiv.org/abs/2604.14656' },
              '搭建了 LM-judge 评测管线，该论文已被 EACL 2027 Findings 接收。',
            ],
          ],
        },
        {
          heading: '职业',
          paragraphs: [
            ['2024 至 2025 年，我在 CodePath 担任技术助教，在 150+ 人的线上课中实时答疑，实验环节带 5–6 个小组，并做代码审查。曾获「最佳技术助教」提名。'],
            [
              '工作之外我常参加黑客松：',
              { text: 'Ree-See.it', href: 'https://devpost.com/software/ree-see-it' },
              ' 在 HackUMass XI 获奖，',
              { text: 'Snapback', href: 'https://devpost.com/software/snapback' },
              ' 是我在 YHack 2026 的作品。更多见',
              { text: '软件工程项目', page: 'swe' },
              '和',
              { text: 'AI/ML 项目', page: 'ai-ml' },
              '。',
            ],
          ],
        },
      ],
    },
  },
}

// Role pages, shareable on their own: /swe and /ai-ml.
// `items[].title` must match a title in `projects`; its link and tech come from there.
// `displayTitle` (optional) replaces the shown heading, e.g. a paper's published title.
export const rolePages = {
  swe: {
    title: { en: 'Software Engineering', zh: '软件工程' },
    intro: {
      en: 'Backend, full-stack and iOS work: APIs that model messy state cleanly, data-heavy React front ends, and complete mobile apps.',
      zh: '后端、全栈与 iOS 开发：把复杂状态整理成清晰的 API，数据密集的 React 前端，以及完整的移动应用。',
    },
    stack: [
      { label: { en: 'Backend', zh: '后端' }, items: 'Python, FastAPI, Express, PostgreSQL, REST APIs, Docker' },
      { label: { en: 'Frontend', zh: '前端' }, items: 'React, Vite, Tailwind, Material UI, Chart.js, Supabase' },
      { label: { en: 'Mobile', zh: '移动端' }, items: 'Swift, SwiftUI, UIKit, MapKit, CoreLocation' },
    ],
    items: [
      {
        title: 'Block by Block',
        meta: { en: '2025 · Backend owner', zh: '2025 · 后端负责人' },
        desc: {
          en: 'Owned the server-side API layer for a Minecraft plugin tool, turning player runtime state into responses and queries the frontend and analytics could use directly.',
          zh: '负责 Minecraft 插件工具的服务端 API 层，把玩家运行时状态整理成前端与分析流程可直接使用的接口与查询。',
        },
      },
      {
        title: 'Snapback',
        meta: { en: '2026 · YHack', zh: '2026 · YHack' },
        desc: {
          en: 'A relative-value terminal for prediction markets. It infers market structure from unstructured titles, ranks pricing dislocations and plots them against no-arbitrage envelopes.',
          zh: '面向预测市场的相对价值终端：从不规整的标题中推断市场结构，对定价偏离排序，并画出无套利边界。',
        },
      },
      {
        title: 'Ree-See.it',
        meta: { en: '2023 · HackUMass XI winner', zh: '2023 · HackUMass XI 获奖' },
        desc: {
          en: 'Award-winning iOS app that scans receipts and extracts structured data. I owned the full mobile UI and its integration with the OCR backend.',
          zh: '获奖 iOS 应用，扫描票据并提取结构化数据。我负责完整的移动端界面以及与 OCR 后端的联调。',
        },
      },
      {
        title: 'BookEZ',
        meta: { en: '2024 · Full-stack', zh: '2024 · 全栈' },
        desc: {
          en: 'Booking platform for nail salons: authentication, salon and technician selection, appointment booking and per-user booking management.',
          zh: '美甲沙龙预约平台：登录鉴权、门店与技师选择、预约下单和个人预约管理。',
        },
      },
      {
        title: 'HobbyHub',
        meta: { en: '2024 · Web app', zh: '2024 · Web 应用' },
        desc: {
          en: 'Community posting app with a home feed, sorting, search, comments, upvotes, and editing or deleting posts.',
          zh: '社区发帖应用，支持首页 feed、排序、搜索、评论、点赞，以及编辑和删除帖子。',
        },
      },
    ],
    also: ['Bolt Bucket', 'Virtual Community Space', 'Crewmate', 'BeReal Clone', 'Flixster'],
    footer: {
      heading: { en: 'Experience', zh: '工作经历' },
      title: { en: 'Tech Fellow, CodePath', zh: '技术助教，CodePath' },
      date: '2024–2025',
      body: {
        en: 'Supported live classes of 150+ students and reviewed their code toward independent debugging. Nominated “Best Tech Fellow”.',
        zh: '在 150+ 人的线上课中实时答疑，并通过代码审查引导学生独立排查问题。曾获「最佳技术助教」提名。',
      },
    },
  },
  'ai-ml': {
    title: { en: 'AI / ML Engineering', zh: 'AI / ML 工程' },
    intro: {
      en: 'LLM serving, evaluation and training-data experiments. I like deciding in advance what result would count, then building the pipeline that measures it.',
      zh: '大模型推理服务、评测与训练数据实验。我习惯先定好什么结果才算数，再搭建测量它的管线。',
    },
    stack: [
      { label: { en: 'Serving & data', zh: '推理与数据' }, items: 'vLLM, Ray Data, A100 GPUs, Python' },
      { label: { en: 'Models', zh: '模型' }, items: 'Llama 3.1, Qwen3, MedGemma, OpenAI API' },
      {
        label: { en: 'Evaluation', zh: '评测' },
        items: { en: 'LM judges, human grading, pre-registered experiments, retrieval', zh: 'LM 评审、人工评分、预注册实验、检索' },
      },
    ],
    items: [
      {
        title: 'LLM Inference Benchmark',
        meta: { en: '2026', zh: '2026' },
        desc: {
          en: 'Measured how fast an open LLM answers as more users arrive, against a speed target declared up front.',
          zh: '在事先定好的速度标准下，测量开源大模型在用户增多时的响应速度。',
        },
        impact: {
          en: 'Routing each conversation back to the server that already caches it made first replies 1.77× faster; reusing processed text, up to 4.6× faster.',
          zh: '把每段对话送回已缓存它的服务器，首个回复快 1.77 倍；复用已处理过的文本，最多快 4.6 倍。',
        },
      },
      {
        title: 'AI Character Dialogue Data',
        meta: { en: '2026', zh: '2026' },
        desc: {
          en: 'Fifty original characters with their own voices and refusals; 11,959 AI-written conversations generated on one GPU; a small model trained nine times on unfiltered, AI-graded and human-mixed data, then tested on unseen characters.',
          zh: '50 个原创角色，各有说话方式和拒绝规则；在一张 GPU 上生成 11,959 段对话；用未筛选、AI 评分器筛选、掺入真人对话三种数据把一个小模型训练了 9 次，再在没见过的角色上测试。',
        },
        impact: {
          en: 'Filtering made no measurable difference, and 340 hand-graded replies showed the AI grader rejected more than half of the good ones — too strict to trust.',
          zh: '筛选没有带来可测出的差别；340 条人工评分显示，评分器把一半以上合格的回复判为不合格，过严而不可靠。',
        },
      },
      {
        title: 'Patient Education System',
        displayTitle: 'Rethinking Patient Education as Multi-turn Multi-modal Interaction',
        meta: { en: '2026 · EACL 2027 Findings', zh: '2026 · EACL 2027 Findings' },
        desc: {
          en: 'Recasts radiology patient education as a multi-turn, multi-modal conversation between a doctor agent and a simulated patient, with visuals drawn on request.',
          zh: '把放射影像的患者教育重新定义为医生 Agent 与模拟患者之间的多轮、多模态对话，并可按需生成示意图。',
        },
        impact: {
          en: 'Accepted to Findings of EACL 2027. I built the LM-judge evaluation pipeline that compared outputs across several models.',
          zh: '论文已被 EACL 2027 Findings 接收。我搭建了 LM-judge 评测管线，用统一流程比较多个模型的输出。',
        },
      },
      {
        title: 'Robustness of Retrieval Models',
        meta: { en: '2025', zh: '2025' },
        desc: {
          en: 'Biomedical retrieval robustness experiments: dataset selection, PMC-Treatment sampling and hard-negative construction.',
          zh: '生物医学检索鲁棒性实验：数据集筛选、PMC-Treatment 采样与 hard negative 构造。',
        },
      },
    ],
    also: [],
    footer: {
      heading: { en: 'Research', zh: '研究经历' },
      title: { en: 'Research Fellow, UMass Boston AI Lab', zh: '研究员，UMass Boston 人工智能实验室' },
      date: '2024–2026',
      body: {
        en: 'Worked with my advisor on research direction and experiment design; owned literature review, data preprocessing and reusable Python experiment pipelines. Final project: a pre-registered study of whether sentence structure helps a frozen hallucination detector.',
        zh: '与导师共同探讨研究方向与实验设计，负责文献调研、数据预处理以及可复用的 Python 实验管线。收尾项目：一项预注册研究，检验句法结构能否帮助一个冻结的幻觉检测模型。',
      },
    },
  },
}

export const experiences = [
  {
    company: 'CodePath',
    role: { en: 'Tech Fellow', zh: '技术助教' },
    date: { en: 'Jul 2024 – Aug 2025', zh: '2024 年 7 月 – 2025 年 8 月' },
    location: 'Remote',
    summary: {
      en: 'Supported live online classes of 150+ students with real-time Q&A, led 5–6 breakout groups through lab work, and reviewed code toward independent debugging.',
      zh: '在 150+ 人的线上课中实时解答学生问题，实验环节平均带 5–6 个小组完成练习，并通过代码审查引导学生独立排查问题。',
    },
    highlights: ['150+ students', 'Led 5–6 breakout groups', 'Nominated “Best Tech Fellow”'],
  },
  {
    company: 'UMass Boston · Artificial Intelligence Lab',
    role: { en: 'Research Fellow', zh: '研究员' },
    date: { en: 'Jan 2024 – Sep 2026', zh: '2024 年 1 月 – 2026 年 9 月' },
    location: { en: 'Boston, MA', zh: '波士顿，MA' },
    summary: {
      en: 'Worked with the advisor on research direction and experiment design; owned literature review, data analysis and preprocessing, and reusable Python experiment pipelines. Final project: a pre-registered study of whether sentence structure helps a frozen hallucination detector.',
      zh: '与导师共同探讨研究方向与实验设计，负责文献调研、研究数据的分析与预处理，以及可复用的 Python 实验管线。收尾项目：一项预注册研究，检验句法结构能否帮助一个冻结的幻觉检测模型。',
    },
    highlights: ['Pre-registered experiments', 'Hallucination detection', 'Experiment pipelines'],
  },
  // {
  //   company: 'HackUMass',
  //   role: { en: 'iOS Developer', zh: 'iOS 开发者' },
  //   date: { en: 'Nov 2023', zh: '2023 年 11 月' },
  //   location: 'Amherst, MA',
  //   summary: {
  //     en: 'Built the full iOS UI for Ree-See.it and integrated the app with OCR and backend services. 🏆 Best Mobile Hack.',
  //     zh: '负责 Ree-See.it 的完整 iOS 界面开发，并完成 OCR 与后端服务联调。🏆 最佳移动端项目奖。',
  //   },
  //   highlights: ['Swift + SwiftUI', 'OCR pipeline', 'Docker + OpenAI API'],
  // },
]

export const education = [
  {
    school: { en: 'University of Massachusetts Amherst', zh: '麻省大学阿默斯特分校' },
    degree: { en: 'MS, Computer Science', zh: '计算机科学硕士' },
    date: { en: '2025 — 2026', zh: '2025 年 — 2026 年' },
  },
  {
    school: { en: 'University of Massachusetts Boston', zh: '麻省大学波士顿分校' },
    degree: { en: 'BS, Computer Science', zh: '计算机科学学士' },
    date: { en: '2019 — 2024', zh: '2019 年 — 2024 年' },
  },
]

export const projects = [
  {
    title: 'AI Character Dialogue Data',
    cat: 'ML',
    tech: ['vLLM', 'Ray Data', 'Llama 3.1', 'Qwen3', 'Python'],
    desc: {
      en: 'Fifty original characters with their own voices, limits and refusals; 11,959 AI-written conversations generated on one GPU; a small model trained nine times on unfiltered, AI-graded and human-mixed data, then tested on unseen characters. Planned in advance: filtering made no measurable difference, and 340 hand-graded replies showed the AI grader was too strict to trust.',
      zh: '50 个原创角色，各有说话方式、边界和拒绝规则；在一张 GPU 上生成 11,959 段对话；用未筛选、AI 评分器筛选、掺入真人对话三种数据把一个小模型训练了 9 次，再在没见过的角色上测试。实验方案事先定好：筛选没有带来可测出的差别，340 条人工评分显示评分器过严、不可靠。',
    },
    year: 2026,
  },
  {
    title: 'LLM Inference Benchmark',
    cat: 'ML',
    tech: ['vLLM', 'Llama 3.1', 'A100', 'Python'],
    desc: {
      en: 'Measured how fast an open LLM answers as more users arrive, against a declared speed target. Sending each conversation back to the server that already holds it made first replies 1.77× faster; reusing processed text made them up to 4.6× faster.',
      zh: '在事先定好的速度标准下，测量开源大模型在用户增多时的响应速度。把每段对话送回已经缓存它的服务器，首个回复快 1.77 倍；复用已处理过的文本，最多快 4.6 倍。',
    },
    featured: true,
    year: 2026,
  },
  {
    title: 'Patient Education System',
    cat: 'ML',
    tech: ['Python', 'OpenAI API', 'MedGemma', 'LLM Judges'],
    desc: {
      en: 'Built and evaluated a dual-agent patient-education workflow for radiology use cases, with unified LM-judge analysis across multiple model outputs.',
      zh: '围绕放射影像患者教育场景构建并评测双 Agent workflow，使用统一 LM-judge 流程比较多种模型输出。',
    },
    link: 'https://arxiv.org/abs/2604.14656',
    featured: true,
    year: 2026,
  },
  {
    title: 'Block by Block',
    cat: 'Web',
    tech: ['FastAPI', 'PostgreSQL', 'Python', 'REST APIs'],
    desc: {
      en: 'Owned the server-side API layer for a Minecraft plugin tool, modelling player runtime state into responses and queries the frontend and analytics could consume directly.',
      zh: '负责 Minecraft 插件工具的服务端 API 层，把玩家运行时状态整理成前端与分析流程可直接消费的接口结构与查询方式。',
    },
    link: 'https://tlarkusdmdikg68r.usttp.larksuite.com/file/F5uubQTJGoyxmbxrEGXuwoyttNg?from=from_copylink',
    year: 2025,
  },
  {
    title: 'Snapback',
    cat: 'Web',
    tech: ['React', 'Chart.js', 'Tailwind', 'Auth0', 'Netlify'],
    desc: {
      en: 'YHack 2026 relative-value terminal for prediction markets: infers market structure from unstructured titles, ranks pricing dislocations, and plots them against no-arbitrage envelopes.',
      zh: 'YHack 2026 参赛作品，面向预测市场的相对价值终端：从不规整的标题中推断市场结构，计算并排序定价偏离，并把无套利约束画成曲线与边界图。',
    },
    link: 'https://devpost.com/software/snapback',
    featured: true,
    year: 2026,
  },
  {
    title: 'Robustness of Retrieval Models',
    cat: 'ML',
    tech: ['Python', 'Retrieval', 'R2MED', 'Experiment Design'],
    desc: {
      en: 'Supported biomedical retrieval robustness experiments through dataset selection, PMC-Treatment sampling, and hard-negative construction.',
      zh: '围绕生物医学检索鲁棒性实验，负责数据集筛选、PMC-Treatment 采样与 hard negative 构造。',
    },
    link: 'https://tlarkusdmdikg68r.usttp.larksuite.com/file/VLdybFrzQo1k95xbUGduTV32t0d?from=from_copylink',
    year: 2025,
  },
  {
    title: 'Ree-See.it',
    cat: 'Swift',
    tech: ['Swift', 'SwiftUI', 'OCR', 'OpenAI API', 'Docker'],
    desc: {
      en: 'HackUMass XI award-winning iOS app for receipt scanning and structured extraction, with full mobile UI ownership and backend integration.',
      zh: 'HackUMass XI 获奖 iOS 应用，完成票据扫描与结构化提取，负责完整移动端界面与后端联调。',
    },
    link: 'https://devpost.com/software/ree-see-it',
    featured: true,
    year: 2023,
  },
  {
    title: 'BookEZ',
    cat: 'Web',
    tech: ['React', 'Material UI', 'Express', 'PostgreSQL', 'Railway'],
    desc: {
      en: 'Full-stack nail salon booking platform with authentication, salon and technician selection, appointment booking, and profile-based booking management.',
      zh: '面向美甲沙龙的全栈预约平台，包含登录鉴权、门店与技师选择、预约下单和个人预约管理。',
    },
    link: 'https://github.com/Web103-BookEZ/web103_finalproject',
    year: 2024,
  },
  {
    title: 'HobbyHub',
    cat: 'Web',
    tech: ['React', 'Supabase', 'Tailwind', 'Vite'],
    desc: {
      en: 'Community posting app with a home feed, sorting, search, comments, upvotes, and post editing or deletion.',
      zh: '社区发帖应用，支持首页 feed、排序、搜索、评论、点赞，以及帖子编辑和删除。',
    },
    link: 'https://github.com/TaoLyn838/Web102-spring/tree/main/Projects/HobbyHub',
    year: 2024,
  },
  {
    title: 'Bolt Bucket',
    cat: 'Web',
    tech: ['React', 'PostgreSQL', 'React Router', 'Vite'],
    desc: {
      en: 'Car customization app with live configuration updates, saved builds, pricing, validation, and edit or delete flows.',
      zh: '汽车定制应用，支持实时配置更新、价格计算、保存方案，以及编辑和删除流程。',
    },
    link: 'https://github.com/TaoLyn838/WEB103/tree/main/Unit4/diy_delight',
    year: 2024,
  },
  {
    title: 'Virtual Community Space',
    cat: 'Web',
    tech: ['React', 'Express', 'PostgreSQL', 'React Router'],
    desc: {
      en: 'Database-backed event explorer that lets users browse community events by location through dedicated route pages.',
      zh: '基于数据库的社区活动浏览应用，用户可以按地点查看活动，并进入对应的独立页面。',
    },
    link: 'https://github.com/TaoLyn838/WEB103/tree/main/Unit3/unitygrid_plaza',
    year: 2024,
  },
  {
    title: 'Crewmate',
    cat: 'Web',
    tech: ['React', 'Supabase', 'Tailwind', 'Vite'],
    desc: {
      en: 'Create, update, and manage custom Among Us crewmates with constrained attributes, summary stats, and detail pages.',
      zh: '自定义并管理 Among Us crewmate，包含属性约束、统计信息和详情页。',
    },
    link: 'https://github.com/TaoLyn838/Web102-spring/tree/main/Projects/Crewmate',
    year: 2024,
  },
  {
    title: 'BeReal Clone',
    cat: 'Swift',
    tech: ['Swift', 'UIKit', 'ParseSwift', 'CoreLocation'],
    desc: {
      en: 'BeReal-style iOS app with auth, persistent sessions, photo posting, feed refresh, camera capture, and post-gated viewing.',
      zh: '仿 BeReal 的 iOS 应用，包含登录鉴权、会话持久化、拍照发帖、feed 刷新和发帖后可见机制。',
    },
    link: 'https://github.com/TaoLyn838/IOS102/tree/main/BeRealClone',
    year: 2023,
  },
  {
    title: 'Flixster',
    cat: 'Swift',
    tech: ['Swift', 'UIKit', 'TMDB API', 'URLSession'],
    desc: {
      en: 'Movie browsing app with TMDB-backed networking, table and collection views, tab navigation, and detail screens.',
      zh: '基于 TMDB API 的电影浏览应用，包含网络请求、列表与网格视图、Tab 导航和详情页。',
    },
    link: 'https://github.com/TaoLyn838/IOS102/tree/main/Flixster',
    year: 2023,
  },
  {
    title: 'Photo Scavenger Hunt',
    cat: 'Swift',
    tech: ['Swift', 'UIKit', 'MapKit'],
    desc: {
      en: 'Task-based photo scavenger app that tracks completion state and shows where captured photos were taken on a map.',
      zh: '任务式拍照 scavenger 应用，记录完成状态，并在地图上展示照片拍摄位置。',
    },
    link: 'https://github.com/TaoLyn838/IOS102/tree/main/PhotoScavengerHunt',
    year: 2023,
  },
  {
    title: 'Flashcards',
    cat: 'Swift',
    tech: ['Swift', 'UIKit'],
    desc: {
      en: 'Flashcard study app with card flipping, multiple-choice review, create and edit flows, persistence, and simple animations.',
      zh: '抽认卡学习应用，支持翻卡、多项选择、自定义创建和编辑、数据持久化以及基础动画。',
    },
    link: 'https://github.com/TaoLyn838/Flashcards',
    year: 2023,
  },
]

export const skills = {
  languages: ['Python', 'Swift', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'C'],
  frameworks: ['PyTorch', 'FastAPI', 'Node.js', 'Express', 'React', 'SwiftUI', 'UIKit'],
  tools: ['OpenAI API', 'Docker', 'PostgreSQL', 'Git', 'VLMs', 'GNN', 'Xcode'],
}

export const links = {
  github: 'https://github.com/TaoLyn838',
  linkedin: 'https://linkedin.com/in/ctlin001',
  email: 'chengtaolinctl@gmail.com',
  resume: {
    en: `${import.meta.env.BASE_URL}resume/resume_en.pdf`,
    zh: `${import.meta.env.BASE_URL}resume/resume_zh.pdf`,
  },
}

export function t(val, lang) {
  if (val == null) return ''
  if (typeof val === 'string') return val
  return val[lang] ?? val.en ?? ''
}
