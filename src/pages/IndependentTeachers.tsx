import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/AuthContext";
import { createCommunicationIntent, saveServiceApplication } from "../utils/storage";

const showcaseItems = ["教学方向与适合年级", "过往教学经验沉淀", "价格参考说明", "经验内容与课后反馈样例"];
const serviceItems = ["教师主页展示升级", "城市 / 科目页面展示机会", "经验内容整理与展示", "专题内容共创入口"];
const teacherSamples = ["高中语文写作方向", "初中数学同步巩固", "小学英语阅读习惯"];

export default function IndependentTeachers() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", contact: "", note: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    saveServiceApplication({
      serviceType: "独立教师展示申请",
      name: form.name,
      contact: form.contact,
      note: form.note
    });
    setSubmitted(true);
    setForm({ name: "", contact: "", note: "" });
  };

  const handleTeacherIntent = (title: string) => {
    const thread = createCommunicationIntent({
      participantName: title,
      participantRole: "独立教师展示",
      sourceType: "独立教师展示",
      sourceTitle: `${title}｜展示样例`,
      fromName: user?.nickname ?? "访客用户",
      note: `你好，我想先了解「${title}」的教学方向、适合年级、沟通前需要补充的信息和价格参考说明。`
    });
    navigate(`/messages?thread=${thread.id}`);
  };

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Independent Teachers"
        title="独立教师展示"
        description="面向长期从事家教、学科辅导或教学内容沉淀的独立教师，提供信息展示、经验沉淀和增值曝光服务。"
        fileName="independent-teacher-hero.jpg"
        imageAlt="独立教师展示资料"
        purpose="独立教师展示场景"
        tone="teacher"
      >
        <p className="panel-teacher p-5 text-sm leading-7 text-coffee">
          TutorSafe 只提供信息展示、站内沟通与内容呈现，不提供家教交易撮合，也不处理课时费、押金、订单或履约。
        </p>
      </PageHero>

      <div className="mt-14 grid gap-7 lg:grid-cols-3">
        <div className="panel-teacher p-7 lg:col-span-1">
          <h2 className="font-display text-2xl text-umber">什么是独立教师</h2>
          <p className="mt-4 leading-8 text-coffee">
            在 TutorSafe 中，独立教师指有长期教学经验、愿意沉淀教学内容，并希望用更清楚的页面展示教学方向的人。
          </p>
        </div>
        <div className="panel-teacher p-7 lg:col-span-2">
          <h2 className="font-display text-2xl text-umber">可以展示什么</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {showcaseItems.map((item) => (
              <div className="rounded-lg border border-[#8b6548]/10 bg-white/65 p-4 text-sm text-coffee" key={item}>· {item}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-7 lg:grid-cols-3">
        {teacherSamples.map((title, index) => (
          <div className="card-teacher p-7" key={title}>
            <p className="tag-teacher w-fit">展示样例 {index + 1}</p>
            <h3 className="mt-5 font-display text-2xl text-umber">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-coffee">
              展示教学方向、适合人群、经验内容和沟通前参考信息，不展示个人私密联系方式。
            </p>
            <button className="btn-primary mt-6 w-full" type="button" onClick={() => handleTeacherIntent(title)}>发起了解</button>
            <p className="mt-3 text-xs leading-6 text-coffee/70">仅用于站内信息确认，不代表预约或交易。</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 rounded-[28px] bg-linen/70 p-7 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-3xl text-umber">增值曝光服务</h2>
          <p className="mt-4 leading-8 text-coffee">平台商业化服务仅限信息展示、内容整理和专题曝光，不涉及课时费、押金或履约结算。</p>
          <div className="mt-6 grid gap-3">
            {serviceItems.map((item) => (
              <div className="rounded-lg border border-[#8b6548]/10 bg-white/70 p-4 text-sm text-coffee" key={item}>· {item}</div>
            ))}
          </div>
        </div>

        <form className="card-teacher p-7" onSubmit={handleSubmit}>
          <h2 className="font-display text-2xl text-umber">提交展示申请</h2>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2">
              <span className="label">展示名称</span>
              <input className="field" required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">平台服务联系方式</span>
              <input className="field" required value={form.contact} onChange={(event) => setForm((current) => ({ ...current, contact: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">希望展示的内容</span>
              <textarea className="field min-h-28" required value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} />
            </label>
            <button className="btn-primary w-fit" type="submit">提交展示申请</button>
            {submitted && <p className="text-sm text-moss">已模拟提交，记录保存在本地 localStorage。</p>}
          </div>
        </form>
      </div>

      <div className="mt-10 card-teacher p-7 text-coffee">
        <h2 className="font-display text-2xl text-umber">平台服务咨询</h2>
        <p className="mt-3">联系我们：400-800-1024</p>
        <p className="mt-2 text-sm text-coffee/70">400-800-1024 为原型展示号码，仅用于商务合作与平台服务咨询示意，不提供真实客服服务。</p>
      </div>
    </section>
  );
}
