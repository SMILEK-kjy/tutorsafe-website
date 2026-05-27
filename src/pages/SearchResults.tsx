import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import PostCard from "../components/PostCard";
import { libraryContents, priceItems } from "../data/mockData";
import { getAllPosts } from "../utils/storage";

const includes = (source: string, keyword: string) => source.toLowerCase().includes(keyword.toLowerCase());

export default function SearchResults() {
  const [params] = useSearchParams();
  const keyword = params.get("q")?.trim() ?? "";
  const posts = getAllPosts().filter((post) =>
    includes([post.title, post.city, post.school, post.subject, post.grade, post.detail, post.type].join(" "), keyword)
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
  const isEmpty = !posts.length && !prices.length && !resultArticles.length;

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Search"
        title={`你正在搜索：“${keyword || "关键词"}”`}
        description="搜索范围包括互助社区帖子、价格参考、经验库内容和独立教师相关内容。"
        imageName="search-notes.jpg"
        imageAlt="搜索笔记和资料"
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
        </div>
      )}
    </section>
  );
}
