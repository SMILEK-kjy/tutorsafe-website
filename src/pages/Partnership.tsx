import { FormEvent, useState } from "react";
import PageHero from "../components/PageHero";
import { saveServiceApplication } from "../utils/storage";

const partnerTypes = ["教育内容团队", "学习资料品牌", "校园社群", "城市教育观察者", "内容平台", "公益学习项目"];
const cooperationWays = ["教育内容共创", "城市家教行情专题", "学习资料包合作", "品牌信息展示", "开学季活动专题", "经验库专题共建"];

const plans = [
  {
    title: "教育内容共创",
    description: "围绕家教需求描述、试课沟通、课后反馈和信息确认边界联合整理内容。"
  },
  {
    title: "城市家教行情专题",
    description: "按城市、区域、学段和科目整理前期沟通参考，用于平台内容展示。"
  },
  {
    title: "开学季活动专题",
    description: "以模板、清单和经验文章的形式帮助双方把关键信息说清楚。"
  }
];

export default function Partnership() {
  const [form, setForm] = useState({ name: "", contact: "", note: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    saveServiceApplication({
      serviceType: "品牌合作意向",
      name: form.name,
      contact: form.contact,
      note: form.note
    });
    setSubmitted(true);
    setForm({ name: "", contact: "", note: "" });
  };

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Partnership"
        title="合作"
        description="面向教育内容团队、学习资料品牌、校园社群与内容平台，开放内容共创、专题展示和品牌信息展示入口。"
        fileName="partnership-hero.jpg"
        imageAlt="品牌合作资料与讨论"
        purpose="品牌合作场景"
        tone="partner"
      >
        <p className="panel-partner p-5 text-sm leading-7 text-coffee">
          合作范围仅限信息展示、内容整理、专题共创和品牌合作，不涉及课时费、押金、订单、支付或履约结算。
        </p>
      </PageHero>

      <div className="mt-12 grid gap-7 lg:grid-cols-2">
        <div className="panel-partner p-7">
          <h2 className="font-display text-2xl text-umber">合作对象</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {partnerTypes.map((item) => (
              <span className="tag-partner" key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div className="panel-partner p-7">
          <h2 className="font-display text-2xl text-umber">合作方向</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {cooperationWays.map((item) => (
              <div className="rounded-lg border border-[#8c7b67]/10 bg-white/70 p-4 text-sm text-coffee" key={item}>· {item}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-7 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <article className="card-partner p-7" key={plan.title}>
            <span className="tag-partner">方向 {index + 1}</span>
            <h2 className="font-display text-2xl text-umber">{plan.title}</h2>
            <p className="mt-4 text-sm leading-7 text-coffee">{plan.description}</p>
            <a className="mt-6 inline-flex text-sm font-medium text-[#8c7b67]" href="#partnership-form">提交合作意向 →</a>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-8 rounded-[28px] bg-[#eef0e8]/80 p-7 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-3xl text-umber">提交合作意向</h2>
          <p className="mt-4 leading-8 text-coffee">
            当前为原型展示，提交后仅保存一条本地记录，用于展示“合作意向收集”流程，不代表真实服务承诺。
          </p>
        </div>

        <form className="card-partner p-7" id="partnership-form" onSubmit={handleSubmit}>
          <h2 className="font-display text-2xl text-umber">合作意向</h2>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2">
              <span className="label">品牌 / 团队名称</span>
              <input className="field" required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">站内联系说明</span>
              <input className="field" required value={form.contact} onChange={(event) => setForm((current) => ({ ...current, contact: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">合作方向</span>
              <textarea className="field min-h-28" required value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} />
            </label>
            <button className="btn-primary w-fit" type="submit">提交合作意向</button>
            {submitted && <p className="text-sm text-moss">已保存为本地原型记录。</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
