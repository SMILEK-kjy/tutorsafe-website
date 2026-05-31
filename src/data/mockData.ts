import type { Article, MessageThread, Post, PriceItem, TeacherProfile } from "../types";

export const stats = [
  { value: "多城市", label: "家教需求与价格样例" },
  { value: "多身份", label: "家长、大学生家教、独立教师资料" },
  { value: "多场景", label: "试课、报价、反馈与沟通内容" },
  { value: "持续完善", label: "前期沟通记录与收藏链路" }
];

export const mockPosts: Post[] = [
  {
    id: "post-nanchang-math",
    title: "【南昌】初二数学家教需求：预算 80-110 元/小时，想先确认试课安排",
    authorName: "南昌家长A",
    role: "家长",
    type: "家教需求",
    city: "南昌",
    school: "南昌大学",
    subject: "数学",
    grade: "初二",
    hourlyRate: "80元/小时",
    settlement: "课后结算",
    trialLesson: "需要试课",
    trialPaid: "试课收费",
    location: "学生家附近",
    frequency: "每周2次",
    goal: "补基础与同步巩固",
    studentLevel: "基础中等，计算容易出错",
    specialRequirements: "希望先确认试课范围和作业量",
    detail: "第一次接家教，对南昌大学周边初中数学价格不太确定，想听听大家的沟通经验。",
    infoTag: "价格待确认",
    completeness: 86,
    commentsCount: 12,
    favoritesCount: 18,
    createdAt: "2026-05-16"
  },
  {
    id: "post-hangzhou-trial",
    title: "【杭州】初一英语家教需求：希望先沟通阅读和语法基础",
    authorName: "杭州家长B",
    role: "家长",
    type: "家教需求",
    city: "杭州",
    school: "浙江大学",
    subject: "英语",
    grade: "初一",
    hourlyRate: "120元/小时",
    settlement: "按次结算",
    trialLesson: "需要试课",
    trialPaid: "试课收费待沟通",
    location: "图书馆附近",
    frequency: "每周1-2次",
    goal: "提升阅读理解和语法基础",
    studentLevel: "单词量偏弱",
    specialRequirements: "希望了解家长期望与教材版本",
    detail: "家长说想先试课，但没有说明试课时长和是否收费，想知道通常要先问清楚哪些细节。",
    infoTag: "试课信息待补充",
    completeness: 82,
    commentsCount: 21,
    favoritesCount: 31,
    createdAt: "2026-05-12"
  },
  {
    id: "post-shanghai-price",
    title: "【上海】高中数学家教报价200元/小时正常吗？",
    authorName: "海盐纸条",
    role: "家长",
    type: "价格咨询",
    city: "上海",
    school: "复旦大学",
    subject: "数学",
    grade: "高一",
    hourlyRate: "200元/小时",
    settlement: "月结",
    trialLesson: "可安排试课",
    trialPaid: "试课收费",
    location: "线上或到家",
    frequency: "每周2次",
    goal: "函数和解析几何查漏补缺",
    studentLevel: "校内成绩波动较大",
    specialRequirements: "希望老师能复盘每次课内容",
    detail: "看了几位同学的报价，区间差别比较大，想参考复旦周边高中数学的大致行情。",
    infoTag: "信息较完整",
    completeness: 92,
    commentsCount: 18,
    favoritesCount: 26,
    createdAt: "2026-05-08"
  },
  {
    id: "post-guangzhou-demand",
    title: "【广州】初三物理家教需求：中考前查漏补缺",
    authorName: "广州家长C",
    role: "家长",
    type: "家教需求",
    city: "广州",
    school: "中山大学",
    subject: "物理",
    grade: "初三",
    hourlyRate: "110元/小时",
    settlement: "按次结算",
    trialLesson: "暂未说明",
    trialPaid: "暂未说明",
    location: "地铁沿线",
    frequency: "每周2次",
    goal: "中考前查漏补缺",
    studentLevel: "只说基础一般",
    specialRequirements: "需求细节待补充",
    detail: "家长只说想提一提物理，没有说明当前分数、教材版本和薄弱章节，想问问怎么进一步沟通。",
    infoTag: "需求描述待完善",
    completeness: 71,
    commentsCount: 9,
    favoritesCount: 15,
    createdAt: "2026-05-06"
  },
  {
    id: "post-wuhan-template",
    title: "【武汉】家长发布初中数学需求时应该写哪些信息？",
    authorName: "江城便签",
    role: "家长",
    type: "模板求助",
    city: "武汉",
    school: "武汉大学",
    subject: "数学",
    grade: "初一",
    hourlyRate: "90元/小时",
    settlement: "课后结算",
    trialLesson: "想先试课",
    trialPaid: "待沟通",
    location: "学校周边",
    frequency: "每周1次",
    goal: "适应初中数学节奏",
    studentLevel: "小学基础较好，应用题不稳定",
    specialRequirements: "希望老师耐心梳理错题",
    detail: "准备写一份需求说明，想让信息完整一些，避免来回补充。",
    infoTag: "信息待补充",
    completeness: 78,
    commentsCount: 7,
    favoritesCount: 11,
    createdAt: "2026-04-28"
  },
  {
    id: "post-chengdu-feedback",
    title: "【成都】小学英语家教需求：希望有简短课后反馈",
    authorName: "成都家长D",
    role: "家长",
    type: "家教需求",
    city: "成都",
    school: "四川大学",
    subject: "英语",
    grade: "小学五年级",
    hourlyRate: "90元/小时",
    settlement: "周结",
    trialLesson: "已试课",
    trialPaid: "试课收费",
    location: "家附近",
    frequency: "每周2次",
    goal: "单词与阅读习惯",
    studentLevel: "阅读速度慢",
    specialRequirements: "课后希望有简短反馈",
    detail: "分享一个我现在使用的课后反馈结构，也想看看大家还有没有更清楚的写法。",
    infoTag: "信息较完整",
    completeness: 90,
    commentsCount: 16,
    favoritesCount: 42,
    createdAt: "2026-04-20"
  },
  {
    id: "post-independent-chinese-trial",
    title: "【独立教师】高中语文第一次课，如何设计诊断环节？",
    authorName: "松间讲义",
    role: "独立教师",
    type: "教学经验",
    city: "南京",
    school: "南京大学",
    subject: "语文",
    grade: "高一",
    hourlyRate: "价格待沟通",
    settlement: "信息确认后再沟通",
    trialLesson: "希望设计诊断环节",
    trialPaid: "待沟通",
    location: "线上或图书馆",
    frequency: "根据学生情况调整",
    goal: "先判断阅读和作文基础",
    studentLevel: "基础信息待补充",
    specialRequirements: "想整理成可复用的试课流程",
    detail: "长期做高中语文辅导，想把第一次课的诊断环节整理得更清楚，方便后续展示教学经验。",
    infoTag: "信息待补充",
    completeness: 84,
    commentsCount: 14,
    favoritesCount: 29,
    createdAt: "2026-05-22"
  },
  {
    id: "post-independent-writing-feedback",
    title: "【独立教师】作文批改反馈怎么写，家长更容易理解？",
    authorName: "山月反馈表",
    role: "独立教师",
    type: "课后反馈",
    city: "上海",
    school: "复旦大学",
    subject: "语文",
    grade: "高中",
    hourlyRate: "不讨论具体报价",
    settlement: "不涉及结算",
    trialLesson: "暂无试课安排",
    trialPaid: "不涉及",
    location: "线上",
    frequency: "长期反馈记录",
    goal: "让作文反馈更清楚",
    studentLevel: "不同基础学生都有",
    specialRequirements: "希望避免过度承诺效果",
    detail: "想整理一套家长能看懂、学生也知道怎么修改的作文反馈结构，适合放进独立教师展示页。",
    infoTag: "信息较完整",
    completeness: 90,
    commentsCount: 18,
    favoritesCount: 35,
    createdAt: "2026-05-21"
  },
  {
    id: "post-independent-content",
    title: "【独立教师】长期家教如何整理自己的教学经验？",
    authorName: "橄榄课案",
    role: "独立教师",
    type: "内容沉淀",
    city: "杭州",
    school: "浙江大学",
    subject: "数学",
    grade: "初中",
    hourlyRate: "仅讨论内容展示",
    settlement: "不涉及结算",
    trialLesson: "不涉及试课",
    trialPaid: "不涉及",
    location: "线上资料整理",
    frequency: "每周复盘",
    goal: "沉淀教学方法和反馈样例",
    studentLevel: "多阶段学生记录",
    specialRequirements: "不公开学生隐私",
    detail: "长期家教积累了不少课后反馈和错题记录，想知道怎样整理成经验内容，而不是变成接单广告。",
    infoTag: "信息较完整",
    completeness: 91,
    commentsCount: 22,
    favoritesCount: 44,
    createdAt: "2026-05-19"
  },
  {
    id: "post-independent-display",
    title: "【独立教师】展示资料需要补充哪些内容？",
    authorName: "纸页老师",
    role: "独立教师",
    type: "展示咨询",
    city: "广州",
    school: "中山大学",
    subject: "英语",
    grade: "小学",
    hourlyRate: "展示服务咨询",
    settlement: "不涉及课时结算",
    trialLesson: "暂无安排",
    trialPaid: "不涉及",
    location: "展示页资料",
    frequency: "长期教学展示",
    goal: "完善学生/教师展示资料",
    studentLevel: "以过往教学方向为主",
    specialRequirements: "不展示私人联系方式",
    detail: "想完善公开展示资料，但不确定主页需要补充教学方向、反馈样例还是经验文章。",
    infoTag: "信息待补充",
    completeness: 80,
    commentsCount: 11,
    favoritesCount: 21,
    createdAt: "2026-05-17"
  }
];

