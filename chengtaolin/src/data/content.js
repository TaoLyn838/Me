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
    nav: { home: 'Home', about: 'About', swe: 'SWE', aiml: 'AI/ML', resume: 'Resume' },
    location: 'Boston, MA',
    email: 'Email',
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
        ['Hi, I’m ', { text: 'Chengtao', strong: true }, ', a software engineer and AI/ML researcher based in Boston.'],
        [
          'I built my software engineering foundation during my CS undergrad at ',
          { text: 'UMass Boston', strong: true },
          '—developing backend, full-stack, and iOS apps—while spending over two years on NLP research in the UMass Boston AI Lab and mentoring 150+ students as a ',
          { text: 'CodePath Tech Fellow', strong: true },
          '. I recently completed my ',
          { text: 'MS in Computer Science at UMass Amherst', strong: true },
          ' focusing on Data Science, where I designed the LLM-as-a-Judge evaluation pipeline for a paper accepted to ',
          { text: 'Findings of EACL 2027', strong: true },
          '.',
        ],
        [
          'I’m currently looking for full-time ',
          { text: 'SWE', strong: true },
          ' or ',
          { text: 'AI/ML', strong: true },
          ' roles, and I’m open to in-person, hybrid, or remote opportunities. You can explore my work in ',
          { text: 'SWE', page: 'swe' },
          ' and ',
          { text: 'AI/ML', page: 'ai-ml' },
          ', or read more about my background in ',
          { text: 'About', page: 'about' },
          '.',
        ],
      ],
    },
    about: {
      title: 'About',
      sections: [
        {
          heading: 'Education',
          paragraphs: [
            [
              { text: 'MS in Computer Science', strong: true },
              ' (Focus: Data Science), University of Massachusetts Amherst (2025–2026)',
              { br: true },
              'Coursework: Statistics, Information Retrieval, Reinforcement Learning, Generative AI.',
            ],
            [{ text: 'BS in Computer Science', strong: true }, ', University of Massachusetts Boston (2019–2024)'],
          ],
        },
        {
          heading: 'Research',
          paragraphs: [
            [
              'At ',
              { text: 'UMass Amherst', strong: true },
              ', I collaborated with PhD students on research experiments and designed the LLM-as-a-Judge evaluation pipeline and prompts for ',
              { text: 'Rethinking Patient Education as Multi-turn Multi-modal Interaction', href: 'https://arxiv.org/abs/2604.14656', em: true },
              ', which benchmarked 13 vision-language models and was accepted to ',
              { text: 'Findings of EACL 2027', strong: true },
              '.',
            ],
            [
              'Previously, I spent over two years (2024–2026) as a Research Fellow at the ',
              { text: 'UMass Boston Artificial Intelligence Lab', strong: true },
              ' working with my advisor on NLP research. I handled data preprocessing (PyTorch pipelines for PubMed, WikiText, and BabyLM), turned research ideas into working experimental code (prototyping GNN/CNN models and running a pre-registered study on sentence structure for hallucination detection), and regularly analyzed results with my advisor to iterate on our approach.',
            ],
          ],
        },
        {
          heading: 'Teaching & Building',
          paragraphs: [
            [
              'At ',
              { text: 'CodePath', strong: true },
              ' (2024–2025), I served as a Tech Fellow for Technical Interview Prep, a Python data structures and algorithms course with live classes of 150+ students. Each week, I led 5–6 breakout groups through live problem-solving and debugging, and was nominated ',
              { text: '“Best Tech Fellow”', em: true },
              '.',
            ],
            [
              'Outside of formal research and coursework, I enjoy shipping products quickly at hackathons—including ',
              { text: 'Ree-See.it', href: 'https://devpost.com/software/ree-see-it' },
              ' (HackUMass XI winner) and ',
              { text: 'Snapback', href: 'https://devpost.com/software/snapback' },
              ' (YHack 2026 finalist).',
            ],
          ],
        },
        {
          heading: 'Now',
          paragraphs: [
            ['In my free time, I enjoy exploring applied AI and agent systems—especially how to engineer the right tooling around an LLM rather than relying on prompts alone.'],
            [
              'Right now, I’m focused on two hands-on projects: building LLM data-preprocessing pipelines while diving deeper into serving frameworks like ',
              { text: 'SGLang', strong: true },
              ', and developing an ',
              { text: 'AI NPC community', strong: true },
              ' sandbox. By pairing a deterministic world simulation with an LLM, I’ve seen embedding-based retrieval noticeably improve dialogue quality, and I’m currently tackling harder memory challenges—such as enforcing knowledge boundaries and getting characters to reliably update their beliefs when corrected.',
            ],
          ],
        },
      ],
    },
  },
  zh: {
    name: '林程涛',
    tagline: 'AI 与软件工程师',
    nav: { home: '首页', about: '关于', swe: '软件工程', aiml: 'AI/ML', resume: '简历' },
    location: '波士顿，MA',
    email: '邮箱',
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
        ['你好，我是', { text: '林程涛', strong: true }, '，一名常驻波士顿的软件工程师和 AI/ML 研究者。'],
        [
          '我在 ',
          { text: 'UMass Boston', strong: true },
          ' 读计算机本科期间打下了软件工程基础，开发过后端、全栈和 iOS 应用；同时在 UMass Boston 人工智能实验室做了两年多的 NLP 研究，并作为 ',
          { text: 'CodePath 技术助教', strong: true },
          '辅导过 150+ 名学生。我最近在 ',
          { text: 'UMass Amherst 完成了计算机科学硕士学位', strong: true },
          '（方向为数据科学），期间为一篇被 ',
          { text: 'EACL 2027 Findings', strong: true },
          ' 接收的论文设计了 LLM-as-a-Judge 评测管线。',
        ],
        [
          '我正在寻找',
          { text: '软件工程', strong: true },
          '或 ',
          { text: 'AI/ML', strong: true },
          ' 方向的全职岗位，线下、混合或远程均可。欢迎浏览我的',
          { text: '软件工程', page: 'swe' },
          '和 ',
          { text: 'AI/ML', page: 'ai-ml' },
          ' 作品，或在',
          { text: '关于', page: 'about' },
          '页了解更多背景。',
        ],
      ],
    },
    about: {
      title: '关于',
      sections: [
        {
          heading: '教育背景',
          paragraphs: [
            [
              { text: '计算机科学硕士', strong: true },
              '（方向：数据科学），UMass Amherst（2025–2026）',
              { br: true },
              '课程：统计学、信息检索、强化学习、生成式 AI。',
            ],
            [{ text: '计算机科学学士', strong: true }, '，UMass Boston（2019–2024）'],
          ],
        },
        {
          heading: '研究经历',
          paragraphs: [
            [
              '在 ',
              { text: 'UMass Amherst', strong: true },
              '，我与博士生合作开展研究实验，并为论文',
              { text: '《Rethinking Patient Education as Multi-turn Multi-modal Interaction》', href: 'https://arxiv.org/abs/2604.14656', em: true },
              '设计了 LLM-as-a-Judge 评测管线和评测提示词，对 13 个视觉语言模型做了基准评测；该论文已被 ',
              { text: 'EACL 2027 Findings', strong: true },
              ' 接收。',
            ],
            [
              '此前，我在 ',
              { text: 'UMass Boston 人工智能实验室', strong: true },
              '担任研究员两年多（2024–2026），与导师一起做 NLP 研究：负责数据预处理（为 PubMed、WikiText 和 BabyLM 搭建 PyTorch 管线），把研究想法落地成可运行的实验代码（实现 GNN/CNN 模型原型，并完成一项关于句法结构与幻觉检测的预注册研究），并定期与导师一起分析结果、迭代研究方法。',
            ],
          ],
        },
        {
          heading: '教学与实践',
          paragraphs: [
            [
              '2024 至 2025 年，我在 ',
              { text: 'CodePath', strong: true },
              ' 的技术面试准备课（Python 数据结构与算法）担任技术助教，线上课每次有 150+ 名学生。每周我带 5–6 个小组现场解题和调试，曾获',
              { text: '「最佳技术助教」', em: true },
              '提名。',
            ],
            [
              '在正式的研究和课程之外，我喜欢在黑客松上快速做出产品，比如 ',
              { text: 'Ree-See.it', href: 'https://devpost.com/software/ree-see-it' },
              '（HackUMass XI 获奖）和 ',
              { text: 'Snapback', href: 'https://devpost.com/software/snapback' },
              '（YHack 2026 入围决赛）。',
            ],
          ],
        },
        {
          heading: '近况',
          paragraphs: [
            ['业余时间，我喜欢研究应用 AI 和 Agent 系统，尤其是怎样围绕大模型搭建合适的工具链，而不是只依赖提示词。'],
            [
              '目前我专注于两个动手项目：一是搭建大模型数据预处理管线，同时深入学习 ',
              { text: 'SGLang', strong: true },
              ' 等推理服务框架；二是开发一个 ',
              { text: 'AI NPC 社区', strong: true },
              '沙盒。把确定性的世界模拟与大模型结合后，我发现基于向量嵌入的检索明显提升了对话质量；现在我在攻克更难的记忆问题，比如守住角色的知识边界，以及让角色在被纠正后可靠地更新自己的认知。',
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
      { label: { en: 'Backend', zh: '后端' }, items: 'Python, FastAPI, Pydantic, Express, PostgreSQL, REST APIs, Docker' },
      { label: { en: 'Frontend', zh: '前端' }, items: 'React, Vite, Tailwind, Material UI, Chart.js, Supabase' },
      { label: { en: 'Mobile', zh: '移动端' }, items: 'Swift, SwiftUI, UIKit, Vision, PDFKit, MapKit' },
    ],
    items: [
      {
        title: 'Block by Block',
        meta: { en: '2025 · Backend owner', zh: '2025 · 后端负责人' },
        desc: {
          en: 'Owned the FastAPI backend for a graduate team’s Minecraft server-analytics tool: REST endpoints over PostgreSQL, with Pydantic request and response models agreed with the database and frontend teammates.',
          zh: '研究生团队项目，Minecraft 服务器数据分析工具。我负责 FastAPI 后端：基于 PostgreSQL 的 REST 接口，用 Pydantic 定义请求与响应模型，并与数据库、前端同学对齐接口约定。',
        },
      },
      {
        title: 'PureScan',
        meta: { en: '2025 · iOS', zh: '2025 · iOS' },
        desc: {
          en: 'On-device document scanner: multi-page capture, image enhancement and PDF export, with Vision edge detection mapped onto the SwiftUI preview.',
          zh: '纯本地的文档扫描应用：多页拍摄、图像增强与 PDF 导出，并把 Vision 检测到的文档边缘映射到 SwiftUI 预览上。',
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
        en: 'Technical Interview Prep (Python data structures and algorithms): supported live classes of 150+ students and led 5–6 breakout groups a week, reading each student’s code before giving targeted hints. Nominated “Best Tech Fellow”.',
        zh: '技术面试准备课（Python 数据结构与算法）：在 150+ 人的线上课中实时答疑，每周带 5–6 个小组，先读懂学生的代码再给出针对性提示。曾获「最佳技术助教」提名。',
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
      { label: { en: 'Serving & data', zh: '推理与数据' }, items: 'vLLM, SGLang, Ray, MinHash, fastText, Python' },
      { label: { en: 'Models', zh: '模型' }, items: 'PyTorch, LoRA, Llama 3.1, Qwen, InternVL, MedGemma, OpenAI Batch API' },
      {
        label: { en: 'Evaluation', zh: '评测' },
        items: { en: 'LM judges, human grading, pre-registered experiments, retrieval', zh: 'LM 评审、人工评分、预注册实验、检索' },
      },
    ],
    items: [
      {
        title: 'NPC Dialogue Data Pipeline',
        meta: { en: 'In progress', zh: '进行中' },
        desc: {
          en: 'A parallel Ray pipeline that cleans large Chinese dialogue datasets for NPC fine-tuning: heuristic filters, MinHash near-dedup and benchmark decontamination, a fastText classifier that drops out-of-character replies, and SGLang batch rewriting of chit-chat into persona-consistent data.',
          zh: '基于 Ray 的并行管线，清洗大规模中文对话数据用于 NPC 微调：启发式过滤、MinHash 近重复去重与评测集去污染；用 fastText 分类器剔除出戏回复，再用 SGLang 批量推理把闲聊改写成符合人设的训练数据。',
        },
      },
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
          en: 'Accepted to Findings of EACL 2027. I built the three-stage LLM-as-a-Judge pipeline (data audit, input extraction, resumable OpenAI Batch API runs with cost tracking), wrote the judge prompts, and scored 13 vision-language models across personalization, consultation and imaging tracks.',
          zh: '论文已被 EACL 2027 Findings 接收。我搭建了三阶段 LLM-as-a-Judge 管线（数据审计、输入抽取、可续跑的 OpenAI Batch API 调用与成本统计），撰写评测提示词，并在个性化、问诊和影像三个方向上为 13 个视觉语言模型打分。',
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
        en: 'Built PyTorch NLP preprocessing pipelines for PubMed, WikiText and BabyLM corpora feeding GNN models, implemented CNN prototypes from faculty ideas, and ran controlled, checkpointed experiments with my advisor. Final project: a pre-registered study of whether sentence structure helps a frozen hallucination detector.',
        zh: '为 PubMed、WikiText 和 BabyLM 语料搭建 PyTorch NLP 预处理管线，供 GNN 模型使用；把导师的研究想法实现为 CNN 原型；与导师一起做带 checkpoint 和统一日志的对照实验。收尾项目：一项预注册研究，检验句法结构能否帮助一个冻结的幻觉检测模型。',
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
      en: 'Technical Interview Prep (Python data structures and algorithms): supported live online classes of 150+ students, led 5–6 breakout groups of 4–5 students each week through live problem-solving and debugging, and gave targeted hints after reading each student’s code.',
      zh: '技术面试准备课（Python 数据结构与算法）：在 150+ 人的线上课中实时答疑，每周带 5–6 个小组（每组 4–5 人）现场解题与调试，先读懂学生代码再给出针对性提示。',
    },
    highlights: ['150+ students', 'Led 5–6 breakout groups', 'Nominated “Best Tech Fellow”'],
  },
  {
    company: 'UMass Boston · Artificial Intelligence Lab',
    role: { en: 'Research Fellow', zh: '研究员' },
    date: { en: 'Jan 2024 – Sep 2026', zh: '2024 年 1 月 – 2026 年 9 月' },
    location: { en: 'Boston, MA', zh: '波士顿，MA' },
    summary: {
      en: 'Built PyTorch NLP preprocessing pipelines for PubMed, WikiText and BabyLM corpora feeding GNN models, implemented CNN prototypes, and ran controlled experiments with checkpointing and standardized logging. Final project: a pre-registered study of whether sentence structure helps a frozen hallucination detector.',
      zh: '为 PubMed、WikiText 和 BabyLM 语料搭建 PyTorch NLP 预处理管线供 GNN 模型使用，实现 CNN 原型，并做带 checkpoint 与统一日志的对照实验。收尾项目：一项预注册研究，检验句法结构能否帮助一个冻结的幻觉检测模型。',
    },
    highlights: ['NLP data preprocessing', 'GNN / CNN prototypes', 'Pre-registered experiments'],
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
    date: { en: '2025 — May 2026', zh: '2025 年 — 2026 年 5 月' },
  },
  {
    school: { en: 'University of Massachusetts Boston', zh: '麻省大学波士顿分校' },
    degree: { en: 'BS, Computer Science', zh: '计算机科学学士' },
    date: { en: '2019 — 2024', zh: '2019 年 — 2024 年' },
  },
]

export const projects = [
  {
    title: 'NPC Dialogue Data Pipeline',
    cat: 'ML',
    tech: ['Python', 'Ray', 'MinHash', 'fastText', 'SGLang'],
    desc: {
      en: 'In progress: a parallel Ray pipeline that cleans large Chinese dialogue datasets for NPC fine-tuning with heuristic filters, MinHash near-dedup, benchmark decontamination, a fastText out-of-character filter and SGLang rewriting into persona-consistent data.',
      zh: '进行中：基于 Ray 的并行管线，清洗大规模中文对话数据用于 NPC 微调，包括启发式过滤、MinHash 近重复去重、评测集去污染、fastText 出戏过滤，以及用 SGLang 改写为符合人设的数据。',
    },
    year: 2026,
  },
  {
    title: 'AI Character Dialogue Data',
    cat: 'ML',
    tech: ['vLLM', 'Ray Data', 'Llama 3.1', 'Qwen2.5 LoRA', 'Python'],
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
    tech: ['Python', 'OpenAI Batch API', 'LLM-as-a-Judge', 'VLMs'],
    desc: {
      en: 'Three-stage LLM-as-a-Judge evaluation pipeline (data audit, input extraction, resumable OpenAI Batch API runs with token and cost tracking) scoring 13 vision-language models from the InternVL3.5, MedGemma, Qwen3-VL and GPT-5 families. Findings of EACL 2027.',
      zh: '三阶段 LLM-as-a-Judge 评测管线（数据审计、输入抽取、可续跑的 OpenAI Batch API 调用及 token 与成本统计），评测 InternVL3.5、MedGemma、Qwen3-VL 与 GPT-5 系列共 13 个视觉语言模型。EACL 2027 Findings。',
    },
    link: 'https://arxiv.org/abs/2604.14656',
    featured: true,
    year: 2026,
  },
  {
    title: 'Block by Block',
    cat: 'Web',
    tech: ['Python', 'FastAPI', 'Pydantic', 'PostgreSQL'],
    desc: {
      en: 'Graduate team project: the FastAPI backend of a Minecraft server-analytics tool, with REST endpoints over PostgreSQL and Pydantic request and response models aligned with the database schema.',
      zh: '研究生团队项目：Minecraft 服务器数据分析工具的 FastAPI 后端，基于 PostgreSQL 的 REST 接口，用 Pydantic 定义与数据库结构一致的请求和响应模型。',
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
    title: 'PureScan',
    cat: 'Swift',
    tech: ['Swift', 'SwiftUI', 'VisionKit', 'Vision', 'PDFKit'],
    desc: {
      en: 'On-device scan-to-PDF iOS app: VisionKit multi-page capture, Core Image enhancement, PDFKit preview and export, and Vision document-edge detection overlaid on an aspect-fit SwiftUI canvas.',
      zh: '纯本地扫描转 PDF 的 iOS 应用：VisionKit 多页拍摄、Core Image 图像增强、PDFKit 预览与导出，并把 Vision 检测到的文档边缘叠加到等比缩放的 SwiftUI 画布上。',
    },
    year: 2025,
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
  languages: ['Python', 'SQL', 'Swift', 'Java', 'C', 'JavaScript', 'TypeScript'],
  aiml: ['PyTorch', 'SGLang', 'Ray', 'LoRA', 'fastText', 'OpenAI Batch API', 'LLM-as-a-Judge', 'Data Preprocessing'],
  frameworks: ['FastAPI', 'Pydantic', 'PostgreSQL', 'REST APIs', 'SwiftUI', 'React'],
  tools: ['Docker', 'Git', 'Linux'],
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
