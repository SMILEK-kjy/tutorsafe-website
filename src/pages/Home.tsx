import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HomePreviewColumns from "../components/HomePreviewColumns";
import ImageSlot from "../components/ImageSlot";
import SoftImageFrame from "../components/SoftImageFrame";
import { stats, testimonials } from "../data/mockData";

const slides = [
  {
    title: "家教需求广场",
    subtitle: "查看真实家教需求，先判断是否适合沟通。家长可以发布需求，学生/教师可以根据城市、学段、科目、预算和试课安排筛选感兴趣的信息。",
    button: "查看家教需求",
    to: "/community?tab=needs",
    image: "home-carousel-price.jpg"
  },
  {
    title: "学生/教师展示",
    subtitle: "让家长在沟通前先了解你。学生/教师可以展示可授课科目、教学经验、时间安排、沟通说明和参考报价。",
    button: "完善展示资料",
    to: "/independent-teachers",
    image: "home-carousel-community.jpg"
  },
  {
    title: "开学季家教沟通整理包",
    subtitle: "整理需求描述模板、试课确认清单、课后反馈模板和报价沟通建议，帮助双方在正式沟通前把关键信息说清楚。",
    button: "查看沟通整理包",
    to: "/experience-library?tab=paid",
    image: "home-carousel-experience.jpg",
    badge: "广告位 / 活动位"
  }
];

const paths = [
  {
    title: "家长路径",
    steps: "发布家教需求 -> 查看学生/教师资料 -> 发起站内沟通 -> 确认初步意向 -> 保存沟通记录",
    description: "适合正在寻找家教、想先了解价格和沟通信息的家长。你可以先发布需求，也可以先浏览学生/教师展示资料，再决定是否发起沟通。",
    to: "/create-post",
    button: "发布家教需求"
  },
  {
    title: "学生/教师路径",
    steps: "完善展示资料 -> 查看家长需求 -> 发起沟通 -> 判断是否适合继续聊 -> 确认初步意向",
    description: "适合大学生家教和独立教师。你可以展示自己的可授课科目、教学经验、时间安排和参考报价，也可以主动查看家长需求。",
    to: "/independent-teachers",
    button: "完善展示资料"
  },
  {
    title: "只想了解行情",
    steps: "搜索价格参考 -> 查看经验库 -> 进入社区讨论 -> 收藏有用内容",
    description: "适合暂时不急着沟通，只想了解家教价格、试课安排、沟通话术和经验内容的用户。",
    to: "/price-reference",
    button: "查看价格参考"
  }
];