export const priceItems: PriceItem[] = [
  {
    id: "price-1",
    city: "南昌",
    school: "南昌大学",
    area: "红谷滩 / 高新区",
    grade: "初中",
    subject: "数学",
    classMode: "线下 / 均可",
    priceRange: "70-110元/小时",
    settlement: "多为按次或阶段沟通确认",
    factors: ["是否通勤", "学生基础", "试课时长"],
    advice: "先说明年级、教材版本和薄弱章节，再讨论是否试课。",
    note: "适合同步巩固与基础提升"
  },
  {
    id: "price-2",
    city: "杭州",
    school: "浙江大学",
    area: "西湖区 / 紫金港周边",
    grade: "初中",
    subject: "英语",
    classMode: "线上 / 线下",
    priceRange: "100-150元/小时",
    settlement: "常见为按次确认",
    factors: ["口语陪练", "阅读材料", "是否需要课后反馈"],
    advice: "试课前先确认教材版本、词汇基础和反馈方式。",
    note: "试课信息通常需提前确认"
  },
  {
    id: "price-3",
    city: "上海",
    school: "复旦大学",
    area: "杨浦 / 五角场",
    grade: "高中",
    subject: "数学",
    classMode: "线上 / 到家",
    priceRange: "150-230元/小时",
    settlement: "按次或阶段沟通确认",
    factors: ["高一高二差异", "解析几何难度", "是否长期规划"],
    advice: "用区间表达预算，先判断章节目标是否清楚。",
    note: "高年级与竞赛方向价格差异较大"
  },
  {
    id: "price-4",
    city: "武汉",
    school: "武汉大学",
    area: "街道口 / 珞珈山周边",
    grade: "初中",
    subject: "数学",
    classMode: "线下",
    priceRange: "80-130元/小时",
    settlement: "多为按次确认",
    factors: ["通勤时间", "上课频次", "错题整理要求"],
    advice: "把每周频次和可沟通时间写清楚，更容易判断是否适合。",
    note: "学校周边样本较集中"
  },
  {
    id: "price-5",
    city: "广州",
    school: "中山大学",
    area: "海珠 / 大学城",
    grade: "初中",
    subject: "物理",
    classMode: "线下 / 均可",
    priceRange: "90-150元/小时",
    settlement: "按次或短阶段确认",
    factors: ["中考阶段", "实验题薄弱点", "是否集中补缺"],
    advice: "短期辅导要先说清时间窗口和想解决的章节。",
    note: "中考前短期辅导需明确频率"
  },
  {
    id: "price-6",
    city: "成都",
    school: "四川大学",
    area: "望江 / 华西周边",
    grade: "小学",
    subject: "英语",
    classMode: "线上 / 线下",
    priceRange: "70-120元/小时",
    settlement: "多为按次或每周确认",
    factors: ["阅读材料", "口语互动", "课后反馈"],
    advice: "启蒙类需求建议先明确材料、节奏和孩子接受度。",
    note: "阅读习惯与口语陪练价格接近"
  },
  {
    id: "price-7",
    city: "北京",
    school: "北京师范大学",
    area: "海淀 / 西城",
    grade: "高中",
    subject: "英语",
    classMode: "线上 / 线下",
    priceRange: "160-260元/小时",
    settlement: "阶段或按次沟通确认",
    factors: ["作文反馈", "阅读难度", "考试目标"],
    advice: "提前确认教材版本、近期测试情况和反馈频率。",
    note: "需提前确认教材版本与目标"
  },
  {
    id: "price-8",
    city: "南京",
    school: "南京大学",
    area: "鼓楼 / 仙林",
    grade: "初中",
    subject: "语文",
    classMode: "均可",
    priceRange: "90-150元/小时",
    settlement: "多为按次确认",
    factors: ["作文批改", "阅读诊断", "资料准备"],
    advice: "语文需求要说明作文、阅读或基础积累的优先级。",
    note: "作文与阅读方向需要说明"
  }
];

