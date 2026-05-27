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
      >
        <div className="rounded-lg bg-sage/50 p-6">
          <p className="font-display text-2xl text-umber">信息标签</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["信息较完整", "信息待补充", "价格待确认", "试课信息待补充", "需求描述待完善"].map((tag) => (
              <span className="tag" key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </PageHero>

      <div className="mt-10 rounded-lg border border-coffee/10 bg-white/60 p-5 shadow-soft">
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
