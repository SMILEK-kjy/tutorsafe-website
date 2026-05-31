import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  const supportLinks = [
    { label: "站内沟通", to: "/messages" },
    { label: "合作", to: "/partnership" },
    { label: "关于我们", to: "/about" },
    { label: "平台说明", to: "/about" },
    { label: "使用边界", to: "/about" },
    { label: "内容整理包", to: "/experience-library?tab=paid" },
    { label: "城市行情专题", to: "/price-reference" },
    { label: "内容共创", to: "/partnership" }
  ];

  return (
    <footer className="border-t border-coffee/10 bg-umber text-paper">
      <div className="h-1 bg-[linear-gradient(90deg,#b58a52,#879169,#c98c65,#8c7b67)]" />
      <div className="container-page grid gap-9 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1.15fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-3xl text-sm leading-7 text-paper/80">
            TutorSafe 是家教信息透明化与前期沟通平台，帮助家长、大学生家教和独立教师在正式合作前查看资料、整理需求、发起站内沟通并确认初步意向。
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-paper">平台导航</h2>
          <div className="mt-4 grid gap-3 text-sm text-paper/75">
            <Link className="hover:text-[#f6e6b8]" to="/">首页</Link>
            <Link className="hover:text-sage" to="/community?tab=needs">家教需求</Link>
            <Link className="hover:text-linen" to="/independent-teachers">学生/教师</Link>
            <Link className="hover:text-[#f6e6b8]" to="/price-reference">价格参考</Link>
            <Link className="hover:text-[#ead8be]" to="/experience-library">经验库</Link>
            <Link className="hover:text-sage" to="/community?tab=community">互助社区</Link>
          </div>
        </div>
        <div>
          <h2 className="font-display text-xl text-paper">更多支持</h2>
          <div className="mt-4 grid gap-3 text-sm text-paper/75">
            {supportLinks.map((item) => (
              <Link className="hover:text-[#f6e6b8]" to={item.to} key={item.label}>{item.label}</Link>
            ))}
            <span>联系入口为原型展示，不提供真实客服服务。</span>
          </div>
        </div>
        <div>
          <h2 className="font-display text-xl text-paper">声明 / 温馨提示</h2>
          <p className="mt-4 text-sm leading-7 text-paper/75">
            TutorSafe 仅支持正式合作前的信息查看、公开资料展示、站内初步沟通和意向确认。平台不参与后续交易、费用结算或履约安排，也不对教学结果作承诺。
          </p>
          <p className="mt-3 text-sm leading-7 text-paper/75">
            请勿在公开内容中填写手机号、微信号、详细住址、身份证号等敏感信息。
          </p>
        </div>
      </div>
      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/60">
        © 2024 TutorSafe · 家教信息透明化与前期沟通平台 · 原型演示
      </div>
    </footer>
  );
}