export const teacherProfiles: TeacherProfile[] = [
  {
    id: "teacher-nanchang-math",
    displayName: "南风数学笔记",
    identityType: "大学生家教",
    city: "南昌",
    background: "南昌大学理工科在读，主要整理初中数学同步巩固资料。",
    grades: ["初一", "初二", "初三"],
    subjects: ["数学"],
    experience: "有初中同步辅导和错题整理经验，沟通前会先了解教材版本、薄弱章节和每周可安排时间。",
    communicationTime: "周三晚、周六下午可沟通",
    priceRange: "80-110元/小时参考区间",
    trialNote: "接受试课沟通，建议先确认试课时长和内容范围。",
    intro: "希望把学生当前问题拆清楚，再判断是否适合继续沟通。",
    caseSummary: "曾帮助初二学生整理一次函数、几何证明和计算错因记录。",
    status: "可沟通"
  },
  {
    id: "teacher-hangzhou-english",
    displayName: "栗子英语阅读",
    identityType: "大学生家教",
    city: "杭州",
    background: "浙江大学学生，长期关注初中英语阅读和语法基础。",
    grades: ["初一", "初二"],
    subjects: ["英语"],
    experience: "可围绕教材、阅读材料和课后反馈进行沟通，不承诺教学结果。",
    communicationTime: "工作日晚间、周日上午",
    priceRange: "100-150元/小时参考区间",
    trialNote: "接受线上试课沟通，需提前确认设备和材料。",
    intro: "喜欢用清单把单词、语法和阅读问题分开记录。",
    caseSummary: "整理过初一英语阅读打卡、语法错题和课后简短反馈模板。",
    status: "可沟通"
  },
  {
    id: "teacher-shanghai-writing",
    displayName: "松间语文写作",
    identityType: "独立教师",
    city: "上海",
    background: "长期做高中语文写作与阅读方向内容整理。",
    grades: ["高一", "高中"],
    subjects: ["语文"],
    experience: "擅长把作文反馈拆成审题、结构、论据和修改动作，不展示私人联系方式。",
    communicationTime: "周末下午可沟通",
    priceRange: "180-260元/小时参考区间",
    trialNote: "试课前建议先提供近期作文或阅读题样例。",
    intro: "展示资料用于帮助家长了解教学方向，具体合作需双方自行沟通判断。",
    caseSummary: "可展示匿名化作文反馈样例、阅读诊断流程和课后复盘结构。",
    status: "可沟通"
  },
  {
    id: "teacher-chengdu-primary-english",
    displayName: "白茶小学英语",
    identityType: "独立教师",
    city: "成都",
    background: "关注小学英语启蒙、阅读习惯和课后反馈记录。",
    grades: ["小学", "小学五年级"],
    subjects: ["英语"],
    experience: "可展示阅读材料选择、课堂互动记录和家长沟通清单。",
    communicationTime: "暂不接新需求，仅展示资料",
    priceRange: "90-130元/小时参考区间",
    trialNote: "暂不接新试课沟通。",
    intro: "当前资料用于公开展示和经验参考。",
    caseSummary: "沉淀过绘本阅读记录、词汇复习表和课后反馈样例。",
    status: "暂不接新需求"
  }
];

