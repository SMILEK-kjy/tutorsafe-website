import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import PostCard from "../components/PostCard";
import { libraryContents, priceItems } from "../data/mockData";
import { getAllPosts } from "../utils/storage";

const includes = (source: string, keyword: string) => source.toLowerCase().includes(keyword.toLowerCase());

const independentResources = [
  {
    title: "独立教师展示",
    summary: "了解独立教师主页、教学经验沉淀、增值曝光和站内沟通边界。",
    to: "/independent-teachers",
    keywords: "独立教师 教师展示 增值曝光 教师主页 教学经验沉淀 展示页"
  },
  {
    title: "独立教师主页搭建指南",
    summary: "在经验库高级教学包中查看独立教师主页结构和展示申请材料样例。",
    to: "/experience-library/pack-independent-profile-guide",
    keywords: "独立教师 教师主页 教学包 高级教学包 增值曝光 内容沉淀"
  }
];

export default function SearchResults() {
  const [params] = useSearchParams();
  const keyword = params.get("q")?.trim() ?? "";
  const posts = getAllPosts().filter((post) =>
    includes([post.title, post.role, post.city, post.school, post.subject, post.grade, post.detail, post.type].join(" "), keyword)
  );
  const prices = priceItems.filter((item) =>
    includes([item.city, item.school, item.grade, item.subject, item.priceRange, item.note].join(" "), keyword)
  );
  const resultArticles = libraryContents.filter((article) =>
    includes([
      article.title,
      article.category,
      article.contentType ?? "免费经验",
      article.targetUser,
      article.summary,
      article.contentDirection ?? "",
      article.useCase ?? ""
    ].join(" "), keyword)
  );
  const resources = independentResources.filter((item) => includes([item.title, item.summary, item.keywords].join(" "), keyword));
  const isEmpty = !posts.length && !prices.length && !resultArticles.length && !resources.length;

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Search"
        title={`你正在搜索：“${keyword || "关键词"}”`}
        description="搜索范围包括互助社区帖子、价格参考、经验库内容和独立教师相关内容。"
        fileName="parent-student-notes.jpg"
        imageAlt="搜索笔记和资料"
        purpose="搜索资料与笔记"
      />

      {isEmpty ? (
        <div className="mt-10 soft-card p-10 text-center">
          <p className="text-coffee">暂时没有找到相关内容，可以换个关键词试试。</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-12">
          <section>
            <h2 className="font-display text-3xl text-umber">帖子</h2>
            <div className="mt-6 grid gap-7 lg:grid-cols-2">
              {posts.map((post) => <PostCard key={post.id} post={post} />)}
            </div>
          </section>
          <section>
            <h2 className="font-display text-3xl text-umber">价格参考</h2>
            <div className="mt-6 grid gap-4">
              {prices.map((item) => (
                <Link className="rounded-lg border border-coffee/10 bg-white/70 p-5 shadow-soft" to="/price-reference" key={item.id}>
                  <p className="font-medium text-umber">{item.city}｜{item.school}｜{item.grade}{item.subject}</p>
                  <p className="mt-2 text-sm text-moss">{item.priceRange}｜{item.settlement}</p>
                </Link>
              ))}
            </div>
          </section>
          <section>
            <h2 className="font-display text-3xl text-umber">经验库内容</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {resultArticles.map((article) => (
                <Link className="rounded-lg border border-coffee/10 bg-white/70 p-5 shadow-soft" to={`/experience-library/${article.id}`} key={article.id}>
                  <div className="flex flex-wrap gap-2">
                    <p className="tag w-fit">{article.contentType ?? "免费经验"}</p>
                    <p className="tag w-fit">{article.category}</p>
                  </div>
                  <h3 className="mt-4 text-xl font-medium text-umber">{article.title}</h3>
                  <p className="mt-2 text-sm text-coffee">{article.summary}</p>
                </Link>
              ))}
            </div>
          </section>
          {resources.length > 0 && (
            <section>
              <h2 className="font-display text-3xl text-umber">独立教师</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {resources.map((item) => (
                  <Link className="rounded-lg border border-coffee/10 bg-white/70 p-5 shadow-soft" to={item.to} key={item.title}>
                    <p className="tag w-fit">独立教师</p>
                    <h3 className="mt-4 text-xl font-medium text-umber">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-coffee">{item.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </section>
  );
}
