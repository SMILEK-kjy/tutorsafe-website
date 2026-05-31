import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { libraryContents } from "../data/mockData";
import {
  getArticleFavorites,
  getUnlockedPacks,
  saveServiceApplication,
  toggleArticleFavorite,
  toggleUnlockedPack
} from "../utils/storage";
import SoftImageFrame from "../components/SoftImageFrame";

export default function ExperienceDetail() {
  const { id } = useParams();
  const article = libraryContents.find((item) => item.id === id);
  const [favorites, setFavorites] = useState(() => getArticleFavorites());
  const [unlocked, setUnlocked] = useState(() => getUnlockedPacks());
  const [requested, setRequested] = useState(false);

  if (!article) {
    return (
      <section className="container-page section-gap">
        <div className="soft-card p-10 text-center">
          <h1 className="title-section">没有找到这篇经验内容</h1>
          <Link className="btn-primary mt-8" to="/experience-library">返回经验库</Link>
        </div>
      </section>
    );
  }

  const contentType = article.contentType ?? "免费经验";
  const isPaid = contentType === "内容整理包" || article.isPaid;
  const isUnlocked = unlocked.includes(article.id);
  const isFavorite = favorites.includes(article.id);
  const recommendations = libraryContents
    .filter((item) => item.id !== article.id && (item.category === article.category || item.contentType === article.contentType || item.targetUser === article.targetUser))
    .slice(0, 3);

  const handleRequest = () => {
    saveServiceApplication({
      serviceType: "内容整理包完整内容意向",
      name: "当前用户",
      contact: "站内原型记录",
      note: `申请获取完整内容：${article.title}`
    });
    setRequested(true);
  };

  return (
    <section className="container-page section-gap">
      <Link className="inline-flex text-sm font-medium text-moss" to="/experience-library">← 返回经验库</Link>

      <header className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${isPaid ? "bg-linen text-umber" : "bg-sage/70 text-umber"}`}>{contentType}</span>
            <span className="tag">{article.category}</span>
            <span className="tag">适合：{article.targetUser}</span>
            <span className="tag">{isPaid && isUnlocked ? "已查看样例" : article.readingTime}</span>
          </div>
          <h1 className="mt-5 font-display text-4xl leading-tight text-umber md:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl leading-8 text-coffee">{article.solvedProblem}</p>
          {isPaid && (
            <p className="mt-4 max-w-3xl rounded-lg bg-linen/70 p-4 text-sm leading-7 text-coffee">
              当前内容包仅用于内容展示与意向记录，不涉及在线支付，也不生成履约记录。
            </p>
          )}
        </div>
        <div className="grid gap-3">
          <button className="btn-secondary h-fit" type="button" onClick={() => setFavorites(toggleArticleFavorite(article.id))}>
            {isFavorite ? "取消收藏" : "收藏本文"}
          </button>
          {isPaid && (
            <>
              <button className="btn-primary h-fit" type="button" onClick={() => setUnlocked(toggleUnlockedPack(article.id))}>
                {isUnlocked ? "已查看样例" : "查看样例"}
              </button>
              <button className="btn-secondary h-fit" type="button" onClick={handleRequest}>
                {requested ? "已记录意向" : "申请获取完整内容"}
              </button>
            </>
          )}
        </div>
      </header>

      <div className="mt-10">
        <SoftImageFrame
          fileName={article.coverImage}
          alt={article.title}
          purpose={article.title}
          size="1920 × 960"
          variant="article"
          fade="bottom"
        />
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article className="soft-card p-8 md:p-10">
          {isPaid && (
            <div className="mb-8 grid gap-4 rounded-[22px] bg-cream/70 p-6">
              <h2 className="font-display text-2xl text-umber">内容包概览</h2>
              <p className="text-sm leading-7 text-coffee">内容方向：{article.contentDirection}</p>
              <p className="text-sm leading-7 text-coffee">使用场景：{article.useCase}</p>
              {article.catalog && (
                <div className="grid gap-2 text-sm text-coffee">
                  <p className="font-medium text-umber">完整内容目录预览</p>
                  {article.catalog.map((item) => <span key={item}>· {item}</span>)}
                </div>
              )}
            </div>
          )}
          <p className="text-lg leading-9 text-coffee">{article.content.intro}</p>
          <div className="mt-10 grid gap-9">
            {article.content.sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-2xl text-umber">{section.title}</h2>
                <div className="mt-4 grid gap-4">
                  {section.paragraphs.map((paragraph) => (
                    <p className="leading-8 text-coffee" key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.tips && (
                  <ul className="mt-5 grid gap-2 rounded-lg bg-cream/65 p-5 text-sm text-coffee">
                    {section.tips.map((tip) => <li key={tip}>· {tip}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <p className={`mt-10 rounded-lg p-6 leading-8 text-umber ${isPaid ? "bg-linen/70" : "bg-sage/55"}`}>{article.content.conclusion}</p>
          <div className="mt-8 rounded-[22px] bg-cream/70 p-6">
            <h2 className="font-display text-2xl text-umber">继续关联查看</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link className="btn-secondary px-4 py-2" to="/price-reference">相关价格参考</Link>
              <Link className="btn-secondary px-4 py-2" to="/community?tab=needs">相关家教需求</Link>
              <Link className="btn-secondary px-4 py-2" to="/independent-teachers">相关学生/教师</Link>
              <Link className="btn-primary px-4 py-2" to="/create-post">发布我的问题</Link>
            </div>
          </div>
        </article>

        <aside className="space-y-7">
          <div className="soft-card p-6">
            <h2 className="font-display text-2xl text-umber">你可能还想看</h2>
            <div className="mt-5 grid gap-4">
              {recommendations.map((item) => (
                <Link className="rounded-lg border border-coffee/10 bg-white/65 p-4 transition hover:bg-white" to={`/experience-library/${item.id}`} key={item.id}>
                  <p className="text-sm text-moss">{item.category}｜{item.readingTime}</p>
                  <p className="mt-2 font-medium leading-6 text-umber">{item.title}</p>
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] bg-umber p-6 text-paper shadow-soft">
            <h2 className="font-display text-2xl">还有拿不准的家教信息？</h2>
            <p className="mt-3 text-sm leading-7 text-paper/80">可以把具体情况发到社区，让更多人补充参考视角。</p>
            <div className="mt-6 grid gap-3">
              <Link className="rounded-full bg-paper px-5 py-3 text-center text-sm font-medium text-umber" to="/create-post">发布我的问题</Link>
              <Link className="rounded-full border border-paper/35 px-5 py-3 text-center text-sm font-medium" to="/community">进入互助社区</Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
