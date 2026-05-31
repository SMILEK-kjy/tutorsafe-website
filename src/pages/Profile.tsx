import { Link } from "react-router-dom";
import ArticleCard from "../components/ArticleCard";
import PostCard from "../components/PostCard";
import SoftImageFrame from "../components/SoftImageFrame";
import { useAuth } from "../context/AuthContext";
import { libraryContents } from "../data/mockData";
import {
  getAllMessageThreads,
  getAllPosts,
  getArticleFavorites,
  getCommentsMap,
  getFavorites,
  getServiceApplications,
  getStoredPosts,
  getUnlockedPacks
} from "../utils/storage";

export default function Profile() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <section className="container-page section-gap">
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SoftImageFrame
            fileName="profile-records.jpg"
            alt="我的主页记录"
            purpose="个人发布与收藏记录"
            size="1200 × 900"
            variant="pageHero"
            fade="left"
          />
          <div className="soft-card p-10 text-center">
            <h1 className="title-section">登录后查看我的主页</h1>
            <p className="mt-4 text-coffee">这里会展示你的需求、展示资料、收藏、沟通和社区记录。</p>
            <div className="mt-8 flex justify-center gap-3">
              <Link className="btn-primary" to="/login">登录</Link>
              <Link className="btn-secondary" to="/register">注册</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const myPosts = getStoredPosts().filter((post) => post.authorId === user.id || post.authorName === user.nickname);
  const favoriteIds = getFavorites();
  const favoritePosts = getAllPosts().filter((post) => favoriteIds.includes(post.id));
  const favoriteArticleIds = getArticleFavorites();
  const favoriteArticles = libraryContents.filter((article) => favoriteArticleIds.includes(article.id));
  const unlockedPackIds = getUnlockedPacks();
  const unlockedPacks = libraryContents.filter((article) => article.contentType === "内容整理包" && unlockedPackIds.includes(article.id));
  const displayApplications = getServiceApplications().filter((item) => item.serviceType.includes("展示"));
  const comments = Object.values(getCommentsMap()).flat().filter((comment) => comment.authorId === user.id || comment.authorName === user.nickname);
  const messageThreads = getAllMessageThreads().slice(0, 4);

  return (
    <section className="container-page section-gap">
      <div className="grid items-center gap-8 rounded-[28px] bg-white/70 p-6 shadow-soft lg:grid-cols-[0.72fr_1fr]">
        <SoftImageFrame
          fileName="profile-records.jpg"
          alt="我的主页记录"
          purpose="个人发布与收藏记录"
          size="1200 × 900"
          variant="card"
          fade="left"
          className="shadow-none"
        />
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Profile</p>
            <h1 className="title-section mt-3">我的主页</h1>
            <p className="mt-4 text-coffee">{user.nickname}｜{user.role}｜{user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="btn-primary" to="/messages">我的沟通</Link>
            <button className="btn-secondary" onClick={logout} type="button">退出登录</button>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10">
        <section>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl text-umber">我的沟通</h2>
              <p className="mt-3 text-sm text-coffee/70">用于正式合作前的信息确认、初步意向判断和沟通记录保存。</p>
            </div>
            <Link className="btn-secondary" to="/messages">查看全部沟通</Link>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {messageThreads.map((thread) => (
              <Link className="soft-card p-5 transition hover:bg-white" key={thread.id} to={`/messages?thread=${thread.id}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-umber">{thread.participantName}</p>
                  <span className="tag shrink-0">{thread.status}</span>
                </div>
                <p className="mt-2 text-xs text-moss">{thread.sourceType}｜{thread.participantRole}</p>
                <p className="mt-3 text-sm leading-7 text-coffee">{thread.sourceTitle}</p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl text-umber">我的展示资料</h2>
              <p className="mt-3 text-sm text-coffee/70">学生/教师展示资料草稿会在这里保留本地记录。</p>
            </div>
            <Link className="btn-secondary" to="/independent-teachers">完善展示资料</Link>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {displayApplications.length ? displayApplications.map((item) => (
              <div className="soft-card p-5" key={item.id}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-umber">{item.name}</p>
                  <span className="tag">{item.status}</span>
                </div>
                <p className="mt-2 text-xs text-moss">{item.serviceType}｜{item.createdAt}</p>
                <p className="mt-3 text-sm leading-7 text-coffee">{item.note}</p>
              </div>
            )) : (
              <div className="soft-card p-6">
                <p className="text-coffee">你还没有保存展示资料草稿。</p>
                <Link className="mt-5 inline-flex text-sm font-medium text-moss" to="/independent-teachers">完善展示资料 →</Link>
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-umber">我的需求</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-2">
            {myPosts.length ? myPosts.map((post) => <PostCard key={post.id} post={post} />) : <p className="text-coffee">还没有发布内容。</p>}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-umber">我的收藏需求 / 帖子</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-2">
            {favoritePosts.length ? favoritePosts.map((post) => <PostCard key={post.id} post={post} />) : <p className="text-coffee">还没有收藏帖子。</p>}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-umber">我的收藏经验库内容</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-2">
            {favoriteArticles.length ? favoriteArticles.map((article) => <ArticleCard article={article} compact key={article.id} />) : <p className="text-coffee">还没有收藏经验库内容。</p>}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-umber">我的内容整理包</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-2">
            {unlockedPacks.length ? unlockedPacks.map((article) => <ArticleCard article={article} compact key={article.id} />) : <p className="text-coffee">还没有查看内容整理包样例。</p>}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-umber">我的社区发帖与回复</h2>
          <div className="mt-6 grid gap-4">
            {comments.length ? comments.map((comment) => (
              <div className="soft-card p-5" key={comment.id}>
                <p className="text-sm text-coffee/70">{comment.createdAt}</p>
                <p className="mt-2 text-coffee">{comment.content}</p>
              </div>
            )) : <p className="text-coffee">还没有评论记录。</p>}
          </div>
        </section>
      </div>
    </section>
  );
}