const hotSearches = [
  "南昌初中数学",
  "小学英语价格",
  "大学生家教报价",
  "试课前问什么",
  "家长需求怎么写",
  "课后反馈模板",
  "可线上授课老师",
  "南昌大学周边家教"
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

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const query = keyword.trim();
    if (query) navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <section className="container-page grid items-center gap-10 py-10 lg:grid-cols-[0.96fr_1.04fr] lg:py-14">
        <div>
          <p className="eyebrow">TutorSafe｜家教信息透明化与前期沟通平台</p>
          <h1 className="mt-4 font-display text-4xl leading-tight text-umber md:text-6xl">让家教沟通从信息透明开始</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-coffee">
            TutorSafe 帮助家长、大学生家教与独立教师在正式合作前，查看价格参考、整理需求信息、展示教学资料，并完成初步沟通与意向确认。
          </p>
          <p className="mt-4 rounded-[18px] bg-sage/45 px-4 py-3 text-sm leading-7 text-coffee">
            TutorSafe 不参与交易、不提供担保，仅帮助双方在正式合作前把价格、需求、时间和试课安排说清楚。
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link className="btn-primary justify-between px-5" to="/create-post">
              <span>家长入口</span>
              <span>发布家教需求</span>
            </Link>
            <Link className="btn-primary justify-between bg-moss px-5 hover:bg-olive" to="/independent-teachers">
              <span>学生/教师入口</span>
              <span>浏览学生/教师</span>
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <Link className="btn-secondary px-4 py-2" to="/price-reference">查看价格参考</Link>
            <Link className="btn-secondary px-4 py-2" to="/independent-teachers#profile-form">完善展示资料</Link>
          </div>
          <form className="mt-7 rounded-[22px] border border-coffee/10 bg-white/75 p-3 shadow-soft" onSubmit={handleSearch}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                className="field"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="搜索需求、学生/教师、价格、经验或社区帖子"
              />
              <button className="btn-primary shrink-0" type="submit">全站搜索</button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {hotSearches.map((item) => (
                <button
                  className="rounded-full bg-cream/80 px-3 py-1.5 text-xs text-coffee transition hover:bg-sage/70"
                  key={item}
                  onClick={() => navigate(`/search?q=${encodeURIComponent(item)}`)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </form>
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
          <div className="absolute -bottom-5 left-5 right-5 rounded-[20px] bg-paper/90 p-5 shadow-soft backdrop-blur">
            <p className="font-display text-xl text-umber">正式合作前，先把关键信息说清楚</p>
            <p className="mt-2 text-sm leading-6 text-coffee">价格、时间、试课、需求与初步意向，都可以在站内先整理留存。</p>
          </div>
        </div>
      </section>

      <section className="container-page section-gap">
        <div className="grid gap-5 md:grid-cols-4">
          {stats.map((item) => (
            <div className="soft-card p-6 text-center" key={item.label}>
              <div className="font-display text-3xl text-umber">{item.value}</div>
              <p className="mt-3 text-sm text-coffee">{item.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-coffee/70">以上为原型示例信息，用于展示产品结构与页面链路。</p>
      </section>

      <section className="container-page section-gap">
        <div className="max-w-3xl">
          <p className="eyebrow">Start Path</p>
          <h2 className="title-section mt-3">双方如何开始一次更清楚的家教沟通？</h2>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {paths.map((item) => (
            <article className="soft-card p-7" key={item.title}>
              <h3 className="font-display text-2xl text-umber">{item.title}</h3>
              <p className="mt-4 rounded-lg bg-cream/70 p-4 text-sm leading-7 text-moss">{item.steps}</p>
              <p className="mt-4 text-sm leading-7 text-coffee">{item.description}</p>
              <Link className="mt-6 inline-flex text-sm font-medium text-moss" to={item.to}>{item.button} →</Link>
            </article>
          ))}
        </div>
      </section>

      <BusinessCarousel />

      <HomePreviewColumns />

      <section className="container-page section-gap">
        <h2 className="title-section text-center">他们这样使用 TutorSafe</h2>
        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div className="soft-card p-7" key={item.role}>
              <p className="tag w-fit">{item.role}</p>
              <blockquote className="mt-5 font-display text-2xl leading-snug text-umber">“{item.quote}”</blockquote>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-coffee/70">评价为原型示例文案，仅用于展示页面效果。</p>
      </section>

      <section className="container-page pb-24">
        <div className="rounded-[28px] bg-umber px-7 py-12 text-paper shadow-soft md:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_160px_auto] lg:items-center">
            <div>
              <h2 className="font-display text-3xl leading-tight md:text-4xl">准备开始一次更清楚的家教沟通？</h2>
              <p className="mt-4 text-paper/80">
                先查看价格参考、发布需求或完善展示资料，让双方在正式合作前把价格、时间、需求和试课安排说清楚。
              </p>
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
              <Link className="rounded-full bg-paper px-6 py-3 text-sm font-medium text-umber" to="/create-post">发布家教需求</Link>
              <Link className="rounded-full border border-paper/40 px-6 py-3 text-sm font-medium" to="/independent-teachers">完善展示资料</Link>
              <Link className="rounded-full border border-paper/40 px-6 py-3 text-sm font-medium" to="/price-reference">查看价格参考</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
