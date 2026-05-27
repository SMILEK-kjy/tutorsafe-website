export type UserRole = "大学生" | "独立教师" | "家长" | "学生" | "了解行情";

export type PostType = "价格咨询" | "试课沟通" | "需求判断" | "经验分享" | "模板求助" | "教学经验" | "展示咨询" | "内容沉淀" | "课后反馈";

export type InfoTag =
  | "信息较完整"
  | "信息待补充"
  | "价格待确认"
  | "试课信息待补充"
  | "需求描述待完善";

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
  subject: string;
  grade: string;
  hourlyRate: string;
  settlement: string;
  trialLesson: string;
  trialPaid: string;
  location: string;
  frequency: string;
  goal: string;
  studentLevel: string;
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
  grade: string;
  subject: string;
  priceRange: string;
  settlement: string;
  note: string;
}

export interface Article {
  id: string;
  title: string;
  contentType?: "免费经验" | "高级教学包";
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
  sourceType: "社区帖子" | "独立教师展示" | "发布求助" | "平台服务咨询";
  sourceTitle: string;
  status: "沟通意向" | "信息确认中" | "已归档";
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