export const articles: Article[] = [
  {
    id: "article-1",
    title: "第一次做家教，试课前要问清楚什么？",
    category: "试课沟通",
    targetUser: "大学生",
    readingTime: "3分钟",
    solvedProblem: "试课前信息不完整，不知道该先确认哪些细节。",
    summary: "从学生基础、上课安排、试课收费到家长期待，整理第一次沟通前的确认清单。",
    coverImage: "experience-article-1.jpg",
    content: {
      intro: "第一次试课前，很多问题最好提前确认清楚。这样不仅能减少误会，也能帮助双方判断是否适合继续沟通。",
      sections: [
        {
          title: "先确认学生基础",
          paragraphs: ["可以询问目前年级、近期成绩、薄弱章节、是否有考试目标等。基础信息越清楚，试课内容越容易安排。"],
          tips: ["近期一次考试或作业情况", "目前使用的教材版本", "最想先解决的章节"]
        },
        {
          title: "确认上课频率和地点",
          paragraphs: ["包括每周几次、每次多久、线上还是线下、通勤是否方便等。频率和地点会直接影响备课节奏。"]
        },
        {
          title: "确认试课是否收费",
          paragraphs: ["试课是否收费、如何结算、是否需要提前备课，都应提前沟通。不要等试课结束后再讨论费用。"]
        },
        {
          title: "确认家长期待",
          paragraphs: ["家长希望补基础、陪伴作业还是查漏补缺，不同目标会影响备课方式，也会影响双方对效果的理解。"]
        }
      ],
      conclusion: "试课前的沟通不是为了判断对错，而是让双方信息更清楚。"
    }
  },
  {
    id: "article-2",
    title: "家长发布需求时，应该写清楚哪些信息？",
    category: "需求模板",
    targetUser: "家长",
    readingTime: "4分钟",
    solvedProblem: "需求描述太笼统，导致沟通来回补充。",
    summary: "把年级、教材、薄弱章节、时间安排和期望目标写清楚，减少后续反复补充。",
    coverImage: "experience-article-2.jpg",
    content: {
      intro: "一条清楚的家教需求，不需要写得很长，但需要让对方快速判断是否适合继续沟通。",
      sections: [
        {
          title: "先写清基础信息",
          paragraphs: ["年级、科目、教材版本、所在城市和大致上课地点，是双方判断匹配度的基础。"]
        },
        {
          title: "描述孩子当前状态",
          paragraphs: ["与其只写“基础一般”，不如补充近期成绩、作业完成情况和明显薄弱点。"]
        },
        {
          title: "写明时间和频率",
          paragraphs: ["每周几次、每次多久、偏好工作日还是周末，都可以提前写在需求中。"]
        },
        {
          title: "给出预算参考",
          paragraphs: ["预算不是承诺成交价格，而是帮助双方判断是否在同一沟通区间。"]
        }
      ],
      conclusion: "需求写清楚，后续沟通会更聚焦，也更容易获得有参考价值的回复。"
    }
  },
  {
    id: "article-3",
    title: "家教报价太高或太低，应该怎么判断？",
    category: "价格沟通",
    targetUser: "大学生 / 家长",
    readingTime: "4分钟",
    solvedProblem: "只看到单个价格，无法判断是否合理。",
    summary: "用城市、学校、年级、科目和上课方式拆解价格差异，避免只看单个数字。",
    coverImage: "experience-article-3.jpg",
    content: {
      intro: "家教价格常常会因为城市、学校周边、科目、年级和上课方式不同而有明显差异。",
      sections: [
        {
          title: "不要只看一个报价",
          paragraphs: ["同样是初中数学，不同城市和学校周边的价格区间可能完全不同。先看一组相似样本会更稳。"]
        },
        {
          title: "区分年级和科目难度",
          paragraphs: ["高中理科、毕业年级和需要长期规划的科目，沟通重点通常会更多，价格区间也可能更高。"]
        },
        {
          title: "把上课方式说清楚",
          paragraphs: ["线上、线下、是否通勤、是否需要额外准备资料，都会影响双方对价格的理解。"]
        },
        {
          title: "用区间而不是单点沟通",
          paragraphs: ["初次沟通时可以参考价格区间，再结合具体需求讨论，不必一开始就把价格定死。"]
        }
      ],
      conclusion: "价格判断更适合基于相似样本和需求细节，而不是凭感觉判断高低。"
    }
  },
  {
    id: "article-4",
    title: "试课前双方需要确认的 8 个问题",
    category: "试课沟通",
    targetUser: "家教双方",
    readingTime: "5分钟",
    solvedProblem: "试课安排模糊，容易产生误解。",
    summary: "围绕试课目标、材料准备、收费方式和反馈方式，建立清楚的沟通边界。",
    coverImage: "trial-lesson.jpg",
    content: {
      intro: "试课不是正式承诺，更像是双方确认信息和沟通方式的一次小样本。",
      sections: [
        {
          title: "确认试课目标",
          paragraphs: ["试课是了解基础、讲一节新课，还是做错题诊断？目标不同，准备方式不同。"],
          tips: ["试课时长", "试课内容", "是否需要提前发材料"]
        },
        {
          title: "确认费用和结算",
          paragraphs: ["试课是否收费、按什么方式结算、如果不继续是否仍按约定结算，都要提前说明。"]
        },
        {
          title: "确认反馈方式",
          paragraphs: ["试课结束后是否需要文字反馈、反馈给谁、反馈包含哪些内容，可以提前约定。"]
        },
        {
          title: "确认后续沟通窗口",
          paragraphs: ["如果双方觉得合适，再继续讨论频率、价格和长期安排，避免在试课前塞进太多不确定事项。"]
        }
      ],
      conclusion: "把试课问题提前问清楚，不是麻烦，而是让双方都更轻松。"
    }
  },
  {
    id: "article-5",
    title: "大学生如何写一段清楚的自我介绍？",
    category: "自我介绍",
    targetUser: "大学生",
    readingTime: "4分钟",
    solvedProblem: "自我介绍堆砌信息，但家长抓不住重点。",
    summary: "避免堆砌奖项，把可辅导科目、经验、时间和沟通方式写得更具体。",
    coverImage: "experience-self-intro.jpg",
    content: {
      intro: "自我介绍的目的不是把所有优点都写上去，而是让对方快速判断是否适合进一步沟通。",
      sections: [
        {
          title: "先写清可辅导范围",
          paragraphs: ["科目、年级、可接受的上课方式和城市范围，比泛泛而谈更有帮助。"]
        },
        {
          title: "经验要写具体",
          paragraphs: ["如果有辅导经验，可以写辅导过的年级、科目和主要内容，不需要承诺结果。"]
        },
        {
          title: "说明可沟通时间",
          paragraphs: ["大学生时间表常有变化，提前写清大致可上课时段，可以减少无效沟通。"]
        },
        {
          title: "语气保持克制",
          paragraphs: ["强调认真负责和沟通方式即可，不要写过度保证式表达。"]
        }
      ],
      conclusion: "清楚、具体、克制的自我介绍，会比堆满标签更容易建立信任。"
    }
  },
  {
    id: "article-6",
    title: "课后反馈应该怎么写，家长更容易看懂？",
    category: "课后反馈",
    targetUser: "大学生",
    readingTime: "4分钟",
    solvedProblem: "课后反馈太散，家长不知道孩子这节课解决了什么。",
    summary: "用本节内容、学生状态、作业建议和下次计划四段式记录更清楚。",
    coverImage: "experience-after-class-feedback.jpg",
    content: {
      intro: "课后反馈不需要很长，但要让家长看懂这节课发生了什么、下一步该关注什么。",
      sections: [
        {
          title: "先写本节内容",
          paragraphs: ["用一两句话说明本节课讲了哪些知识点、做了哪些练习。"]
        },
        {
          title: "补充学生状态",
          paragraphs: ["可以记录注意力、理解速度、容易卡住的位置，不要使用带评价色彩的语气。"]
        },
        {
          title: "给出可执行建议",
          paragraphs: ["比如复习某类题、整理错题、下次课前准备哪份资料。建议要小而具体。"]
        },
        {
          title: "写清下次计划",
          paragraphs: ["让家长知道下一次课大致会怎么推进，沟通会更稳定。"]
        }
      ],
      conclusion: "好的课后反馈不是证明自己做了很多，而是让信息被清楚地看见。"
    }
  },
  {
    id: "article-7",
    title: "孩子基础描述不清楚时，家长可以补充哪些信息？",
    category: "家长方经验",
    targetUser: "家长",
    readingTime: "5分钟",
    solvedProblem: "只说基础一般，无法帮助家教判断辅导方式。",
    summary: "从近期成绩、作业状态、薄弱章节和学习习惯补充细节，让需求更完整。",
    coverImage: "parent-student-notes.jpg",
    content: {
      intro: "“基础一般”是很常见的描述，但它提供的信息有限。补充几个具体点，沟通会清楚很多。",
      sections: [
        {
          title: "给出近期参考",
          paragraphs: ["近期考试、单元测或作业情况，可以帮助对方判断薄弱点。"]
        },
        {
          title: "写出明显卡点",
          paragraphs: ["比如计算粗心、阅读慢、概念不清、不会整理错题，这些比笼统评价更有用。"]
        },
        {
          title: "说明学习习惯",
          paragraphs: ["是否能独立完成作业、是否需要陪伴、是否会主动提问，都会影响辅导方式。"]
        },
        {
          title: "区分短期目标和长期目标",
          paragraphs: ["短期可能是补某一章，长期可能是建立学习习惯，两者需要不同安排。"]
        }
      ],
      conclusion: "需求越具体，家教越容易判断自己能否提供合适的帮助。"
    }
  },
  {
    id: "article-8",
    title: "线上家教和线下家教，沟通重点有什么不同？",
    category: "家教方经验",
    targetUser: "家教双方",
    readingTime: "5分钟",
    solvedProblem: "上课方式不同，但沟通仍按同一套问题推进。",
    summary: "从设备、材料、通勤、课堂互动和课后反馈比较线上线下沟通差异。",
    coverImage: "experience-online-offline.jpg",
    content: {
      intro: "线上和线下家教都需要清楚沟通，但重点不完全一样。提前确认方式，可以减少试课当天的混乱。",
      sections: [
        {
          title: "线上先确认设备和材料",
          paragraphs: ["网络、摄像头、手写板、教材照片和作业传递方式，都需要提前确认。"]
        },
        {
          title: "线下先确认通勤和地点",
          paragraphs: ["大致位置、交通时间、上课环境是否安静，会影响长期安排的稳定性。"]
        },
        {
          title: "互动方式需要不同设计",
          paragraphs: ["线上更需要明确共享材料和提问节奏，线下则可以更方便观察书写过程。"]
        },
        {
          title: "反馈方式提前约定",
          paragraphs: ["线上可以用文档或图片整理，线下也可以课后用简短文字同步重点。"]
        }
      ],
      conclusion: "上课方式没有绝对优劣，关键是把适合这种方式的信息提前说清楚。"
    }
  },
  {
    id: "article-independent-profile",
    title: "学生/教师展示资料应该写清楚哪些信息？",
    category: "独立教师",
    targetUser: "独立教师",
    readingTime: "4分钟",
    solvedProblem: "想展示教学经验，但不知道展示资料里哪些信息最值得呈现。",
    summary: "从教学方向、适合年级、经验内容、反馈样例和展示边界整理学生/教师展示资料结构。",
    coverImage: "independent-teacher-hero.jpg",
    content: {
      intro: "学生/教师展示资料不是接单广告，更像是一张清楚的教学信息卡。它应该帮助用户理解教学方向和经验沉淀，而不是制造交易承诺。",
      sections: [
        {
          title: "先写教学方向",
          paragraphs: ["可以说明擅长科目、适合年级、常见辅导场景和内容沉淀方向。比起堆砌标签，具体方向更容易建立理解。"]
        },
        {
          title: "展示经验内容",
          paragraphs: ["可以放试课流程、课后反馈样例、错题整理方法或教学反思。注意隐去学生隐私和具体联系方式。"],
          tips: ["不公开私人联系方式", "不写结果保证", "不写交易型话术"]
        },
        {
          title: "说明沟通边界",
          paragraphs: ["如果用户想进一步了解，应通过站内沟通确认信息，不把主页写成预约或下单入口。"]
        }
      ],
      conclusion: "好的学生/教师展示资料，重点是把教学信息讲清楚，而不是把交易流程前置。"
    }
  },
  {
    id: "article-independent-style",
    title: "如何描述自己的教学风格？",
    category: "独立教师",
    targetUser: "大学生 / 独立教师",
    readingTime: "4分钟",
    solvedProblem: "自我介绍里写“认真负责”，但用户仍然不知道课堂会如何推进。",
    summary: "把教学风格拆成课堂节奏、反馈方式、资料整理和沟通习惯，让信息更具体。",
    coverImage: "experience-library-hero.jpg",
    content: {
      intro: "教学风格不是一句口号。对于大学生和独立教师来说，把风格写具体，能帮助对方在正式沟通前建立更清楚的预期。",
      sections: [
        {
          title: "描述课堂节奏",
          paragraphs: ["例如先诊断基础，再讲典型题，最后用简短反馈整理下次准备。这样的描述比“有耐心”更可参考。"]
        },
        {
          title: "描述反馈方式",
          paragraphs: ["可以说明是否会写课后反馈、反馈包含哪些内容、如何记录学生常见问题。"]
        },
        {
          title: "保持克制",
          paragraphs: ["不要写保证效果或交易化表述。教学风格用于信息展示，不用于平台背书。"]
        }
      ],
      conclusion: "具体、克制、可验证的描述，更符合 TutorSafe 的信息透明化定位。"
    }
  }
];

