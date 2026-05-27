import { Link } from "react-router-dom";
import ArticleCard from "../components/ArticleCard";
import PostCard from "../components/PostCard";
import SoftImageFrame from "../components/SoftImageFrame";
import { useAuth } from "../context/AuthContext";
import { articles } from "../data/mockData";
import { getImageSrc } from "../utils/images";
import { getAllPosts, getArticleFavorites, getCommentsMap, getFavorites, getStoredPosts } from "../utils/storage";

export default function Profile() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <section className="container-page section-gap">
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SoftImageFrame
            src={getImageSrc("profile-records.jpg")}
            alt="我的主页记录"
            placeholderName="profile-records.jpg"
            suggestedSize="1200 × 900"
            variant="pageHero"
            fade="left"
          />
          <div className="soft-card p-10 text-center">
            <h1 className="title-section">登录后查看我的主页</h1>
            <p className="mt-4 text-coffee">这里会展示你的发布、收藏和评论记录。</p>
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
  const favoriteArticles = articles.filter((article) => favoriteArticleIds.includes(article.id));
  const comments = Object.values(getCommentsMap()).flat().filter((comment) => comment.authorId === user.id || comment.authorName === user.nickname);

  return (
    <section className="container-page section-gap">
      <div className="grid items-center gap-8 rounded-[28px] bg-white/70 p-6 shadow-soft lg:grid-cols-[0.72fr_1fr]">
        <SoftImageFrame
          src={getImageSrc("profile-records.jpg")}
          alt="我的主页记录"
          placeholderName="profile-records.jpg"
          suggestedSize="1200 × 900"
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
          <button className="btn-secondary" onClick={logout} type="button">退出登录</button>
        </div>
      </div>

      <div className="mt-10 grid gap-10">
        <section>
          <h2 className="font-display text-3xl text-umber">我的发布</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-2">
            {myPosts.length ? myPosts.map((post) => <PostCard key={post.id} post={post} />) : <p className="text-coffee">还没有发布内容。</p>}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-umber">我的收藏帖子</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-2">
            {favoritePosts.length ? favoritePosts.map((post) => <PostCard key={post.id} post={post} />) : <p className="text-coffee">还没有收藏帖子。</p>}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-umber">我的收藏文章</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-2">
            {favoriteArticles.length ? favoriteArticles.map((article) => <ArticleCard article={article} compact key={article.id} />) : <p className="text-coffee">还没有收藏经验文章。</p>}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-umber">我的评论</h2>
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
