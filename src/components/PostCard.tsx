import { Link } from "react-router-dom";
import type { Post } from "../types";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link className="card-question block p-6 transition hover:-translate-y-1 hover:bg-white" to={`/community/${post.id}`}>
      <div className="flex flex-wrap items-center gap-2 text-xs text-coffee/70">
        <span className="tag-community">{post.infoTag}</span>
        <span className="tag">{post.role}</span>
        <span className="rounded-full bg-white/80 px-3 py-1 text-[#879169]">{post.type}</span>
        <span>{post.createdAt}</span>
      </div>
      <h3 className="mt-4 text-xl font-medium leading-snug text-umber">{post.title}</h3>
      <div className="mt-5 grid gap-2 text-sm text-coffee sm:grid-cols-2">
        <span>{post.city}｜{post.school}</span>
        <span>{post.grade}｜{post.subject}</span>
        <span className="text-[#879169]">评论 {post.commentsCount}</span>
        <span className="text-coffee/70">收藏 {post.favoritesCount}</span>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-[#879169]/10 pt-4 text-xs text-coffee/70">
        <span>问题帖 · 等待更多经验补充</span>
        <span className="font-medium text-[#879169]">查看讨论 →</span>
      </div>
    </Link>
  );
}
