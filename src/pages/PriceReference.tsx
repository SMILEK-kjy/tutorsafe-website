import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SoftImageFrame from "../components/SoftImageFrame";
import { cities, grades, priceItems, schools, subjects } from "../data/mockData";

const filters = [
  ["城市", "city", cities],
  ["区域 / 学校周边", "school", schools],
  ["学段", "grade", grades],
  ["科目", "subject", subjects]
] as const;

export default function PriceReference() {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const rows = useMemo(
    () => priceItems.filter((item) => filters.every(([, key]) => !selected[key] || selected[key] === "全部" || item[key] === selected[key])),
    [selected]
  );

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Price Reference"
        title="家教价格参考"
        description="按城市、区域、学段、科目和授课方式查看参考区间，用于正式沟通前判断预算、试课和时间安排是否需要进一步确认。"
        fileName="price-hero-campus.jpg"
        imageAlt="校园和图书馆"
        purpose="高校周边价格参考"
        tone="price"
      >
        <p className="panel-price p-5 text-sm leading-7 text-coffee">
          价格仅供正式沟通前参考，不构成平台定价，也不代表交易建议。实际合作情况需双方自行沟通确认。
        </p>
      </PageHero>

      <div className="mt-10 panel-price p-5">
        <div className="mb-5 flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-goldbrown">Reference Filters</p>
            <h2 className="font-display text-2xl text-umber">按城市、区域、学段和科目筛选</h2>
          </div>
          <p className="text-xs text-coffee/70">筛选结果用于沟通前建立价格区间感。</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {filters.map(([label, key, options]) => (
            <label className="grid gap-2" key={key}>
              <span className="label">{label}</span>
              <select className="field py-2.5" value={selected[key] ?? "全部"} onChange={(event) => setSelected((current) => ({ ...current, [key]: event.target.value }))}>
                {options.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {rows.map((item) => (
          <article className="card-data p-6" key={item.id}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="tag-price">{item.city}｜{item.area ?? item.school}</span>
              <span className="tag">{item.classMode ?? "授课方式待沟通"}</span>
            </div>
            <h2 className="mt-5 font-display text-3xl text-umber">{item.grade}{item.subject}</h2>
            <p className="mt-2 font-display text-2xl text-goldbrown">{item.priceRange}</p>
            <div className="mt-5 grid gap-3 text-sm text-coffee sm:grid-cols-2">
              <div className="rounded-lg bg-white/70 p-4">
                <p className="text-xs text-coffee/60">常见确认方式</p>
                <p className="mt-1 font-medium text-umber">{item.settlement}</p>
              </div>
              <div className="rounded-lg bg-white/70 p-4">
                <p className="text-xs text-coffee/60">样例来源</p>
                <p className="mt-1 font-medium text-umber">{item.school}周边</p>
              </div>
            </div>
            <div className="mt-5 rounded-lg bg-cream/70 p-5">
              <p className="font-medium text-umber">影响价格的因素</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(item.factors ?? [item.note]).map((factor) => (
                  <span className="rounded-full bg-white/75 px-3 py-1 text-xs text-coffee" key={factor}>{factor}</span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-coffee">{item.advice ?? item.note}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link className="btn-secondary px-4 py-2" to="/community?tab=needs">查看相关家教需求</Link>
              <Link className="btn-secondary px-4 py-2" to="/independent-teachers">查看相关学生/教师</Link>
              <Link className="btn-primary px-4 py-2" to="/create-post">发布价格咨询</Link>
              <Link className="btn-secondary px-4 py-2" to="/community?tab=community">进入社区讨论</Link>
              <button className="btn-secondary px-4 py-2" type="button">收藏此参考</button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 grid items-center gap-8 rounded-[28px] bg-[#f6e6b8]/35 p-6 lg:grid-cols-[0.72fr_1fr]">
        <SoftImageFrame
          fileName="price-notebook-calculator.jpg"
          alt="价格表、计算器和笔记"
          purpose="价格参考说明"
          size="1400 × 900"
          variant="card"
          fade="left"
          className="shadow-none"
        />
        <div>
          <h2 className="font-display text-3xl text-umber">如何使用价格参考</h2>
          <p className="mt-4 leading-8 text-coffee">
            先找到相近城市、区域、学段和科目，再结合上课方式、频次、试课安排与孩子基础判断是否需要继续沟通。价格参考只帮助双方把预算区间说清楚。
          </p>
        </div>
      </div>
    </section>
  );
}
