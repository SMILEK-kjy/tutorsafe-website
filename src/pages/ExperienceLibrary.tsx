import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ArticleCard from "../components/ArticleCard";
import PageHero from "../components/PageHero";
import { advancedTeachingPacks, categories, libraryContents } from "../data/mockData";

const templateItems = [
  "家长需求描述模板",
  "试课前确认清单",
  "大学生自我介绍参考",
  "课后反馈模板"
];

export default function ExperienceLibrary() {
  const [params, setParams] = useSearchParams();
  const initialCategory = params.get("tab") === "paid" ? "内容整理包" : "全部";
  const [category, setCategory] = useState(initialCategory);
  const visibleContents = libraryContents.filter((article) => {
    const contentType = article.contentType ?? "免费经验";
    if (category === "全部") return true;
    if (category === "免费经验" || category === "内容整理包") return contentType === category;
    return article.category === category || article.targetUser.includes(category);
  });

  const updateCategory = (item: string) => {
    setCategory(item);
    if (item === "内容整理包") setParams({ tab: "paid" });
    else setParams({});
  };

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Experience Library"
        title="经验库"
        description="整理家长需求描述、大学生家教报价、试课前沟通、课后反馈、长期辅导沟通和信息确认边界，帮助用户在正式合作前把问题说清楚。"
        fileName="experience-library-hero.jpg"
        imageAlt="经验整理、笔记本和学习资料"
        purpose="经验库整理场景"
        tone="experience"
      >
        <div className="panel-experience p-5 text-sm leading-7 text-coffee">
          经验库统一承接免费经验与内容整理包。当前内容包仅用于内容展示与意向记录，不涉及在线支付。
        </div>
      </PageHero>

      <div className="mt-10 rounded-[28px] bg-[#ead8be]/35 p-5">
        <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-[#c98c65]">Reading Shelf</p>
            <h2 className="font-display text-2xl text-umber">按内容类型进入经验库</h2>
          </div>
          <p className="text-xs text-coffee/70">免费经验与内容整理包统一归档展示。</p>
        </div>
        <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            className={`rounded-full px-4 py-2 text-sm transition ${category === item ? "bg-[#c98c65] text-paper" : "bg-white/70 text-coffee hover:bg-[#ead8be]"}`}
            key={item}
            onClick={() => updateCategory(item)}
            type="button"
          >
            {item}
          </button>
        ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {visibleContents.map((article) => (
          <ArticleCard article={article} key={article.id} />
        ))}
      </div>

      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Paid Samples</p>
            <h2 className="title-section mt-3">内容整理包</h2>
            <p className="mt-4 max-w-3xl leading-8 text-coffee">
              内容整理包已合并在经验库中，作为需求模板、试课清单、课后反馈和展示资料整理的样例分区。
            </p>
          </div>
          <button className="btn-secondary" type="button" onClick={() => updateCategory("内容整理包")}>只看内容整理包</button>
        </div>
        <div className="mt-8 grid gap-7 lg:grid-cols-2">
          {advancedTeachingPacks.slice(0, 2).map((pack) => (
            <ArticleCard article={{ ...pack, contentType: "内容整理包" }} key={pack.id} compact />
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-[28px] bg-[#ead8be]/55 p-7">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Templates</p>
            <h2 className="title-section mt-3">常用模板精选</h2>
            <p className="mt-4 leading-8 text-coffee">
              这些基础模板保持免费展示，用于帮助家长、学生和大学生在正式沟通前把信息整理清楚。
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {templateItems.map((item) => (
              <div className="rounded-lg border border-[#c98c65]/10 bg-white/70 p-4 text-sm text-coffee" key={item}>· {item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 card-read p-7 text-sm leading-7 text-coffee">
        <h2 className="font-display text-2xl text-umber">内容边界说明</h2>
        <p className="mt-3">
          基础经验内容免费开放，内容整理包仅用于内容展示与意向记录，不涉及在线支付，也不构成交易型闭环。
        </p>
      </section>
    </section>
  );
}
