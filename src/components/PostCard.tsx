import { Link } from "react-router-dom";
import type { Post } from "../types";

export default function PostCard({ post }: { post: Post }) {
  const area = post.area ?? post.school;
  const classMode = post.classMode ?? post.location;
  const allowedStatuses = ["可沟通", "已有初步意向", "暂停沟通"];
  const status = allowedStatuses.includes(post.communicationStatus ?? "") ? post.communicationStatus ?? "可沟通" : "可沟通";

  return (
    <article className="card-question p-6 transition hover:-translate-y-1 hover:bg-white">
      <div className="flex flex-wrap items-center gap-2 text-xs text-coffee/70">
        <span className="tag-community">{status}</span>
        <span className="tag">{post.role}</span>
        <span className="rounded-full bg-white/80 px-3 py-1 text-[#879169]">{post.type}</span>
        <span>发布时间：{post.createdAt}</span>
      </div>
      <h3 className="mt-4 text-xl font-medium leading-snug text-umber">{post.title}</h3>
      <div className="mt-5 grid gap-2 text-sm text-coffee sm:grid-cols-2">
        <span>{post.city}｜{area}</span>
        <span>{post.grade}｜{post.subject}</span>
        <span>预算：{post.hourlyRate || "待补充"}</span>
        <span>方式：{classMode || "待补充"}</span>
        <span>频次：{post.frequency || "待补充"}</span>
        <span>试课：{post.trialLesson || "待沟通"}</span>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#879169]/10 pt-4 text-xs text-coffee/70">
        <span>信息完整度 {post.completeness}% · 回复 {post.commentsCount} · 收藏 {post.favoritesCount}</span>
        <div className="flex gap-2">
          <Link className="btn-secondary px-4 py-2 text-xs" to={`/community/${post.id}`}>查看详情</Link>
          <Link className="btn-primary px-4 py-2 text-xs" to={`/community/${post.id}`}>发起沟通</Link>
        </div>
      </div>
    </article>
  );
}
