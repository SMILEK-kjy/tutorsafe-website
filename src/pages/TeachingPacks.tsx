import { FormEvent, useState } from "react";
import PageHero from "../components/PageHero";
import { getUnlockedPacks, saveServiceApplication, toggleUnlockedPack } from "../utils/storage";

const categories = ["高中语文", "初中数学", "作文反馈", "课后反馈", "试课沟通"];

const packs = [
  {
    id: "pack-chinese-writing",
    title: "高中语文作文反馈经验包",
    summary: "围绕审题、素材整理、段落反馈和课后复盘，提供更清楚的教学记录框架。"
  },
  {
    id: "pack-junior-math",
    title: "初中数学同步巩固经验包",
    summary: "整理课前诊断、错题归类、章节推进和家长反馈的内容结构。"
  },
  {
    id: "pack-trial-lesson",
    title: "第一次试课沟通资料包",
    summary: "提供试课前确认清单、试课后反馈样例和后续沟通边界说明。"
  }
];

export default function TeachingPacks() {
  const [unlocked, setUnlocked] = useState(() => getUnlockedPacks());
  const [form, setForm] = useState({ name: "", contact: "", note: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    saveServiceApplication({
      serviceType: "教学经验包完整内容意向",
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
        eyebrow="Teaching Packs"
        title="教学经验包"
        description="面向独立教师、长期家教和教学内容创作者，提供更专业的教学经验内容样例与完整内容申请入口。"
        imageName="teaching-pack-hero.jpg"
        imageAlt="教学经验包资料"
      >
        <p className="rounded-lg bg-linen/70 p-5 text-sm leading-7 text-coffee">
          基础沟通资料免费展示，高级学科教学经验包仅做原型内容解锁与意向记录，不接入真实支付。
        </p>
      </PageHero>

      <div className="mt-12 flex flex-wrap gap-2">
        {categories.map((item) => (
          <span className="tag" key={item}>{item}</span>
        ))}
      </div>

      <div className="mt-10 grid gap-7 lg:grid-cols-3">
        {packs.map((pack) => {
          const isUnlocked = unlocked.includes(pack.id);
          return (
            <article className="soft-card p-7" key={pack.id}>
              <p className="text-sm text-moss">{isUnlocked ? "已解锁样例" : "内容样例"}</p>
              <h2 className="mt-4 font-display text-2xl text-umber">{pack.title}</h2>
              <p className="mt-4 text-sm leading-7 text-coffee">{pack.summary}</p>
              {isUnlocked && (
                <div className="mt-5 rounded-lg bg-cream/70 p-4 text-sm leading-7 text-coffee">
                  样例结构：课前确认 → 本节目标 → 课堂记录 → 课后反馈 → 下次准备。
                </div>
              )}
              <button className="btn-secondary mt-6" type="button" onClick={() => setUnlocked(toggleUnlockedPack(pack.id))}>
                {isUnlocked ? "收起内容样例" : "解锁内容样例"}
              </button>
            </article>
          );
        })}
      </div>

      <div className="mt-12 grid gap-8 rounded-[28px] bg-cream/70 p-7 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-3xl text-umber">免费样例与完整内容</h2>
          <p className="mt-4 leading-8 text-coffee">
            TutorSafe 会先展示部分沟通清单和内容结构。若希望查看完整内容，可提交内容意向，原型会将记录保存在本地。
          </p>
          <div className="mt-6 rounded-lg bg-white/70 p-5 text-sm leading-7 text-coffee">
            不生成真实订单，不处理真实资金，也不销售任何家教课程。
          </div>
        </div>

        <form className="soft-card p-7" onSubmit={handleSubmit}>
          <h2 className="font-display text-2xl text-umber">申请获取完整内容</h2>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2">
              <span className="label">称呼 / 机构名称</span>
              <input className="field" required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">内容合作联系方式</span>
              <input className="field" required value={form.contact} onChange={(event) => setForm((current) => ({ ...current, contact: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">关注的经验包方向</span>
              <textarea className="field min-h-28" required value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} />
            </label>
            <button className="btn-primary w-fit" type="submit">申请获取完整内容</button>
            {submitted && <p className="text-sm text-moss">已模拟提交，记录保存在本地 localStorage。</p>}
          </div>
        </form>
      </div>

      <div className="mt-10 rounded-[24px] bg-white/70 p-7 text-coffee shadow-soft">
        <h2 className="font-display text-2xl text-umber">内容合作咨询</h2>
        <p className="mt-3">联系我们：400-800-1024</p>
        <p className="mt-2 text-sm text-coffee/70">400-800-1024 为原型展示号码，仅用于商务合作与平台服务咨询示意，不提供真实客服服务。</p>
      </div>
    </section>
  );
}
