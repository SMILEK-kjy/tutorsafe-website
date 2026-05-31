import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/AuthContext";
import type { Post, PostType, UserRole } from "../types";
import { calculateCompleteness, getInfoTag, savePost } from "../utils/storage";

const initialForm = {
  title: "",
  role: "家长" as UserRole,
  city: "",
  school: "",
  subject: "",
  grade: "",
  hourlyRate: "",
  settlement: "沟通后自行确认",
  trialLesson: "接受试课沟通",
  trialPaid: "试课安排待沟通",
  location: "",
  frequency: "",
  goal: "",
  studentLevel: "",
  specialRequirements: "",
  detail: "",
  type: "家教需求" as PostType,
  allowContact: "愿意",
  anonymous: "匿名展示"
};

const progressSteps = ["基础信息", "需求信息", "具体困惑", "发布确认"];

export default function CreatePost() {
  const [form, setForm] = useState(initialForm);
  const [createdPost, setCreatedPost] = useState<Post | null>(null);
  const { user } = useAuth();

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const values = [
      form.title,
      form.role,
      form.city,
      form.school,
      form.subject,
      form.grade,
      form.hourlyRate,
      form.trialLesson,
      form.location,
      form.frequency,
      form.goal,
      form.studentLevel,
      form.specialRequirements,
      form.detail
    ];
    const completeness = calculateCompleteness(values);
    const draft = { ...form, completeness };
    const post: Post = {
      ...draft,
      id: `post-${Date.now()}`,
      authorName: user?.nickname ?? "当前用户",
      authorId: user?.id,
      area: form.school,
      classMode: form.location,
      teacherExpectation: form.specialRequirements,
      communicationTime: form.trialPaid,
      communicationStatus: "可沟通",
      allowTeacherContact: form.allowContact === "愿意",
      anonymousDisplay: form.anonymous === "匿名展示",
      questionsToAsk: form.goal,
      infoTag: getInfoTag(draft),
      commentsCount: 0,
      favoritesCount: 0,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    savePost(post);
    setCreatedPost(post);
  };

  if (createdPost) {
    return (
      <section className="container-page section-gap">
        <div className="soft-card p-10">
          <p className="eyebrow">已保存需求</p>
          <h1 className="title-section mt-3">家教需求已整理完成</h1>
          <p className="mt-4 max-w-3xl leading-8 text-coffee">
            这条需求会作为原型记录保存在本地设备中。下一步可以查看需求详情、参考相似价格、浏览学生/教师资料或进入社区继续补充判断。
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <Link className="btn-primary" to={`/community/${createdPost.id}`}>查看我的需求</Link>
            <Link className="btn-secondary" to="/price-reference">查看相似价格参考</Link>
            <Link className="btn-secondary" to="/independent-teachers">浏览学生/教师</Link>
            <Link className="btn-secondary" to="/community?tab=community">进入社区讨论</Link>
            <Link className="btn-secondary" to="/">返回首页</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Create Need"
        title="发布家教需求"
        description="按步骤整理城市、区域、学段、科目、预算、试课安排、孩子基础和希望了解的问题，让学生/教师在沟通前先判断是否适合继续聊。"
        fileName="create-post-hero.jpg"
        imageAlt="发布家教需求前整理桌面信息"
        purpose="发布家教需求前整理信息"
      />

      <div className="mt-10 rounded-[24px] bg-sage/50 p-6">
        <h2 className="font-display text-2xl text-umber">发布前提示</h2>
        <p className="mt-3 text-sm leading-7 text-coffee">
          请勿填写手机号、微信号、详细住址、身份证号等敏感信息。TutorSafe 仅用于前期信息整理、公开展示和初步沟通，不参与后续交易和履约。
        </p>
      </div>

      <div className="mt-10 rounded-[24px] bg-white/70 p-5 shadow-soft">
        <div className="flex flex-wrap items-center gap-3 text-sm text-coffee">
          {progressSteps.map((step, index) => (
            <div className="flex items-center gap-3" key={step}>
              <span className="rounded-full bg-umber px-3 py-1 text-xs font-medium text-paper">{index + 1}</span>
              <span className="font-medium text-umber">{step}</span>
              {index < progressSteps.length - 1 && <span className="text-coffee/40">-&gt;</span>}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-coffee/70">带“必填”的信息用于生成需求摘要，其余内容可先简要填写，后续再在沟通中补充。</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <form className="grid gap-8" onSubmit={handleSubmit}>
        <div className="soft-card p-7">
          <p className="eyebrow">Step 1</p>
          <h2 className="font-display text-2xl text-umber">基础信息</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 md:col-span-2">
              <span className="label">需求标题 <span className="text-moss">必填</span></span>
              <input className="field" required value={form.title} onChange={(event) => update("title", event.target.value)} placeholder="例如：南昌初二数学，希望先确认试课安排" />
            </label>
            <label className="grid gap-2">
              <span className="label">我的身份</span>
              <select className="field" value={form.role} onChange={(event) => update("role", event.target.value)}>
                {["家长", "大学生家教", "独立教师", "其他"].map((role) => <option key={role}>{role}</option>)}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="label">想解决的问题类型</span>
              <select className="field" value={form.type} onChange={(event) => update("type", event.target.value)}>
                {["家教需求", "价格求助", "试课沟通", "家长需求", "经验咨询", "信息确认"].map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="label">所在城市 <span className="text-moss">必填</span></span>
              <input className="field" required value={form.city} onChange={(event) => update("city", event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">学校周边或大致区域 <span className="text-moss">必填</span></span>
              <input className="field" required value={form.school} onChange={(event) => update("school", event.target.value)} />
            </label>
          </div>
        </div>

        <div className="soft-card p-7">
          <p className="eyebrow">Step 2</p>
          <h2 className="font-display text-2xl text-umber">家教需求信息</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="label">学段 <span className="text-moss">必填</span></span>
              <input className="field" required value={form.grade} onChange={(event) => update("grade", event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">科目 <span className="text-moss">必填</span></span>
              <input className="field" required value={form.subject} onChange={(event) => update("subject", event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">预算区间 <span className="text-coffee/60">选填</span></span>
              <input className="field" value={form.hourlyRate} onChange={(event) => update("hourlyRate", event.target.value)} placeholder="例如：80-120元/小时，仅作沟通参考" />
            </label>
            <label className="grid gap-2">
              <span className="label">上课方式</span>
              <select className="field" value={form.location} onChange={(event) => update("location", event.target.value)}>
                {["线上", "线下", "均可"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="label">期望频次</span>
              <input className="field" value={form.frequency} onChange={(event) => update("frequency", event.target.value)} placeholder="例如：每周 2 次" />
            </label>
            <label className="grid gap-2">
              <span className="label">是否接受试课</span>
              <select className="field" value={form.trialLesson} onChange={(event) => update("trialLesson", event.target.value)}>
                {["接受试课沟通", "暂不确定", "不需要试课"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="soft-card p-7">
          <p className="eyebrow">Step 3</p>
          <h2 className="font-display text-2xl text-umber">具体困惑</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="label">孩子基础或当前问题 <span className="text-coffee/60">选填</span></span>
              <input className="field" value={form.studentLevel} onChange={(event) => update("studentLevel", event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">希望老师具备的经验</span>
              <input className="field" value={form.specialRequirements} onChange={(event) => update("specialRequirements", event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">可沟通时间</span>
              <input className="field" value={form.trialPaid} onChange={(event) => update("trialPaid", event.target.value)} placeholder="例如：工作日晚 8 点后" />
            </label>
            <label className="grid gap-2">
              <span className="label">是否允许学生/教师发起沟通</span>
              <select className="field" value={form.allowContact} onChange={(event) => update("allowContact", event.target.value)}>
                {["愿意", "暂不希望主动沟通"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="label">是否匿名展示</span>
              <select className="field" value={form.anonymous} onChange={(event) => update("anonymous", event.target.value)}>
                {["匿名展示", "展示昵称"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="label">希望大家帮忙判断什么</span>
              <input className="field" value={form.goal} onChange={(event) => update("goal", event.target.value)} />
            </label>
            <label className="grid gap-2 md:col-span-2">
              <span className="label">详细需求说明 <span className="text-moss">必填</span></span>
              <textarea className="field min-h-36" required value={form.detail} onChange={(event) => update("detail", event.target.value)} />
            </label>
          </div>
        </div>

        <button className="btn-primary w-fit" type="submit">发布家教需求</button>
      </form>
      <aside className="h-fit rounded-[24px] border border-coffee/10 bg-white/75 p-6 shadow-soft lg:sticky lg:top-24">
        <p className="eyebrow">发布预览</p>
        <h2 className="mt-3 font-display text-2xl text-umber">{form.title || "需求标题会显示在这里"}</h2>
        <div className="mt-5 grid gap-3 text-sm text-coffee">
          <div className="rounded-lg bg-cream/70 p-4">
            <p className="text-xs text-coffee/60">城市 / 区域</p>
            <p className="mt-1 font-medium text-umber">{form.city || "城市"}｜{form.school || "大致区域"}</p>
          </div>
          <div className="rounded-lg bg-cream/70 p-4">
            <p className="text-xs text-coffee/60">学段 / 科目</p>
            <p className="mt-1 font-medium text-umber">{form.grade || "学段"}｜{form.subject || "科目"}</p>
          </div>
          <div className="rounded-lg bg-cream/70 p-4">
            <p className="text-xs text-coffee/60">预算 / 方式 / 试课</p>
            <p className="mt-1 font-medium text-umber">{form.hourlyRate || "预算待补充"}｜{form.location || "方式待选"}｜{form.trialLesson}</p>
          </div>
          <div className="rounded-lg bg-sage/60 p-4">
            <p className="text-xs text-coffee/60">需求状态</p>
            <p className="mt-1 font-medium text-umber">可沟通</p>
          </div>
        </div>
        <p className="mt-5 text-xs leading-6 text-coffee/70">预览只展示公开摘要。请不要在标题和描述里填写私人联系方式或详细住址。</p>
      </aside>
      </div>
    </section>
  );
}
