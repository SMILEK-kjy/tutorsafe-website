import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import SoftImageFrame from "../components/SoftImageFrame";
import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../types";
import { getImageSrc } from "../utils/images";

export default function Register() {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("了解行情");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    register({ nickname, email, role });
    navigate("/profile");
  };

  return (
    <section className="container-page section-gap">
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="soft-card p-8">
          <p className="eyebrow">Register</p>
          <h1 className="title-section mt-3">注册</h1>
          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            <label className="grid gap-2">
              <span className="label">昵称</span>
              <input className="field" required value={nickname} onChange={(event) => setNickname(event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">邮箱</span>
              <input className="field" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">密码</span>
              <input className="field" required type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">用户身份</span>
              <select className="field" value={role} onChange={(event) => setRole(event.target.value as UserRole)}>
                {["大学生", "独立教师", "家长", "学生", "了解行情"].map((item) => <option key={item}>{item}</option>)}
              </select>
              {role === "独立教师" && (
                <p className="rounded-lg bg-linen/70 p-4 text-sm leading-7 text-coffee">
                  独立教师适合长期从事家教、学科辅导或教学内容沉淀，希望建立展示页、沉淀经验内容或申请增值曝光的用户。
                </p>
              )}
            </label>
            <button className="btn-primary" type="submit">注册</button>
          </form>
        </div>
        <SoftImageFrame
          src={getImageSrc("register-notes.jpg")}
          alt="注册页笔记"
          placeholderName="register-notes.jpg"
          suggestedSize="1200 × 900"
          variant="pageHero"
          fade="left"
        />
      </div>
    </section>
  );
}
