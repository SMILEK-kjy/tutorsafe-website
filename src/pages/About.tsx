import PageHero from "../components/PageHero";

export default function About() {
  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="About"
        title="关于 TutorSafe"
        description="TutorSafe 是家教信息透明化平台。我们把互助社区、价格参考、经验库、发布求助与搜索放在一起，让家教双方在正式沟通前先看见更清楚的信息。"
        fileName="about-tutorsafe.jpg"
        imageAlt="温暖桌面和学习资料"
        purpose="TutorSafe 品牌介绍"
      />

      <div className="mt-16 grid gap-7 lg:grid-cols-3">
        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">解决的问题</h2>
          <ul className="mt-5 space-y-3 text-coffee">
            {["价格不透明", "信息差", "沟通信息缺失", "需求表达不完整"].map((item) => <li key={item}>· {item}</li>)}
          </ul>
        </div>
        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">我们提供</h2>
          <ul className="mt-5 space-y-3 text-coffee">
            {["互助社区", "站内沟通", "价格参考", "经验库", "发布求助", "搜索"].map((item) => <li key={item}>· {item}</li>)}
          </ul>
        </div>
        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">我们不提供</h2>
          <ul className="mt-5 space-y-3 text-coffee">
            {["支付", "真实撮合", "实名认证", "提分承诺"].map((item) => <li key={item}>· {item}</li>)}
          </ul>
        </div>
      </div>

      <div className="mt-10 rounded-[24px] bg-cream/70 p-7 text-coffee">
        <h2 className="font-display text-2xl text-umber">平台服务咨询</h2>
        <p className="mt-3">联系我们：400-800-1024</p>
        <p className="mt-3 text-sm leading-7 text-coffee">TutorSafe 仅提供信息展示与站内沟通服务，不参与家教交易，不处理课时费、押金、订单或履约。</p>
        <p className="mt-2 text-sm text-coffee/70">400-800-1024 为原型展示号码，仅用于商务合作与平台服务咨询示意，不提供真实客服服务。</p>
      </div>
    </section>
  );
}
