import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import PostCard from "../components/PostCard";
import { cities, grades, postTypes, roles, schools, subjects } from "../data/mockData";
import { getAllPosts } from "../utils/storage";

const filterGroups = [
  ["城市", "city", cities],
  ["学校", "school", schools],
  ["用户身份", "role", roles],
  ["帖子类型", "type", postTypes],
  ["年级", "grade", grades],
  ["科目", "subject", subjects]
] as const;

const hotTopics = ["试课前应该确认什么", "价格是否合理", "需求怎么写清楚", "独立教师展示信息怎么看"];

export default function Community() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const posts = useMemo(() => getAllPosts(), []);
  const filteredPosts = posts.filter((post) =>
    filterGroups.every(([, key]) => !filters[key] || filters[key] === "全部" || post[key] === filters[key])
  );

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Community"
        title="家教互助社区"
        description="看看其他用户遇到过哪些家教问题，也可以发布你的疑问，让大家一起补充判断视角。"
        fileName="community-hero-discussion.jpg"
        imageAlt="学生讨论家教信息"
        purpose="社区讨论场景"
        tone="community"
      >
        <div className="panel-community p-6">
          <p className="font-display text-2xl text-umber">信息标签</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["信息较完整", "信息待补充", "价格待确认", "试课信息待补充", "需求描述待完善"].map((tag) => (
              <span className="tag-community" key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="mt-10 grid gap-4 rounded-[28px] bg-sage/35 p-5 md:grid-cols-4">
        {hotTopics.map((topic, index) => (
          <div className="rounded-[20px] border border-[#879169]/15 bg-white/70 p-5" key={topic}>
            <span className="tag-community">热门问题 {index + 1}</span>
            <p className="mt-4 font-display text-xl leading-snug text-umber">{topic}</p>
            <p className="mt-3 text-xs text-coffee/70">适合在正式沟通前补充判断视角。</p>
          </div>
        ))}
      </section>

      <div className="mt-10 panel-community p-5">
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {filterGroups.map(([label, key, options]) => (
            <label className="grid gap-2" key={key}>
              <span className="label">{label}</span>
              <select
                className="field py-2.5"
                value={filters[key] ?? "全部"}
                onChange={(event) => setFilters((current) => ({ ...current, [key]: event.target.value }))}
              >
                {options.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-4">
        <p className="text-sm text-coffee">共找到 {filteredPosts.length} 条帖子</p>
        <Link className="btn-primary" to="/create-post">发布到互助社区</Link>
      </div>

      <div className="mt-8 grid gap-7 lg:grid-cols-2">
        {filteredPosts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </section>
  );
}
