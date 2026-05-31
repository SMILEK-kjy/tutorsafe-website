import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import PostCard from "../components/PostCard";
import { cities, grades, postTypes, roles, schools, subjects } from "../data/mockData";
import { getAllPosts } from "../utils/storage";

const filterGroups = [
  ["城市", "city", cities],
  ["区域 / 学校周边", "school", schools],
  ["身份类型", "role", roles],
  ["问题类型", "type", postTypes],
  ["学段", "grade", grades],
  ["科目", "subject", subjects]
] as const;

const needTags = ["可沟通", "已有初步意向", "暂停沟通", "接受试课沟通", "可线上沟通"];
const communityTopics = ["价格求助", "试课沟通", "家长需求", "大学生家教经验", "课后反馈", "信息确认"];

export default function Community() {
  const [params, setParams] = useSearchParams();
  const currentTab = params.get("tab") === "community" ? "community" : "needs";
  const [filters, setFilters] = useState<Record<string, string>>({});
  const posts = useMemo(() => getAllPosts(), []);
  const filteredPosts = posts.filter((post) =>
    filterGroups.every(([, key]) => !filters[key] || filters[key] === "全部" || post[key] === filters[key])
  );
  const visiblePosts = currentTab === "needs"
    ? filteredPosts.filter((post) => post.role === "家长" || post.type === "家教需求" || post.type === "家长需求")
    : filteredPosts;
  const heroTitle = currentTab === "needs" ? "家教需求广场" : "家教互助社区";
  const heroDescription = currentTab === "needs"
    ? "家长可以发布城市、区域、学段、科目、预算、试课安排和孩子基础；学生/教师可以先查看公开需求，再判断是否发起站内沟通。"
    : "围绕价格求助、试课沟通、需求描述、大学生家教经验、课后反馈和信息确认，补充更多前期判断视角。";

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow={currentTab === "needs" ? "Tutoring Needs" : "Community"}
        title={heroTitle}
        description={heroDescription}
        fileName="community-hero-discussion.jpg"
        imageAlt="学生讨论家教信息"
        purpose="家教需求与社区讨论场景"
        tone="community"
      >
        <div className="panel-community p-6">
          <p className="font-display text-2xl text-umber">{currentTab === "needs" ? "需求状态" : "社区分类"}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(currentTab === "needs" ? needTags : communityTopics).map((tag) => (
              <span className="tag-community" key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </PageHero>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          className={`rounded-full px-5 py-2.5 text-sm font-medium ${currentTab === "needs" ? "bg-umber text-paper" : "bg-white/70 text-umber"}`}
          onClick={() => setParams({ tab: "needs" })}
          type="button"
        >
          家教需求
        </button>
        <button
          className={`rounded-full px-5 py-2.5 text-sm font-medium ${currentTab === "community" ? "bg-umber text-paper" : "bg-white/70 text-umber"}`}
          onClick={() => setParams({ tab: "community" })}
          type="button"
        >
          互助社区
        </button>
      </div>

      <div className="mt-8 rounded-[24px] bg-sage/40 p-5 text-sm leading-7 text-coffee">
        TutorSafe 仅用于正式合作前的信息展示与初步沟通，不参与后续交易、课时结算或履约担保。请勿在公开内容中填写手机号、微信号、详细住址、身份证号等敏感信息。
      </div>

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
        <p className="text-sm text-coffee">共找到 {visiblePosts.length} 条{currentTab === "needs" ? "家教需求" : "讨论内容"}</p>
        <Link className="btn-primary" to="/create-post">{currentTab === "needs" ? "发布家教需求" : "发布我的问题"}</Link>
      </div>

      <div className="mt-8 grid gap-7 lg:grid-cols-2">
        {visiblePosts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </section>
  );
}
