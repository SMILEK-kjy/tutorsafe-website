import { Link } from "react-router-dom";
import type { Post } from "../types";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link className="soft-card block p-6 transition hover:-translate-y-1 hover:bg-white" to={`/community/${post.id}`}>
      <div className="flex flex-wrap items-center gap-2 text-xs text-coffee/70">
        <span className="tag">{post.infoTag}</span>
        <span className="tag">{post.role}</span>
        <span>{post.type}</span>
        <span>{post.createdAt}</span>
      </div>
      <h3 className="mt-4 text-xl font-medium leading-snug text-umber">{post.title}</h3>
      <div className="mt-5 grid gap-2 text-sm text-coffee sm:grid-cols-2">
        <span>{post.city}｜{post.school}</span>
        <span>{post.grade}｜{post.subject}</span>
        <span>评论 {post.commentsCount}</span>
        <span>收藏 {post.favoritesCount}</span>
      </div>
    </Link>
  );
}
