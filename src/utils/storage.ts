import { mockPosts } from "../data/mockData";
import type { Comment, InfoTag, Post, User } from "../types";

const keys = {
  currentUser: "tutorsafe_current_user",
  users: "tutorsafe_users",
  posts: "tutorsafe_posts",
  favorites: "tutorsafe_favorites",
  articleFavorites: "tutorsafe_article_favorites",
  comments: "tutorsafe_comments",
  serviceApplications: "tutorsafe_service_applications",
  unlockedPacks: "tutorsafe_unlocked_packs"
};

export interface ServiceApplication {
  id: string;
  serviceType: string;
  name: string;
  contact: string;
  note: string;
  createdAt: string;
  status: "已提交";
}

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = <T,>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getUsers = () => read<User[]>(keys.users, []);
export const saveUsers = (users: User[]) => write(keys.users, users);
export const getCurrentUser = () => read<User | null>(keys.currentUser, null);
export const setCurrentUser = (user: User | null) => {
  if (user) write(keys.currentUser, user);
  else localStorage.removeItem(keys.currentUser);
};

export const getStoredPosts = () => read<Post[]>(keys.posts, []);
export const getAllPosts = () => [...getStoredPosts(), ...mockPosts];
export const savePost = (post: Post) => write(keys.posts, [post, ...getStoredPosts()]);

export const getFavorites = () => read<string[]>(keys.favorites, []);
export const toggleFavorite = (postId: string) => {
  const favorites = getFavorites();
  const next = favorites.includes(postId)
    ? favorites.filter((id) => id !== postId)
    : [postId, ...favorites];
  write(keys.favorites, next);
  return next;
};

export const getArticleFavorites = () => read<string[]>(keys.articleFavorites, []);
export const toggleArticleFavorite = (articleId: string) => {
  const favorites = getArticleFavorites();
  const next = favorites.includes(articleId)
    ? favorites.filter((id) => id !== articleId)
    : [articleId, ...favorites];
  write(keys.articleFavorites, next);
  return next;
};

export const getCommentsMap = () => read<Record<string, Comment[]>>(keys.comments, {});
export const getComments = (postId: string) => getCommentsMap()[postId] ?? [];
export const addComment = (comment: Comment) => {
  const map = getCommentsMap();
  const next = {
    ...map,
    [comment.postId]: [comment, ...(map[comment.postId] ?? [])]
  };
  write(keys.comments, next);
  return next[comment.postId];
};

export const getServiceApplications = () => read<ServiceApplication[]>(keys.serviceApplications, []);
export const saveServiceApplication = (application: Omit<ServiceApplication, "id" | "createdAt" | "status">) => {
  const record: ServiceApplication = {
    ...application,
    id: `service-${Date.now()}`,
    createdAt: new Date().toISOString().slice(0, 10),
    status: "已提交"
  };
  write(keys.serviceApplications, [record, ...getServiceApplications()]);
  return record;
};

export const getUnlockedPacks = () => read<string[]>(keys.unlockedPacks, []);
export const toggleUnlockedPack = (packId: string) => {
  const unlocked = getUnlockedPacks();
  const next = unlocked.includes(packId) ? unlocked.filter((id) => id !== packId) : [packId, ...unlocked];
  write(keys.unlockedPacks, next);
  return next;
};

export const calculateCompleteness = (values: Array<string | undefined>) => {
  const filled = values.filter((value) => value && value.trim().length > 0).length;
  return Math.round((filled / values.length) * 100);
};

export const getInfoTag = (post: Pick<Post, "hourlyRate" | "trialLesson" | "detail" | "completeness">): InfoTag => {
  if (post.completeness >= 88) return "信息较完整";
  if (!post.hourlyRate.trim()) return "价格待确认";
  if (!post.trialLesson.trim() || post.trialLesson === "暂未说明") return "试课信息待补充";
  if (post.detail.length < 30) return "需求描述待完善";
  return "信息待补充";
};
