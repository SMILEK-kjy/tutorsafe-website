import { FormEvent, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import SoftImageFrame from "../components/SoftImageFrame";
import { articles, priceItems } from "../data/mockData";
import { useAuth } from "../context/AuthContext";
import type { Comment } from "../types";
import { addComment, createCommunicationIntent, getAllPosts, getComments, getFavorites, toggleFavorite } from "../utils/storage";

export default function PostDetail() {
  const { postId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const posts = useMemo(() => getAllPosts(), []);
  const post = posts.find((item) => item.id === postId);
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [comments, setComments] = useState<Comment[]>(() => (postId ? getComments(postId) : []));
  const [commentText, setCommentText] = useState("");

  if (!post) {
    return (
      <section className="container-page section-gap">
        <div className="soft-card p-10 text-center">
          <h1 className="title-section">没有找到这条需求</h1>
          <Link className="btn-primary mt-8" to="/community?tab=needs">返回家教需求</Link>
        </div>
      </section>
    );
  }

  const area = post.area ?? post.school;
  const classMode = post.classMode ?? post.location;
  const isFavorite = favorites.includes(post.id);
  const relatedPrices = priceItems.filter((item) =>
    [item.city, item.school, item.subject, item.grade].some((value) => [post.city, post.school, post.subject, post.grade].includes(value))
  ).slice(0, 3);
  const relatedArticles = articles.filter((item) => item.category.includes("试课") || item.category.includes("价格") || item.targetUser.includes(post.role)).slice(0, 3);
  const similarPosts = posts.filter((item) => item.id !== post.id && (item.city === post.city || item.subject === post.subject)).slice(0, 2);

  const handleComment = (event: FormEvent) => {
    event.preventDefault();
    if (!commentText.trim()) return;
    const next = addComment({
      id: `comment-${Date.now()}`,
      postId: post.id,
      authorName: user?.nickname ?? "当前用户",
      authorId: user?.id,
      content: commentText.trim(),
      createdAt: new Date().toISOString().slice(0, 10)
    });
    setComments(next);
    setCommentText("");
  };

  const handleIntent = () => {
    const thread = createCommunicationIntent({
      participantName: post.authorName,
      participantRole: post.role,
      sourceType: "家教需求",
      sourceTitle: post.title,
      fromName: user?.nickname ?? "我",
      note: `你好，我想基于这条家教需求进一步确认信息：${post.city}${area}${post.grade}${post.subject}，主要想了解试课安排、需求细节、可沟通时间和参考预算区间。`
    });
    navigate(`/messages?thread=${thread.id}`);
  };

  return (
    <section className="container-page section-gap">
      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <article>
          <div className="soft-card p-8">
            <div className="flex flex-wrap gap-2">
              <span className="tag-community">{post.communicationStatus ?? "可沟通"}</span>
              <span className="tag">{post.type}</span>
              <span className="tag">{post.infoTag}</span>
            </div>
            <h1 className="mt-5 font-display text-4xl leading-tight text-umber md:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-coffee">{post.anonymousDisplay ? "匿名用户" : post.authorName} 发布于 {post.createdAt}</p>
          </div>

          <div className="mt-8 soft-card p-8">
            <h2 className="font-display text-2xl text-umber">结构化问题摘要</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["城市 / 区域", `${post.city}｜${area}`],
                ["学段 / 科目", `${post.grade}｜${post.subject}`],
                ["预算区间", post.hourlyRate],
                ["上课方式", classMode],
                ["期望频次", post.frequency],
                ["问题类型", post.type],
                ["需求状态", post.communicationStatus ?? "可沟通"]
              ].map(([label, value]) => (
                <div className="rounded-lg bg-cream/70 p-4" key={label}>
                  <p className="text-xs text-coffee/70">{label}</p>
                  <p className="mt-1 font-medium text-umber">{value || "待补充"}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-lg bg-sage/60 p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium text-umber">信息完整度</span>
                <span className="font-display text-2xl text-moss">{post.completeness}%</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white">
                <div className="h-2 rounded-full bg-moss" style={{ width: `${post.completeness}%` }} />
              </div>
              <p className="mt-3 text-sm text-coffee">可继续补充孩子基础、老师经验期待、可沟通时间和试课安排，让沟通更聚焦。</p>
            </div>
          </div>

          <div className="mt-8 soft-card p-8">
            <h2 className="font-display text-2xl text-umber">详细需求说明</h2>
            <p className="mt-5 whitespace-pre-line leading-8 text-coffee">{post.detail}</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-white/70 p-5">
                <p className="font-medium text-umber">孩子基础或当前问题</p>
                <p className="mt-2 text-sm leading-7 text-coffee">{post.studentLevel || "待补充"}</p>
              </div>
              <div className="rounded-lg bg-white/70 p-5">
                <p className="font-medium text-umber">希望老师具备的经验</p>
                <p className="mt-2 text-sm leading-7 text-coffee">{(post.teacherExpectation ?? post.specialRequirements) || "待补充"}</p>
              </div>
              <div className="rounded-lg bg-white/70 p-5">
                <p className="font-medium text-umber">预算与试课安排</p>
                <p className="mt-2 text-sm leading-7 text-coffee">{post.hourlyRate || "预算待补充"}｜{post.trialLesson || "试课待沟通"}</p>
              </div>
              <div className="rounded-lg bg-white/70 p-5">
                <p className="font-medium text-umber">家长希望了解的问题</p>
                <p className="mt-2 text-sm leading-7 text-coffee">{(post.questionsToAsk ?? post.goal) || "待补充"}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 soft-card p-8">
            <h2 className="font-display text-2xl text-umber">相关价格参考</h2>
            <div className="mt-5 grid gap-4">
              {relatedPrices.map((item) => (
                <Link className="rounded-lg bg-white/70 p-4 transition hover:bg-white" to="/price-reference" key={item.id}>
                  <p className="font-medium text-umber">{item.city}｜{item.area ?? item.school}｜{item.grade}{item.subject}</p>
                  <p className="mt-1 text-sm text-moss">{item.priceRange}｜{item.classMode}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 soft-card p-8">
            <h2 className="font-display text-2xl text-umber">相关经验文章</h2>
            <div className="mt-5 grid gap-4">
              {relatedArticles.map((item) => (
                <Link className="rounded-lg bg-white/70 p-4 transition hover:bg-white" to={`/experience-library/${item.id}`} key={item.id}>
                  <p className="text-sm text-moss">{item.category}</p>
                  <p className="mt-1 font-medium text-umber">{item.title}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 soft-card p-8">
            <h2 className="font-display text-2xl text-umber">社区补充</h2>
            <form className="mt-5 grid gap-3" onSubmit={handleComment}>
              <textarea className="field min-h-28" value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="补充你的经验或需要确认的问题" />
              <button className="btn-primary w-fit" type="submit">发布补充</button>
            </form>
            <div className="mt-6 grid gap-4">
              {comments.length === 0 && <p className="text-sm text-coffee/70">还没有补充，可以先提供一个沟通视角。</p>}
              {comments.map((comment) => (
                <div className="rounded-lg border border-coffee/10 bg-white/60 p-4" key={comment.id}>
                  <p className="text-sm font-medium text-umber">{comment.authorName} <span className="font-normal text-coffee/60">{comment.createdAt}</span></p>
                  <p className="mt-2 leading-7 text-coffee">{comment.content}</p>
                </div>
              ))}
            </div>
          </div>
        </article>

        <aside className="space-y-7">
          <SoftImageFrame
            fileName="community-hero-discussion.jpg"
            alt="需求详情辅助笔记"
            purpose="需求详情信息记录"
            size="900 × 1100"
            variant="card"
            fade="bottom"
          />
          <div className="soft-card p-6">
            <button className="btn-primary w-full" type="button" onClick={() => setFavorites(toggleFavorite(post.id))}>
              {isFavorite ? "取消收藏" : "收藏需求"}
            </button>
            <p className="mt-4 text-center text-sm text-coffee">当前收藏参考：{post.favoritesCount + (isFavorite ? 1 : 0)}</p>
          </div>
          <div className="soft-card p-6">
            <h2 className="font-display text-2xl text-umber">站内沟通</h2>
            <p className="mt-3 text-sm leading-7 text-coffee">
              可基于这条公开需求发起沟通，用于正式合作前确认需求、预算、试课和时间安排。
            </p>
            <button className="btn-primary mt-5 w-full" type="button" onClick={handleIntent}>发起沟通</button>
            <Link className="btn-secondary mt-3 w-full" to="/messages">查看沟通记录</Link>
            <p className="mt-4 text-xs leading-6 text-coffee/70">
              TutorSafe 不参与后续交易、费用结算或履约安排，请双方自行核实关键信息。
            </p>
          </div>
          <div className="soft-card p-6">
            <h2 className="font-display text-2xl text-umber">相似需求 / 讨论</h2>
            <div className="mt-5 grid gap-4">
              {similarPosts.map((item) => <PostCard key={item.id} post={item} />)}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
