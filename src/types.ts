export type UserRole = "家长" | "大学生家教" | "独立教师" | "其他" | "了解行情" | "大学生" | "学生";

export type PostType =
  | "家教需求"
  | "价格求助"
  | "试课沟通"
  | "家长需求"
  | "大学生家教经验"
  | "课后反馈"
  | "信息确认"
  | "经验咨询"
  | "价格咨询"
  | "需求判断"
  | "经验分享"
  | "模板求助"
  | "教学经验"
  | "展示咨询"
  | "内容沉淀";

export type InfoTag =
  | "信息较完整"
  | "信息待补充"
  | "价格待确认"
  | "试课信息待补充"
  | "需求描述待完善"
  | "可沟通"
  | "已有初步意向"
  | "暂停沟通";

export interface User {
  id: string;
  nickname: string;
  email: string;
  role: UserRole;
}

export interface Post {
  id: string;
  title: string;
  authorName: string;
  authorId?: string;
  role: UserRole;
  type: PostType;
  city: string;
  school: string;
  area?: string;
  subject: string;
  grade: string;
  hourlyRate: string;
  settlement: string;
  trialLesson: string;
  trialPaid: string;
  location: string;
  classMode?: string;
  frequency: string;
  goal: string;
  studentLevel: string;
  teacherExpectation?: string;
  communicationTime?: string;
  communicationStatus?: "可沟通" | "已有初步意向" | "暂停沟通";
  allowTeacherContact?: boolean;
  anonymousDisplay?: boolean;
  questionsToAsk?: string;
  specialRequirements: string;
  detail: string;
  infoTag: InfoTag;
  completeness: number;
  commentsCount: number;
  favoritesCount: number;
  createdAt: string;
}

export interface PriceItem {
  id: string;
  city: string;
  school: string;
  area?: string;
  grade: string;
  subject: string;
  classMode?: string;
  priceRange: string;
  settlement: string;
  factors?: string[];
  advice?: string;
  note: string;
}

export interface TeacherProfile {
  id: string;
  displayName: string;
  identityType: "大学生家教" | "独立教师";
  city: string;
  background: string;
  grades: string[];
  subjects: string[];
  experience: string;
  communicationTime: string;
  priceRange: string;
  trialNote: string;
  intro: string;
  caseSummary: string;
  status: "可沟通" | "暂不接新需求";
}

export interface Article {
  id: string;
  title: string;
  contentType?: "免费经验" | "内容整理包";
  category: string;
  targetUser: string;
  readingTime: string;
  solvedProblem: string;
  summary: string;
  coverImage: string;
  isPaid?: boolean;
  contentDirection?: string;
  useCase?: string;
  catalog?: string[];
  content: {
    intro: string;
    sections: {
      title: string;
      paragraphs: string[];
      tips?: string[];
    }[];
    conclusion: string;
  };
}

export interface Comment {
  id: string;
  postId: string;
  authorName: string;
  authorId?: string;
  content: string;
  createdAt: string;
}

export type MessageSender = "me" | "other" | "system";

export interface ThreadMessage {
  id: string;
  threadId: string;
  sender: MessageSender;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface MessageThread {
  id: string;
  participantName: string;
  participantRole: string;
  sourceType: "家教需求" | "学生/教师资料" | "社区帖子" | "独立教师展示" | "发布求助" | "平台服务咨询";
  sourceTitle: string;
  status: "感兴趣" | "待进一步沟通" | "暂不合适" | "已初步确认" | "沟通意向" | "信息确认中" | "已归档";
  createdAt: string;
  updatedAt: string;
  messages: ThreadMessage[];
}

export interface CommunicationIntentDraft {
  participantName: string;
  participantRole: string;
  sourceType: MessageThread["sourceType"];
  sourceTitle: string;
  fromName: string;
  note: string;
}
