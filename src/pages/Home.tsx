import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HomePreviewColumns from "../components/HomePreviewColumns";
import ImageSlot from "../components/ImageSlot";
import SoftImageFrame from "../components/SoftImageFrame";
import { stats, testimonials } from "../data/mockData";

const slides = [
  {
    title: "不同城市，不同学校，家教价格可能差很多",
    subtitle: "先查看同城同校价格区间，再决定如何报价或沟通。",
    button: "查看价格参考",
    to: "/price-reference",
    image: "home-carousel-price.jpg"
  },
  {
    title: "拿不准的家教信息，先问问大家",
    subtitle: "在互助社区发布价格咨询、试课沟通和需求判断问题，参考更多用户经验。",
    button: "进入互助社区",
    to: "/community",
    image: "home-carousel-community.jpg"
  },
  {
    title: "开学季家教信息透明计划",
    subtitle: "开放首页活动位、城市行情专题与内容共创，让教育信息被更清楚地展示。",
    button: "查看合作方式",
    to: "/partnership",
    image: "home-carousel-experience.jpg",
    badge: "活动位 / 合作位"
  }
];

function BusinessCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section className="container-page section-gap">
      <div className="relative min-h-[380px] overflow-hidden rounded-[30px] bg-linen text-paper shadow-[0_24px_70px_rgba(86,62,38,0.12)]">
        <ImageSlot
          fileName={slide.image}
          alt=""
          purpose={slide.title}
          size="1600 × 900"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(79,66,55,0.88),rgba(125,96,68,0.56),rgba(251,247,239,0.12))]" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_80%_40%,rgba(251,247,239,0.28),transparent_48%)]" />
        <div className="relative flex min-h-[380px] max-w-2xl flex-col justify-center p-8 md:p-12">
          {slide.badge && <span className="mb-4 w-fit rounded-full bg-paper/20 px-3 py-1 text-xs">{slide.badge}</span>}
          <h2 className="font-display text-3xl leading-tight md:text-4xl">{slide.title}</h2>
          <p className="mt-5 text-base leading-8 text-paper/80">{slide.subtitle}</p>
          <Link className="mt-8 w-fit rounded-full bg-paper px-6 py-3 text-sm font-medium text-umber" to={slide.to}>
            {slide.button}
          </Link>
        </div>
        <button
          aria-label="上一屏"
          className="absolute left-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-paper/20 text-xl md:block"
          onClick={() => setActive((active - 1 + slides.length) % slides.length)}
          type="button"
        >
          ‹
        </button>
        <button
          aria-label="下一屏"
          className="absolute right-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-paper/20 text-xl md:block"
          onClick={() => setActive((active + 1) % slides.length)}
          type="button"
        >
          ›
        </button>
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((item, index) => (
            <button
              aria-label={`切换到${item.title}`}
              className={`h-2.5 rounded-full transition-all ${index === active ? "w-8 bg-paper" : "w-2.5 bg-paper/50"}`}
              key={item.title}
              onClick={() => setActive(index)}
              type="button"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const identityEntries = [
  {
    title: "我是大学生",
    concern: "怎么报价？试课前问什么？",
    path: "查价格 → 看经验 → 发布求助",
    button: "查看接单参考",
    image: "home-entry-student.jpg",
    to: "/experience-library",
    icon: "student",
    tone: "text-[#a9653f]",
    bg: "bg-[#f4dfcf]"
  },
  {
    title: "我是独立教师",
    concern: "如何展示教学经验？怎样获得更多曝光？",
    path: "完善主页 → 沉淀经验 → 申请曝光",
    button: "了解教师展示",
    image: "home-entry-independent-teacher.jpg",
    to: "/independent-teachers",
    icon: "teacher",
    tone: "text-goldbrown",
    bg: "bg-linen"
  },
  {
    title: "我是家长",
    concern: "需求怎么写？价格是否合理？",
    path: "看模板 → 查价格 → 发帖咨询",
    button: "查看需求模板",
    image: "home-entry-parent.jpg",
    to: "/experience-library",
    icon: "parent",
    tone: "text-moss",
    bg: "bg-sage"
  },
  {
    title: "我想了解行情",
    concern: "不同城市价格？学校周边行情？",
    path: "搜城市 → 看价格 → 看讨论",
    button: "查看价格参考",
    image: "home-entry-price.jpg",
    to: "/price-reference",
    icon: "price",
    tone: "text-goldbrown",
    bg: "bg-[#f2dfc3]"
  }
];

const businessServices = [
  {
    title: "独立教师增值曝光",
    description: "为长期教学者提供主页展示、经验内容沉淀和城市 / 科目页面展示机会。",
    button: "了解展示方案",
    to: "/independent-teachers",
    tone: "text-[#a9653f]",
    bg: "bg-[#f4dfcf]"
  },
  {
    title: "高级教学包",
    description: "围绕高中语文、初中数学、作文反馈等方向沉淀更专业的教学经验内容。",
    button: "查看高级教学包",
    to: "/experience-library?tab=paid",
    tone: "text-goldbrown",
    bg: "bg-linen"
  },
  {
    title: "品牌 / 商务合作",
    description: "面向家教机构、教育品牌和校园社群开放内容共创、专题展示和品牌合作。",
    button: "查看合作方式",
    to: "/partnership",
    tone: "text-moss",
    bg: "bg-sage"
  }
];

const testimonialMeta = {
  大学生: {
    note: "先看价格，再准备沟通清单",
    tone: "text-[#a9653f]",
    bg: "bg-[#f4dfcf]",
    icon: "book"
  },
  独立教师: {
    note: "把教学经验沉淀成展示内容",
    tone: "text-goldbrown",
    bg: "bg-linen",
    icon: "teacher"
  },
  家长: {
    note: "用模板把需求写得更清楚",
    tone: "text-moss",
    bg: "bg-sage",
    icon: "list"
  },
} as const;

function ServiceIcon({ className = "" }: { className?: string }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-full ${className}`}>
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 5.5h12v13H6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8.5 9h7M8.5 12h4.5M8.5 15h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function IdentityIcon({ type, className = "" }: { type: string; className?: string }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-full ${className}`}>
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {type === "student" && (
          <>
            <path d="M5.5 5.5c2.8-.7 5-.3 6.5 1.2 1.5-1.5 3.7-1.9 6.5-1.2v12.8c-2.8-.7-5-.3-6.5 1.2-1.5-1.5-3.7-1.9-6.5-1.2V5.5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12 7v12M8 10h2M14 10h2M8 13h2M14 13h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
        {type === "teacher" && (
          <>
            <path d="M6 5.5h12v13H6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M8.5 9h7M8.5 12h4.5M8.5 15h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M16.5 5.5l2-2v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {type === "parent" && (
          <>
            <path d="M7 4.5h10a2 2 0 012 2v13H5v-13a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8.5 9h7M8.5 12.5h7M8.5 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}
        {type === "price" && (
          <>
            <path d="M5 5h14v14H5z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 9h8M8 13h3M14 13h2M8 17h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}
      </svg>
    </span>
  );
}

function TestimonialIcon({ role }: { role: string }) {
  const meta = testimonialMeta[role as keyof typeof testimonialMeta] ?? testimonialMeta["大学生"];

  return (
    <span className={`flex h-14 w-14 items-center justify-center rounded-full ${meta.bg} ${meta.tone}`}>
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {meta.icon === "book" && (
          <>
            <path d="M5.5 5.5c2.8-.7 5-.3 6.5 1.2 1.5-1.5 3.7-1.9 6.5-1.2v12.8c-2.8-.7-5-.3-6.5 1.2-1.5-1.5-3.7-1.9-6.5-1.2V5.5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12 7v12M8 10h2M14 10h2M8 13h2M14 13h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
        {meta.icon === "list" && (
          <>
            <path d="M7 4.5h10a2 2 0 012 2v13H5v-13a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8.5 9h7M8.5 12.5h7M8.5 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M9 4.5a3 3 0 016 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {meta.icon === "teacher" && (
          <>
            <path d="M6 5.5h12v13H6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M8.5 9h7M8.5 12h4.5M8.5 15h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M16.5 5.5l2-2v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <section className="container-page grid items-center gap-12 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:py-24">
        <div>
          <p className="eyebrow">TutorSafe｜家教信息透明化平台</p>
          <h1 className="mt-5 font-display text-5xl leading-tight text-umber md:text-6xl">让家教信息更透明</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-coffee">
            TutorSafe 通过互助社区、价格参考和经验内容，帮助大学生、独立教师与家长在正式沟通前，更清楚地了解价格、需求、试课安排和沟通要点。
          </p>
          <p className="mt-5 text-sm text-moss">城市行情参考｜学校周边价格｜发帖求助交流｜家教经验沉淀</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="btn-primary" to="/price-reference">查看价格参考</Link>
            <Link className="btn-secondary" to="/community">进入互助社区</Link>
          </div>
        </div>
        <div className="relative">
          <SoftImageFrame
            fileName="hero-study-desk.jpg"
            alt="温暖书桌、书本、便签和咖啡杯"
            purpose="首页首屏书桌场景"
            size="1920 × 1080"
            variant="hero"
            fade="left"
          />
          <div className="absolute -bottom-6 left-6 right-6 rounded-[20px] bg-paper/90 p-5 shadow-soft backdrop-blur">
            <p className="font-display text-xl text-umber">先理解信息，再开始沟通</p>
            <p className="mt-2 text-sm leading-6 text-coffee">把价格、需求和试课安排放在同一个清楚的参考环境里。</p>
          </div>
        </div>
      </section>

      <section className="container-page section-gap">
        <div className="text-center">
          <h2 className="title-section">我们正在沉淀更清楚的家教信息网络</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {stats.map((item) => (
            <div className="soft-card p-6 text-center" key={item.label}>
              <div className="font-display text-4xl text-umber">{item.value}</div>
              <p className="mt-3 text-sm text-coffee">{item.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-coffee/70">以上为官网原型演示数据，仅用于展示产品结构与品牌表达。</p>
      </section>

      <BusinessCarousel />

      <section className="container-page section-gap">
        <div className="max-w-3xl">
          <h2 className="title-section">不同用户，可以从不同入口开始</h2>
          <p className="mt-5 leading-8 text-coffee">
            无论你是准备做家教的大学生、长期沉淀教学内容的独立教师、正在了解行情的家长，还是希望获得更多前期判断依据的用户，都可以先从价格、需求和经验内容出发。
          </p>
        </div>
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {identityEntries.map((item) => (
            <Link className="group rounded-[24px] border border-coffee/10 bg-white/70 p-5 shadow-soft transition hover:-translate-y-0.5 hover:bg-white" to={item.to} key={item.title}>
              <SoftImageFrame
                fileName={item.image}
                alt={item.title}
                purpose={item.title}
                size="1200 × 900"
                variant="card"
                className="shadow-none"
              />
              <div className="pt-6">
                <div className="flex items-center gap-3">
                  <IdentityIcon type={item.icon} className={`${item.bg} ${item.tone}`} />
                  <h3 className="font-display text-2xl text-umber">{item.title}</h3>
                </div>
                <p className="mt-3 text-sm text-coffee">关心：{item.concern}</p>
                <p className="mt-2 text-sm text-moss">推荐路径：{item.path}</p>
                <span className="mt-5 inline-flex text-sm font-medium text-moss">{item.button} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page section-gap">
        <div className="grid items-start gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <p className="eyebrow">Platform Services</p>
            <h2 className="title-section mt-3">从信息参考，到教学内容与展示服务</h2>
            <p className="mt-5 leading-8 text-coffee">
              TutorSafe 不直接撮合家教交易，而是通过独立教师展示、教学经验内容和教育品牌合作，帮助长期教学者与教育内容方获得更清晰的展示空间。
            </p>
            <div className="mt-8">
              <SoftImageFrame
                fileName="home-entry-independent-teacher.jpg"
                alt="TutorSafe 平台服务与合作展示"
                purpose="平台服务与合作展示"
                size="1400 × 860"
                variant="card"
                className="shadow-none"
              />
            </div>
          </div>
          <div className="grid gap-5">
            {businessServices.map((item) => (
              <Link className="group rounded-[22px] border border-coffee/10 bg-white/70 p-6 shadow-soft transition hover:-translate-y-0.5 hover:bg-white" key={item.title} to={item.to}>
                <div className="flex items-start gap-4">
                  <ServiceIcon className={`${item.bg} ${item.tone}`} />
                  <div>
                    <h3 className="font-display text-2xl text-umber">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-coffee">{item.description}</p>
                    <span className="mt-5 inline-flex text-sm font-medium text-moss">{item.button} →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomePreviewColumns />

      <section className="container-page section-gap">
        <h2 className="title-section text-center">他们这样使用 TutorSafe</h2>
        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div className="soft-card p-7" key={item.role}>
              <div className="flex items-center gap-4">
                <TestimonialIcon role={item.role} />
                <div>
                  <p className="font-display text-2xl text-umber">{item.role}</p>
                  <p className="mt-1 text-xs text-coffee/70">{testimonialMeta[item.role as keyof typeof testimonialMeta]?.note}</p>
                </div>
              </div>
              <blockquote className="mt-4 font-display text-2xl leading-snug text-umber">“{item.quote}”</blockquote>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-coffee/70">评价为原型示例文案，仅用于展示页面效果。</p>
      </section>

      <section className="container-page pb-24">
        <div className="rounded-[28px] bg-umber px-7 py-12 text-paper shadow-soft md:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_160px_auto] lg:items-center">
            <div>
              <h2 className="font-display text-3xl leading-tight md:text-4xl">想了解一条家教信息是否值得继续沟通？</h2>
              <p className="mt-4 text-paper/80">先看看同城同校的价格参考，再去互助社区问问大家。</p>
            </div>
            <div className="hidden h-24 overflow-hidden rounded-[22px] border border-paper/20 shadow-[0_18px_48px_rgba(0,0,0,0.18)] lg:block">
              <ImageSlot
                fileName="home-preview-community.jpg"
                alt=""
                purpose="底部 CTA 站内沟通场景"
                size="900 × 560"
                className="h-full w-full object-cover object-center opacity-90"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className="rounded-full bg-paper px-6 py-3 text-sm font-medium text-umber" to="/community">进入互助社区</Link>
              <Link className="rounded-full border border-paper/40 px-6 py-3 text-sm font-medium" to="/price-reference">查看价格参考</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
