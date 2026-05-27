import { useState } from "react";
import ArticleCard from "../components/ArticleCard";
import PageHero from "../components/PageHero";
import { articles, categories } from "../data/mockData";

export default function ExperienceLibrary() {
  const [category, setCategory] = useState("全部");
  const visibleArticles = category === "全部" ? articles : articles.filter((article) => article.category === category);

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Experience Library"
        title="家教经验库"
        description="把零散经验整理成可参考的方法，帮助双方在沟通前先建立清楚的准备清单。"
        imageName="experience-library-hero.jpg"
        imageAlt="经验整理、笔记本和学习资料"
      />

      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            className={`rounded-full px-4 py-2 text-sm transition ${category === item ? "bg-umber text-paper" : "bg-white/70 text-coffee hover:bg-cream"}`}
            key={item}
            onClick={() => setCategory(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {visibleArticles.map((article) => (
          <ArticleCard article={article} key={article.id} />
        ))}
      </div>
    </section>
  );
}
