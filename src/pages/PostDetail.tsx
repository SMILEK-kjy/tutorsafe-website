import { FormEvent, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import SoftImageFrame from "../components/SoftImageFrame";
import { priceItems } from "../data/mockData";
import { useAuth } from "../context/AuthContext";
import type { Comment } from "../types";
import { getImageSrc } from "../utils/images";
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
          <h1 className="title-section">没有找到这条帖子</h1>
          <Link className="btn-primary mt-8" to="/community">返回互助社区</Link>
        </div>
      </section>
    );
  }

  const isFavorite = favorites.includes(post.id);
  const relatedPrices = priceItems.filter((item) =>
    [item.city, item.school, item.subject, item.grade].some((value) => [post.city, post.school, post.subject, post.grade].includes(value))
  ).slice(0, 3);
  const similarPosts = posts.filter((item) => item.id !== post.id && (item.city === post.city || item.subject === post.subject)).slice(0, 2);

  const handleComment = (event: FormEvent) => {
    event.preventDefault();
    if (!commentText.trim()) return;
    const next = addComment({
      id: `comment-${Date.now()}`,
      postId: post.id,
      authorName: user?.nickname ?? "访客用户",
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
      sourceType: "社区帖子",
      sourceTitle: post.title,
      fromName: user?.nickname ?? "访客用户",
      note: `你好，我想基于这条帖子进一步确认信息：${post.city}${post.school}${post.grade}${post.subject}，主要想了解试课安排、需求细节和价格参考范围。`
    });
    navigate(`/messages?thread=${thread.id}`);
  };

  return (
    <section className="container-page section-gap">
      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <article>
          <div className="soft-card p-8">
            <div className="flex flex-wrap gap-2">
              <span className="tag">{post.infoTag}</span>
              <span className="tag">{post.type}</span>
            </div>
            <h1 className="mt-5 font-display text-4xl leading-tight text-umber md:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-coffee">{post.authorName} 发布于 {post.createdAt}</p>
          </div>

          <div className="mt-8 soft-card p-8">
            <h2 className="font-display text-2xl text-umber">信息概览</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["用户身份", post.role],
                ["城市", post.city],
                ["学校", post.school],
                ["年级", post.grade],
                ["科目", post.subject],
                ["课时费", post.hourlyRate],
                ["试课", post.trialLesson],
                ["结算方式", post.settlement]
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
              <p className="mt-3 text-sm text-coffee">可继续补充上课地点、频率、目标和试课安排，让讨论更聚焦。</p>
            </div>
            <p className="mt-7 whitespace-pre-line leading-8 text-coffee">{post.detail}</p>
          </div>

          <div className="mt-8 soft-card p-8">
            <h2 className="font-display text-2xl text-umber">相关价格参考</h2>
            <div className="mt-5 grid gap-4">
              {relatedPrices.map((item) => (
                <div className="rounded-lg bg-white/70 p-4" key={item.id}>
                  <p className="font-medium text-umber">{item.city}｜{item.school}｜{item.grade}{item.subject}</p>
                  <p className="mt-1 text-sm text-moss">{item.priceRange}｜{item.settlement}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 soft-card p-8">
            <h2 className="font-display text-2xl text-umber">评论区</h2>
            <form className="mt-5 grid gap-3" onSubmit={handleComment}>
              <textarea className="field min-h-28" value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="补充你的经验或需要确认的问题" />
              <button className="btn-primary w-fit" type="submit">发布评论</button>
            </form>
            <div className="mt-6 grid gap-4">
              {comments.length === 0 && <p className="text-sm text-coffee/70">还没有评论，可以先补充一个沟通视角。</p>}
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
            src={getImageSrc("post-detail-notes.jpg")}
            alt="帖子详情辅助笔记"
            placeholderName="post-detail-notes.jpg"
            suggestedSize="900 × 1100"
            variant="card"
            fade="bottom"
          />
          <div className="soft-card p-6">
            <button className="btn-primary w-full" type="button" onClick={() => setFavorites(toggleFavorite(post.id))}>
              {isFavorite ? "取消收藏" : "收藏帖子"}
            </button>
            <p className="mt-4 text-center text-sm text-coffee">当前收藏参考：{post.favoritesCount + (isFavorite ? 1 : 0)}</p>
          </div>
          <div className="soft-card p-6">
            <h2 className="font-display text-2xl text-umber">站内沟通</h2>
            <p className="mt-3 text-sm leading-7 text-coffee">
              可发送沟通意向，用于正式交易前确认需求、价格参考和试课信息。
            </p>
            <button className="btn-primary mt-5 w-full" type="button" onClick={handleIntent}>发送沟通意向</button>
            <Link className="btn-secondary mt-3 w-full" to="/messages">查看站内沟通</Link>
            <p className="mt-4 text-xs leading-6 text-coffee/70">
              TutorSafe 不参与家教交易，不处理课时费、押金、订单或履约。
            </p>
          </div>
          <div className="soft-card p-6">
            <h2 className="font-display text-2xl text-umber">相似帖子推荐</h2>
            <div className="mt-5 grid gap-4">
              {similarPosts.map((item) => <PostCard key={item.id} post={item} />)}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
