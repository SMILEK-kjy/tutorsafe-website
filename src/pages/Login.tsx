import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SoftImageFrame from "../components/SoftImageFrame";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    login(email);
    navigate("/profile");
  };

  return (
    <section className="container-page section-gap">
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
        <SoftImageFrame
          fileName="hero-study-desk.jpg"
          alt="登录页学习角落"
          purpose="登录后查看个人记录"
          size="1200 × 900"
          variant="pageHero"
          fade="left"
        />
        <div className="soft-card p-8">
          <p className="eyebrow">Login</p>
          <h1 className="title-section mt-3">登录</h1>
          <p className="mt-4 text-sm leading-7 text-coffee">
            登录后，你可以保存需求、管理展示资料、收藏价格参考，并查看自己的沟通记录。
          </p>
          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            <label className="grid gap-2">
              <span className="label">邮箱</span>
              <input className="field" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label className="grid gap-2">
              <span className="label">密码</span>
              <input className="field" required type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
            </label>
            <button className="btn-primary" type="submit">登录</button>
          </form>
          <p className="mt-5 text-sm text-coffee">还没有账号？<Link className="text-moss" to="/register">注册</Link></p>
        </div>
      </div>
    </section>
  );
}
