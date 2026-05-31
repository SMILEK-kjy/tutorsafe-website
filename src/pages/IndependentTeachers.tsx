import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/AuthContext";
import { teacherProfiles } from "../data/mockData";
import { createCommunicationIntent, saveServiceApplication } from "../utils/storage";

const profileFields = ["身份类型", "展示名或昵称", "所在城市", "学校或背景说明", "可授课学段", "可授课科目", "教学经验说明", "可沟通时间", "参考报价区间", "试课沟通说明"];

export default function IndependentTeachers() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", identity: "大学生家教", city: "", background: "", note: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    saveServiceApplication({
      serviceType: "学生/教师展示资料记录",
      name: form.name,
      contact: `${form.identity}｜${form.city}`,
      note: `${form.background}\n${form.note}`
    });
    setSubmitted(true);
    setForm({ name: "", identity: "大学生家教", city: "", background: "", note: "" });
  };

  const handleTeacherIntent = (id: string) => {
    const profile = teacherProfiles.find((item) => item.id === id);
    if (!profile) return;
    const thread = createCommunicationIntent({
      participantName: profile.displayName,
      participantRole: profile.identityType,
      sourceType: "学生/教师资料",
      sourceTitle: `${profile.displayName}｜${profile.city}｜${profile.subjects.join("、")}`,
      fromName: user?.nickname ?? "我",
      note: `你好，我想基于这份公开资料进一步确认可沟通时间、适合学段、试课安排和参考报价区间。`
    });
    navigate(`/messages?thread=${thread.id}`);
  };

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Student / Teacher Profiles"
        title="学生/教师展示资料"
        description="大学生家教和独立教师可以展示基础资料、可授课科目、教学经验、时间安排、参考报价和沟通状态，帮助家长在沟通前完成初步判断。"
        fileName="independent-teacher-hero.jpg"
        imageAlt="学生/教师展示资料"
        purpose="学生/教师展示场景"
        tone="teacher"
      >
        <div className="panel-teacher p-5">
          <div className="flex flex-wrap gap-3">
            <Link className="btn-primary" to="/independent-teachers#profile-form">完善我的展示资料</Link>
            <Link className="btn-secondary" to="/community?tab=needs">查看家长需求</Link>
          </div>
          <p className="mt-4 text-sm leading-7 text-coffee">
            TutorSafe 仅展示用户自述信息，不对教学能力、身份真实性、教学结果进行背书或担保。请双方在沟通中自行核实关键信息，并谨慎决定是否继续线下合作。
          </p>
        </div>
      </PageHero>

      <div className="mt-12 grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="panel-teacher p-7">
          <h2 className="font-display text-2xl text-umber">学生/教师展示资料里可以写什么</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {profileFields.map((item) => (
              <div className="rounded-lg border border-[#8b6548]/10 bg-white/65 p-4 text-sm text-coffee" key={item}>{item}</div>
            ))}
          </div>
        </div>
        <div className="panel-teacher p-7">
          <h2 className="font-display text-2xl text-umber">沟通前先看这些信息</h2>
          <p className="mt-4 leading-8 text-coffee">
            展示资料的目的，是让家长和学生/教师先了解授课方向、时间、预算区间和试课说明。资料不代表平台认证，也不构成教学效果承诺。
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-7 lg:grid-cols-2">
        {teacherProfiles.map((profile) => (
          <article className="card-teacher p-7" key={profile.id}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="tag-teacher">{profile.identityType}</span>
              <span className="tag">{profile.status}</span>
            </div>
            <h3 className="mt-5 font-display text-3xl text-umber">{profile.displayName}</h3>
            <p className="mt-2 text-sm text-moss">{profile.city}｜{profile.background}</p>
            <div className="mt-5 grid gap-3 text-sm text-coffee sm:grid-cols-2">
              <div className="rounded-lg bg-white/65 p-4">
                <p className="text-xs text-coffee/60">可授课学段</p>
                <p className="mt-1 font-medium text-umber">{profile.grades.join("、")}</p>
              </div>
              <div className="rounded-lg bg-white/65 p-4">
                <p className="text-xs text-coffee/60">可授课科目</p>
                <p className="mt-1 font-medium text-umber">{profile.subjects.join("、")}</p>
              </div>
              <div className="rounded-lg bg-white/65 p-4">
                <p className="text-xs text-coffee/60">参考报价</p>
                <p className="mt-1 font-medium text-umber">{profile.priceRange}</p>
              </div>
              <div className="rounded-lg bg-white/65 p-4">
                <p className="text-xs text-coffee/60">可沟通时间</p>
                <p className="mt-1 font-medium text-umber">{profile.communicationTime}</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-coffee">{profile.experience}</p>
            <p className="mt-3 text-sm leading-7 text-coffee">{profile.trialNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-secondary" href={`#profile-${profile.id}`}>查看资料</a>
              <button className="btn-primary" type="button" onClick={() => handleTeacherIntent(profile.id)} disabled={profile.status !== "可沟通"}>
                发起沟通
              </button>
            </div>
            <div className="mt-6 rounded-lg bg-cream/70 p-5" id={`profile-${profile.id}`}>
              <h4 className="font-display text-xl text-umber">资料摘要</h4>
              <p className="mt-3 text-sm leading-7 text-coffee">{profile.intro}</p>
              <p className="mt-2 text-sm leading-7 text-coffee">{profile.caseSummary}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-8 rounded-[28px] bg-linen/70 p-7 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-3xl text-umber">完善我的展示资料</h2>
          <p className="mt-4 leading-8 text-coffee">
            你可以先记录展示名、身份类型、城市、背景说明和希望展示的内容。当前为原型展示，资料记录仅保存在本地设备，不代表真实审核或平台认证。
          </p>
        </div>

        <form className="card-teacher p-7" id="profile-form" onSubmit={handleSubmit}>
          <h2 className="font-display text-2xl text-umber">展示资料草稿</h2>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2">
              <span className="label">展示名或昵称</span>
              <input className="field" required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">身份类型</span>
              <select className="field" value={form.identity} onChange={(event) => setForm((current) => ({ ...current, identity: event.target.value }))}>
                {["大学生家教", "独立教师"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="label">所在城市</span>
              <input className="field" required value={form.city} onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">学校或背景说明</span>
              <input className="field" required value={form.background} onChange={(event) => setForm((current) => ({ ...current, background: event.target.value }))} />
            </label>
            <label className="grid gap-2">
              <span className="label">希望展示的内容</span>
              <textarea className="field min-h-28" required value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} />
            </label>
            <button className="btn-primary w-fit" type="submit">保存展示资料草稿</button>
            {submitted && <p className="text-sm text-moss">已保存为本地原型记录，可在个人中心查看。</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
