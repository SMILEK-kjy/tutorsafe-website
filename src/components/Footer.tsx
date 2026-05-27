import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  const supportLinks = [
    { label: "高级教学包", to: "/experience-library?tab=paid" },
    { label: "站内沟通", to: "/messages" },
    { label: "独立教师展示", to: "/independent-teachers" },
    { label: "增值曝光服务", to: "/independent-teachers" },
    { label: "城市行情报告", to: "/price-reference" },
    { label: "品牌合作", to: "/partnership" },
    { label: "商务合作", to: "/partnership" },
    { label: "内容共创", to: "/partnership" }
  ];

  return (
    <footer className="border-t border-coffee/10 bg-umber text-paper">
      <div className="container-page grid gap-9 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1.15fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-3xl text-sm leading-7 text-paper/80">
            TutorSafe 当前为作品集原型官网，主要提供家教信息展示、价格参考、经验内容、站内沟通、独立教师展示与商务合作入口。
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-paper">平台导航</h2>
          <div className="mt-4 grid gap-3 text-sm text-paper/75">
            <Link to="/">首页</Link>
            <Link to="/community">互助社区</Link>
            <Link to="/price-reference">价格参考</Link>
            <Link to="/experience-library">经验库</Link>
            <Link to="/messages">站内沟通</Link>
            <Link to="/independent-teachers">独立教师</Link>
            <Link to="/about">关于我们</Link>
          </div>
        </div>
        <div>
          <h2 className="font-display text-xl text-paper">更多支持</h2>
          <div className="mt-4 grid gap-3 text-sm text-paper/75">
            {supportLinks.map((item) => (
              <Link to={item.to} key={item.label}>{item.label}</Link>
            ))}
            <span>联系我们：400-800-1024</span>
          </div>
        </div>
        <div>
          <h2 className="font-display text-xl text-paper">声明 / 温馨提示</h2>
          <p className="mt-4 text-sm leading-7 text-paper/75">
            TutorSafe 仅提供信息展示与站内沟通服务，不提供家教交易撮合，不处理家长与教师之间的课时费、押金、订单或履约。平台商业化服务仅限信息展示、内容产品、增值曝光和品牌合作。
          </p>
          <p className="mt-3 text-sm leading-7 text-paper/75">
            400-800-1024 为原型展示号码，仅用于商务合作与平台服务咨询示意，不提供真实客服服务。
          </p>
        </div>
      </div>
      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/60">
        © 2024 TutorSafe · 家教信息透明化平台 · 原型演示
      </div>
    </footer>
  );
}
