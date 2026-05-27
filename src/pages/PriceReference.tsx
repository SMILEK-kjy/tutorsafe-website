import { useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import SoftImageFrame from "../components/SoftImageFrame";
import { cities, grades, priceItems, schools, subjects } from "../data/mockData";
import { getImageSrc } from "../utils/images";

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

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Price Reference"
        title="全国高校周边家教价格参考"
        description="按城市、学校、年级和科目查看价格区间。"
        imageName="price-hero-campus.jpg"
        imageAlt="校园和图书馆"
      />

      <div className="mt-10 soft-card p-5">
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

      <div className="mt-10 overflow-hidden rounded-lg border border-coffee/10 bg-white/75 shadow-soft">
        <div className="hidden grid-cols-[0.75fr_1fr_0.65fr_0.65fr_0.9fr_0.8fr_1.2fr] gap-4 bg-umber px-5 py-4 text-sm text-paper lg:grid">
          {["城市", "学校", "年级", "科目", "价格区间", "结算方式", "备注"].map((head) => <span key={head}>{head}</span>)}
        </div>
        <div className="divide-y divide-coffee/10">
          {rows.map((item) => (
            <div className="grid gap-2 px-5 py-5 text-sm text-coffee lg:grid-cols-[0.75fr_1fr_0.65fr_0.65fr_0.9fr_0.8fr_1.2fr] lg:gap-4" key={item.id}>
              <span className="font-medium text-umber">{item.city}</span>
              <span>{item.school}</span>
              <span>{item.grade}</span>
              <span>{item.subject}</span>
              <span className="font-medium text-moss">{item.priceRange}</span>
              <span>{item.settlement}</span>
              <span>{item.note}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-12 grid items-center gap-8 rounded-[28px] bg-cream/60 p-6 lg:grid-cols-[0.72fr_1fr]">
        <SoftImageFrame
          src={getImageSrc("price-notebook-calculator.jpg")}
          alt="价格表、计算器和笔记"
          placeholderName="price-notebook-calculator.jpg"
          suggestedSize="1400 × 900"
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