export const advancedTeachingPacks: Article[] = [
  {
    id: "pack-high-school-chinese",
    title: "高中语文教学经验包",
    contentType: "内容整理包",
    category: "内容整理包",
    targetUser: "独立教师 / 长期家教",
    readingTime: "样例 6 分钟",
    solvedProblem: "高中语文辅导容易停留在泛泛建议，缺少可复用的课前诊断和作文反馈结构。",
    summary: "围绕阅读理解、作文反馈、素材积累和课后复盘，整理一套可沉淀的教学内容框架。",
    coverImage: "teaching-pack-hero.jpg",
    isPaid: true,
    contentDirection: "高中语文｜作文反馈｜阅读诊断",
    useCase: "适合希望系统化整理高中语文家教内容的长期教学者。",
    catalog: ["课前诊断问题清单", "作文批改反馈结构", "阅读题型讲解路径", "课后复盘记录样例"],
    content: {
      intro: "这是内容整理包的样例部分，用于展示内容结构。完整内容在当前原型中仅支持查看样例和获取意向记录。",
      sections: [
        {
          title: "免费样例：先建立作文反馈框架",
          paragraphs: ["作文反馈不宜只写“多积累素材”。更清楚的方式是先拆成审题、结构、论据、语言和修改动作五个维度。"],
          tips: ["审题是否抓住任务", "段落结构是否稳定", "修改动作是否具体"]
        },
        {
          title: "目录预览",
          paragraphs: ["完整内容会继续展开阅读诊断、素材卡片、课堂推进节奏和课后反馈模板。"]
        }
      ],
      conclusion: "内容整理包只用于内容展示和沟通参考，不构成交易闭环、效果承诺或后续履约。"
    }
  },
  {
    id: "pack-junior-math-trial",
    title: "初中数学试课设计包",
    contentType: "内容整理包",
    category: "内容整理包",
    targetUser: "大学生 / 独立教师",
    readingTime: "样例 5 分钟",
    solvedProblem: "试课目标不清楚，容易把一次试课做成临时讲题。",
    summary: "提供初中数学试课前诊断、课堂结构、错题记录和试课后反馈样例。",
    coverImage: "price-notebook-calculator.jpg",
    isPaid: true,
    contentDirection: "初中数学｜试课设计｜错题诊断",
    useCase: "适合第一次准备初中数学试课，或希望提高试课信息完整度的家教。",
    catalog: ["试课前确认清单", "60 分钟试课结构", "错题分类记录表", "试课后反馈模板"],
    content: {
      intro: "这份样例展示如何把初中数学试课拆成诊断、讲解、练习和反馈四段，避免只靠临场发挥。",
      sections: [
        {
          title: "免费样例：60 分钟试课结构",
          paragraphs: ["前 10 分钟确认基础与教材，20 分钟讲一个典型题型，20 分钟看学生独立练习，最后 10 分钟做反馈和后续建议。"]
        },
        {
          title: "目录预览",
          paragraphs: ["完整内容会包含不同基础学生的试课安排、常见错因判断和家长反馈话术。"]
        }
      ],
      conclusion: "查看样例仅用于原型展示，不生成履约记录，也不处理资金。"
    }
  },
  {
    id: "pack-primary-english",
    title: "小学英语启蒙沟通包",
    contentType: "内容整理包",
    category: "内容整理包",
    targetUser: "家长 / 长期家教",
    readingTime: "样例 4 分钟",
    solvedProblem: "启蒙类需求容易描述成“提高英语”，缺少可沟通的目标和材料。",
    summary: "整理阅读习惯、词汇积累、口语陪练和家长期望确认的沟通结构。",
    coverImage: "parent-student-notes.jpg",
    isPaid: true,
    contentDirection: "小学英语｜启蒙沟通｜阅读习惯",
    useCase: "适合家长和家教在正式沟通前明确启蒙目标和上课材料。",
    catalog: ["家长期望确认问题", "阅读材料准备清单", "课堂互动记录样例", "阶段反馈模板"],
    content: {
      intro: "小学英语启蒙更需要先确认材料、节奏和孩子接受度，而不是直接承诺结果。",
      sections: [
        {
          title: "免费样例：先确认启蒙目标",
          paragraphs: ["可以把目标拆成阅读兴趣、自然拼读、词汇积累和口语表达，分别确认当前状态。"]
        },
        {
          title: "目录预览",
          paragraphs: ["完整内容会提供家长需求问卷、绘本阅读记录和课后反馈结构。"]
        }
      ],
      conclusion: "内容用于沟通参考，不包含交易型流程或履约安排。"
    }
  },
  {
    id: "pack-writing-feedback",
    title: "作文批改反馈包",
    contentType: "内容整理包",
    category: "内容整理包",
    targetUser: "语文家教 / 内容创作者",
    readingTime: "样例 5 分钟",
    solvedProblem: "作文批改反馈太散，学生和家长不知道下一次具体改什么。",
    summary: "提供批改维度、反馈层级、修改建议和课后记录模板。",
    coverImage: "experience-after-class-feedback.jpg",
    isPaid: true,
    contentDirection: "作文批改｜反馈模板｜课后记录",
    useCase: "适合需要长期沉淀作文反馈样例的家教和独立教师。",
    catalog: ["五维批改表", "学生可执行修改建议", "家长版反馈摘要", "长期作品跟踪记录"],
    content: {
      intro: "作文反馈的关键是让学生知道下一步动作，而不是只得到一个笼统评价。",
      sections: [
        {
          title: "免费样例：反馈分成两层",
          paragraphs: ["第一层告诉学生本次最需要改的地方，第二层给家长看本次训练目标和下次计划。"]
        },
        {
          title: "目录预览",
          paragraphs: ["完整内容会继续展示批改符号、反馈表和不同年级作文样例结构。"]
        }
      ],
      conclusion: "当前仅为内容样例，可查看样例，不涉及在线支付。"
    }
  },
  {
    id: "pack-independent-profile-guide",
    title: "学生/教师展示资料搭建指南",
    contentType: "内容整理包",
    category: "内容整理包",
    targetUser: "独立教师 / 长期家教",
    readingTime: "样例 5 分钟",
    solvedProblem: "长期教学者有经验积累，但缺少清楚的主页结构和展示边界。",
    summary: "整理学生/教师展示资料的信息架构、经验内容展示和站内沟通提示。",
    coverImage: "independent-teacher-hero.jpg",
    isPaid: true,
    contentDirection: "展示资料｜内容沉淀｜沟通边界",
    useCase: "适合准备建立展示页或沉淀经验内容的大学生家教和独立教师。",
    catalog: ["主页信息结构", "教学经验展示样例", "资料完善清单", "站内沟通边界提示"],
    content: {
      intro: "这份内容整理包用于展示学生/教师如何把教学经验整理成清楚的主页内容。当前仅做原型样例和意向记录。",
      sections: [
        {
          title: "免费样例：主页先回答四个问题",
          paragraphs: ["你主要展示什么科目？适合哪些年级？有哪些可公开的经验内容？用户如果想进一步了解，应该补充哪些信息？"]
        },
        {
          title: "目录预览",
          paragraphs: ["完整内容会继续展示主页模块排序、经验文章选题、展示申请材料和站内咨询边界文案。"]
        }
      ],
      conclusion: "学生/教师展示资料用于信息展示与前期了解，不包含交易型入口或履约承诺。"
    }
  }
];

