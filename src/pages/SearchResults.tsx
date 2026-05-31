import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import PostCard from "../components/PostCard";
import { libraryContents, priceItems, teacherProfiles } from "../data/mockData";
import { getAllPosts } from "../utils/storage";

const includes = (source: string, keyword: string) => source.toLowerCase().includes(keyword.toLowerCase());
const hotSearches = ["南昌初中数学", "小学英语价格", "大学生家教报价", "试课前问什么", "家长需求怎么写", "课后反馈模板", "可线上授课老师", "南昌大学周边家教"];

export default function SearchResults() {
  const [params] = useSearchParams();
  const keyword = params.get("q")?.trim() ?? "";
  const posts = getAllPosts().filter((post) =>
    includes([post.title, post.role, post.city, post.school, post.subject, post.grade, post.detail, post.type].join(" "), keyword)
  );
  const prices = priceItems.filter((item) =>
    includes([item.city, item.school, item.area ?? "", item.grade, item.subject, item.priceRange, item.note, item.advice ?? ""].join(" "), keyword)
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
  const teachers = teacherProfiles.filter((item) =>
    includes([
      item.displayName,
      item.identityType,
      item.city,
      item.background,
      item.grades.join(" "),
      item.subjects.join(" "),
      item.experience,
      item.priceRange
    ].join(" "), keyword)
  );
  const isEmpty = !posts.length && !prices.length && !resultArticles.length && !teachers.length;

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Search"
        title={`全站搜索：“${keyword || "关键词"}”`}
        description="搜索范围包括家教需求、学生/教师资料、价格参考、经验库文章和社区帖子。"
        fileName="parent-student-notes.jpg"
        imageAlt="搜索笔记和资料"
        purpose="搜索资料与笔记"
      >
        <div className="rounded-[22px] bg-white/75 p-5">
          <p className="font-medium text-umber">热门搜索</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hotSearches.map((item) => (
              <Link className="rounded-full bg-cream/80 px-3 py-1.5 text-xs text-coffee hover:bg-sage/70" to={`/search?q=${encodeURIComponent(item)}`} key={item}>{item}</Link>
            ))}
          </div>
        </div>
      </PageHero>

      <div className="mt-8 rounded-[24px] bg-sage/40 p-5">
        <p className="font-medium text-umber">可继续按这些条件缩小范围</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-coffee">
          {["城市", "学段", "科目", "线上/线下", "预算区间", "身份类型", "是否可沟通", "是否接受试课"].map((item) => (
            <span className="rounded-full bg-white/75 px-3 py-1.5" key={item}>{item}</span>
          ))}
        </div>
      </div>

      {isEmpty ? (
        <div className="mt-10 soft-card p-10 text-center">
          <p className="text-coffee">暂时没有找到相关内容，可以换个关键词试试。</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-12">
          <section>
            <h2 className="font-display text-3xl text-umber">家教需求 / 社区帖子</h2>
            <div className="mt-6 grid gap-7 lg:grid-cols-2">
              {posts.map((post) => <PostCard key={post.id} post={post} />)}
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl text-umber">学生/教师</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {teachers.map((item) => (
                <Link className="rounded-lg border border-coffee/10 bg-white/70 p-5 shadow-soft" to="/independent-teachers" key={item.id}>
                  <p className="tag w-fit">{item.identityType}｜{item.status}</p>
                  <h3 className="mt-4 text-xl font-medium text-umber">{item.displayName}</h3>
                  <p className="mt-2 text-sm leading-7 text-coffee">{item.city}｜{item.subjects.join("、")}｜{item.priceRange}</p>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl text-umber">价格参考</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {prices.map((item) => (
                <Link className="rounded-lg border border-coffee/10 bg-white/70 p-5 shadow-soft" to="/price-reference" key={item.id}>
                  <p className="font-medium text-umber">{item.city}｜{item.area ?? item.school}｜{item.grade}{item.subject}</p>
                  <p className="mt-2 text-sm text-moss">{item.priceRange}｜{item.classMode}</p>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl text-umber">经验库文章</h2>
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
        </div>
      )}
    </section>
  );
}
