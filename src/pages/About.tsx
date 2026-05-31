import PageHero from "../components/PageHero";

const provides = ["家教需求展示", "学生/教师展示资料", "价格参考", "经验内容", "社区讨论", "初步沟通与意向确认", "沟通记录保存"];
const boundaries = ["不提供 AI 风险检测", "不提供实名认证", "不提供交易撮合", "不提供支付或押金托管", "不提供课时订单", "不提供履约担保", "不承诺教学效果或提分结果"];

export default function About() {
  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="About"
        title="关于 TutorSafe"
        description="TutorSafe 是面向家长、大学生家教和独立教师的家教信息透明化与前期沟通平台，帮助双方在正式合作前查看资料、整理需求、沟通信息并确认初步意向。"
        fileName="about-tutorsafe.jpg"
        imageAlt="温暖桌面和学习资料"
        purpose="TutorSafe 品牌介绍"
      />

      <div className="mt-16 grid gap-7 lg:grid-cols-3">
        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">解决的问题</h2>
          <ul className="mt-5 space-y-3 text-coffee">
            {["价格区间不清楚", "需求表达不完整", "公开资料缺少结构", "正式合作前沟通留存不足"].map((item) => <li key={item}>· {item}</li>)}
          </ul>
        </div>
        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">我们提供</h2>
          <ul className="mt-5 space-y-3 text-coffee">
            {provides.map((item) => <li key={item}>· {item}</li>)}
          </ul>
        </div>
        <div className="soft-card p-7">
          <h2 className="font-display text-2xl text-umber">我们不提供</h2>
          <ul className="mt-5 space-y-3 text-coffee">
            {boundaries.map((item) => <li key={item}>· {item}</li>)}
          </ul>
        </div>
      </div>

      <div className="mt-10 rounded-[24px] bg-cream/70 p-7 text-coffee">
        <h2 className="font-display text-2xl text-umber">使用边界</h2>
        <p className="mt-3 text-sm leading-7 text-coffee">
          TutorSafe 仅用于正式合作前的信息展示、资料整理、站内初步沟通与意向确认。平台不参与后续交易、费用结算或履约安排，也不对教学能力、身份真实性和教学结果进行背书或担保。
        </p>
        <p className="mt-3 text-sm leading-7 text-coffee">
          请勿在公开内容中填写手机号、微信号、详细住址、身份证号等敏感信息；双方如需继续线下合作，应自行核实关键信息并谨慎判断。
        </p>
      </div>
    </section>
  );
}