export const libraryContents: Article[] = [
  ...articles.map((article) => ({ ...article, contentType: "免费经验" as const })),
  ...advancedTeachingPacks.map((article) => ({ ...article, contentType: "内容整理包" as const }))
];

export const categories = ["全部", "免费经验", "内容整理包", "家长需求描述", "大学生家教报价", "试课前沟通", "课后反馈", "长期辅导沟通", "信息确认与沟通边界", "价格沟通", "自我介绍", "独立教师"];

export const cities = ["全部", "南昌", "杭州", "上海", "武汉", "广州", "成都", "北京", "南京", "西安", "厦门", "天津", "长沙"];
export const schools = ["全部", "南昌大学", "浙江大学", "复旦大学", "武汉大学", "中山大学", "四川大学", "北京师范大学", "南京大学", "西安交通大学", "厦门大学", "天津大学", "湖南大学"];
export const subjects = ["全部", "数学", "英语", "语文", "物理", "化学"];
export const grades = ["全部", "小学", "小学五年级", "初一", "初二", "初三", "初中", "高一", "高中"];
export const roles = ["全部", "家长", "大学生家教", "独立教师", "其他", "了解行情", "大学生", "学生"];
export const postTypes = ["全部", "家教需求", "价格求助", "试课沟通", "家长需求", "大学生家教经验", "课后反馈", "信息确认", "经验咨询"];

