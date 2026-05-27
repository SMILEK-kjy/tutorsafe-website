import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { articles } from "../data/mockData";
import { getImageSrc } from "../utils/images";
import { getArticleFavorites, toggleArticleFavorite } from "../utils/storage";
import SoftImageFrame from "../components/SoftImageFrame";

export default function ExperienceDetail() {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);
  const [favorites, setFavorites] = useState(() => getArticleFavorites());

  if (!article) {
    return (
      <section className="container-page section-gap">
        <div className="soft-card p-10 text-center">
          <h1 className="title-section">没有找到这篇经验文章</h1>
          <Link className="btn-primary mt-8" to="/experience-library">返回家教经验库</Link>
        </div>
      </section>
    );
  }

  const isFavorite = favorites.includes(article.id);
  const recommendations = articles
    .filter((item) => item.id !== article.id && (item.category === article.category || item.targetUser === article.targetUser))
    .slice(0, 3);

  return (
    <section className="container-page section-gap">
      <Link className="inline-flex text-sm font-medium text-moss" to="/experience-library">← 返回家教经验库</Link>

      <header className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="tag">{article.category}</span>
            <span className="tag">适合：{article.targetUser}</span>
            <span className="tag">{article.readingTime}</span>
          </div>
          <h1 className="mt-5 font-display text-4xl leading-tight text-umber md:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl leading-8 text-coffee">{article.solvedProblem}</p>
        </div>
        <button className="btn-secondary h-fit" type="button" onClick={() => setFavorites(toggleArticleFavorite(article.id))}>
          {isFavorite ? "取消收藏" : "收藏文章"}
        </button>
      </header>

      <div className="mt-10">
        <SoftImageFrame
          src={getImageSrc(article.coverImage)}
          alt={article.title}
          placeholderName={article.coverImage}
          suggestedSize="1920 × 960"
          variant="article"
          fade="bottom"
        />
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article className="soft-card p-8 md:p-10">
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
          <p className="mt-10 rounded-lg bg-sage/55 p-6 leading-8 text-umber">{article.content.conclusion}</p>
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
              <Link className="rounded-full bg-paper px-5 py-3 text-center text-sm font-medium text-umber" to="/create-post">发布求助</Link>
              <Link className="rounded-full border border-paper/35 px-5 py-3 text-center text-sm font-medium" to="/community">进入互助社区</Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
