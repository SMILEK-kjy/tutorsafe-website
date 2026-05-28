import { useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import SoftImageFrame from "../components/SoftImageFrame";
import { cities, grades, priceItems, schools, subjects } from "../data/mockData";

const filters = [
  ["城市", "city", cities],
  ["学校", "school", schools],
  ["年级", "grade", grades],
  ["科目", "subject", subjects]
] as const;

export default function PriceReference() {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const rows = useMemo(
    () => priceItems.filter((item) => filters.every(([, key]) => !selected[key] || selected[key] === "全部" || item[key] === selected[key])),
    [selected]
  );
  const summaryCards = rows.slice(0, 3);

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Price Reference"
        title="全国高校周边家教价格参考"
        description="按城市、学校、年级和科目查看价格区间。"
        fileName="price-hero-campus.jpg"
        imageAlt="校园和图书馆"
        purpose="高校周边价格参考"
        tone="price"
      />

      <div className="mt-10 panel-price p-5">
        <div className="mb-5 flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-goldbrown">Reference Filters</p>
            <h2 className="font-display text-2xl text-umber">按城市、学校和科目筛选</h2>
          </div>
          <p className="text-xs text-coffee/70">仅作为沟通前参考，不生成订单或报价承诺。</p>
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

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {summaryCards.map((item) => (
          <div className="card-data p-5" key={`summary-${item.id}`}>
            <span className="tag-price">{item.city}｜{item.school}</span>
            <p className="mt-4 text-sm text-coffee">{item.grade} · {item.subject}</p>
            <p className="mt-2 font-display text-2xl text-goldbrown">{item.priceRange}</p>
            <p className="mt-3 text-xs leading-6 text-coffee/70">{item.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-lg border border-goldbrown/20 bg-white/75 shadow-soft">
        <div className="hidden grid-cols-[0.75fr_1fr_0.65fr_0.65fr_0.9fr_0.8fr_1.2fr] gap-4 bg-goldbrown px-5 py-4 text-sm text-paper lg:grid">
          {["城市", "学校", "年级", "科目", "价格区间", "结算方式", "备注"].map((head) => <span key={head}>{head}</span>)}
        </div>
        <div className="divide-y divide-coffee/10">
          {rows.map((item) => (
            <div className="grid gap-2 px-5 py-5 text-sm text-coffee lg:grid-cols-[0.75fr_1fr_0.65fr_0.65fr_0.9fr_0.8fr_1.2fr] lg:gap-4" key={item.id}>
              <span className="font-medium text-umber">{item.city}</span>
              <span>{item.school}</span>
              <span>{item.grade}</span>
              <span>{item.subject}</span>
              <span className="font-medium text-goldbrown">{item.priceRange}</span>
              <span>{item.settlement}</span>
              <span>{item.note}</span>
            </div>
          ))}
        </div>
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
          <h2 className="font-display text-3xl text-umber">如何理解价格区间</h2>
          <p className="mt-4 leading-8 text-coffee">
            价格参考仅用于帮助用户建立初步判断。不同城市、科目、年级、上课方式和沟通要求都会影响最终沟通结果。
          </p>
        </div>
      </div>
      <p className="mt-5 text-sm text-coffee/70">价格仅为模拟参考，用于原型展示。</p>
    </section>
  );
}
