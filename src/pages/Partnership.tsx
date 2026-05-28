import { FormEvent, useState } from "react";
import PageHero from "../components/PageHero";
import { saveServiceApplication } from "../utils/storage";

const partnerTypes = ["家教机构", "教育品牌", "教育工具", "学习用品品牌", "校园社群", "内容平台"];
const cooperationWays = ["首页活动位", "城市行情专题", "经验库内容共创", "高级教学包联合发布", "独立教师展示合作", "品牌露出"];

const plans = [
  {
    title: "内容共创方案",
    description: "围绕家教沟通、价格参考、教学经验等主题联合产出内容专题。"
  },
  {
    title: "城市行情专题",
    description: "按城市、学校、年级和科目整理行情参考，用于平台内容展示。"
  },
  {
    title: "品牌展示合作",
    description: "在活动位、专题页或相关内容模块中呈现品牌信息与合作说明。"
  }
];

export default function Partnership() {
  const [form, setForm] = useState({ name: "", contact: "", note: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    saveServiceApplication({
      serviceType: "品牌 / 商务合作意向",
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
        title="品牌合作 / 商务合作"
        description="面向教育品牌、家教机构、校园社群与内容平台，开放内容共创、专题展示和品牌合作入口。"
        fileName="partnership-hero.jpg"
        imageAlt="品牌合作资料与讨论"
        purpose="品牌与商务合作场景"
        tone="partner"
      >
        <p className="panel-partner p-5 text-sm leading-7 text-coffee">
          合作范围仅限信息展示、内容产品、增值曝光和品牌合作，不涉及家教交易付款或履约担保。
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
          <h2 className="font-display text-2xl text-umber">合作方式</h2>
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
            <span className="tag-partner">方案 {index + 1}</span>
            <h2 className="font-display text-2xl text-umber">{plan.title}</h2>
            <p className="mt-4 text-sm leading-7 text-coffee">{plan.description}</p>
            <a className="mt-6 inline-flex text-sm font-medium text-[#8c7b67]" href="#partnership-form">提交合作意向 →</a>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-8 rounded-[28px] bg-[#eef0e8]/80 p-7 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-3xl text-umber">商务咨询</h2>
          <p className="mt-4 leading-8 text-coffee">
            可提交合作意向，原型会通过 localStorage 记录合作方向。当前不接入真实客服、真实报价系统或支付流程。
          </p>
          <div className="mt-6 rounded-lg border border-[#8c7b67]/10 bg-white/70 p-5 text-sm leading-7 text-coffee">
            联系商务咨询：400-800-1024<br />
            400-800-1024 为原型展示号码，仅用于商务合作与平台服务咨询示意，不提供真实客服服务。
          </div>
        </div>

        <form className="card-partner p-7" id="partnership-form" onSubmit={handleSubmit}>
          <h2 className="font-display text-2xl text-umber">提交合作意向</h2>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2">
              <span className="label">品牌 / 机构名称</span>
              <input className="field" required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">商务合作联系方式</span>
              <input className="field" required value={form.contact} onChange={(event) => setForm((current) => ({ ...current, contact: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">合作方向</span>
              <textarea className="field min-h-28" required value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} />
            </label>
            <button className="btn-primary w-fit" type="submit">提交合作意向</button>
            {submitted && <p className="text-sm text-moss">已模拟提交，记录保存在本地 localStorage。</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
