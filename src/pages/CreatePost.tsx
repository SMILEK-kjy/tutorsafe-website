import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/AuthContext";
import type { Post, PostType, UserRole } from "../types";
import { calculateCompleteness, getInfoTag, savePost } from "../utils/storage";

const initialForm = {
  title: "",
  role: "大学生" as UserRole,
  city: "",
  school: "",
  subject: "",
  grade: "",
  hourlyRate: "",
  settlement: "课后结算",
  trialLesson: "需要试课",
  trialPaid: "待沟通",
  location: "",
  frequency: "",
  goal: "",
  studentLevel: "",
  specialRequirements: "",
  detail: "",
  type: "价格咨询" as PostType
};

export default function CreatePost() {
  const [form, setForm] = useState(initialForm);
  const navigate = useNavigate();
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
      form.settlement,
      form.trialLesson,
      form.trialPaid,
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
      authorName: user?.nickname ?? "访客用户",
      authorId: user?.id,
      infoTag: getInfoTag(draft),
      commentsCount: 0,
      favoritesCount: 0,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    savePost(post);
    navigate(`/community/${post.id}`);
  };

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Create Post"
        title="发布家教信息求助"
        description="把价格、试课、需求和沟通信息写清楚，社区里的用户才能给出更有参考价值的补充视角。"
        fileName="create-post-hero.jpg"
        imageAlt="发布求助前整理桌面信息"
        purpose="发布求助前整理信息"
      />

      <div className="mt-10 grid gap-6 rounded-[24px] bg-sage/50 p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 className="font-display text-2xl text-umber">发布后可接收站内沟通意向</h2>
          <p className="mt-3 text-sm leading-7 text-coffee">
            站内沟通用于正式交易前确认需求、试课安排、价格参考和信息细节。TutorSafe 不参与课时费、押金、订单或履约。
          </p>
        </div>
        <Link className="btn-secondary" to="/messages">查看站内沟通</Link>
      </div>

      <form className="mt-10 grid gap-8" onSubmit={handleSubmit}>
        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">基础信息</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 md:col-span-2">
              <span className="label">标题</span>
              <input className="field" required value={form.title} onChange={(event) => update("title", event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">用户身份</span>
              <select className="field" value={form.role} onChange={(event) => update("role", event.target.value)}>
                {["大学生", "独立教师", "家长", "学生", "了解行情"].map((role) => <option key={role}>{role}</option>)}
              </select>
              {form.role === "独立教师" && (
                <p className="rounded-lg bg-linen/70 p-4 text-sm leading-7 text-coffee">
                  你可以描述自己的教学方向、经验内容、展示需求，或拿不准的教学沟通问题，例如试课流程如何设计、教学经验如何整理成文章、独立教师主页需要补充哪些信息。请不要发布接单广告、私人联系方式或交易型表达。
                </p>
              )}
            </label>
            <label className="grid gap-2">
              <span className="label">帖子类型</span>
              <select className="field" value={form.type} onChange={(event) => update("type", event.target.value)}>
                {["价格咨询", "试课沟通", "需求判断", "经验分享", "模板求助"].map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            {(["city", "school", "subject", "grade"] as const).map((key) => (
              <label className="grid gap-2" key={key}>
                <span className="label">{({ city: "城市", school: "学校", subject: "科目", grade: "年级" } as const)[key]}</span>
                <input className="field" required value={form[key]} onChange={(event) => update(key, event.target.value)} />
              </label>
            ))}
          </div>
        </div>

        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">价格信息</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {(["hourlyRate", "settlement", "trialLesson", "trialPaid"] as const).map((key) => (
              <label className="grid gap-2" key={key}>
                <span className="label">{({ hourlyRate: "课时费", settlement: "结算方式", trialLesson: "是否试课", trialPaid: "是否收费" } as const)[key]}</span>
                <input className="field" value={form[key]} onChange={(event) => update(key, event.target.value)} />
              </label>
            ))}
          </div>
        </div>

        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">沟通信息</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {(["location", "frequency", "goal", "studentLevel", "specialRequirements"] as const).map((key) => (
              <label className={`grid gap-2 ${key === "specialRequirements" ? "md:col-span-2" : ""}`} key={key}>
                <span className="label">
                  {({ location: "上课地点", frequency: "上课频率", goal: "辅导目标", studentLevel: "孩子基础", specialRequirements: "特殊要求" } as const)[key]}
                </span>
                <input className="field" value={form[key]} onChange={(event) => update(key, event.target.value)} />
              </label>
            ))}
            <label className="grid gap-2 md:col-span-2">
              <span className="label">详细描述</span>
              <textarea className="field min-h-36" required value={form.detail} onChange={(event) => update("detail", event.target.value)} />
            </label>
          </div>
        </div>

        <button className="btn-primary w-fit" type="submit">发布到互助社区</button>
      </form>
    </section>
  );
}