export const testimonials = [
  { role: "大学生家教", quote: "先看需求和价格区间，再发起沟通，心里更有底。" },
  { role: "独立教师", quote: "把教学方向和沟通边界写清楚后，资料更容易被理解。" },
  { role: "家长", quote: "按模板整理需求后，和学生/教师沟通时少了很多来回补充。" }
];

export const mockMessageThreads: MessageThread[] = [
  {
    id: "thread-demo-post",
    participantName: "南风同学",
    participantRole: "大学生家教",
    sourceType: "家教需求",
    sourceTitle: "【南昌】初二数学家教需求：预算 80-110 元/小时，想先确认试课安排",
    status: "待进一步沟通",
    createdAt: "2026-05-18",
    updatedAt: "2026-05-19",
    messages: [
      {
        id: "message-demo-post-1",
        threadId: "thread-demo-post",
        sender: "system",
        authorName: "TutorSafe",
        content: "当前沟通仅用于正式合作前的信息确认和初步意向判断，不代表平台撮合成功，也不构成交易或履约承诺。",
        createdAt: "2026-05-18 10:20"
      },
      {
        id: "message-demo-post-2",
        threadId: "thread-demo-post",
        sender: "other",
        authorName: "南风同学",
        content: "我想确认一下试课时长和学生目前数学基础，方便判断报价参考是否合适。",
        createdAt: "2026-05-18 10:22"
      },
      {
        id: "message-demo-post-3",
        threadId: "thread-demo-post",
        sender: "me",
        authorName: "我",
        content: "可以先按 60 分钟试课准备，重点看计算和一次函数部分。",
        createdAt: "2026-05-19 08:40"
      }
    ]
  },
  {
    id: "thread-demo-teacher",
    participantName: "松间语文写作",
    participantRole: "独立教师",
    sourceType: "学生/教师资料",
    sourceTitle: "高中语文写作方向｜学生/教师资料样例",
    status: "感兴趣",
    createdAt: "2026-05-20",
    updatedAt: "2026-05-20",
    messages: [
      {
        id: "message-demo-teacher-1",
        threadId: "thread-demo-teacher",
        sender: "system",
        authorName: "TutorSafe",
        content: "你可以在这里了解展示信息、教学方向和沟通前需要补充的资料，但不要发送敏感个人信息。",
        createdAt: "2026-05-20 14:10"
      },
      {
        id: "message-demo-teacher-2",
        threadId: "thread-demo-teacher",
        sender: "other",
        authorName: "高中语文写作方向",
        content: "如果想进一步了解，可以先说明年级、教材版本和目前作文主要卡点。",
        createdAt: "2026-05-20 14:12"
      }
    ]
  }
];
