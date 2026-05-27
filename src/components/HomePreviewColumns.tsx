import { Link } from "react-router-dom";
import { libraryContents, mockPosts, priceItems } from "../data/mockData";
import { getImageSrc } from "../utils/images";
import SoftImageFrame from "./SoftImageFrame";

const Icon = ({ type }: { type: "price" | "community" | "article" }) => {
  const color = type === "price" ? "text-goldbrown" : type === "community" ? "text-moss" : "text-coffee";
  return (
    <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-cream ${color}`}>
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {type === "price" && (
          <>
            <path d="M5 5h14v14H5z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 9h8M8 13h3M14 13h2M8 17h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {type === "community" && (
          <>
            <path d="M5 6.5h14v9H9l-4 3v-12z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M8.5 10h7M8.5 13h4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {type === "article" && (
          <>
            <path d="M6 5.5c2.6-.7 4.6-.3 6 1.1 1.4-1.4 3.4-1.8 6-1.1v13c-2.6-.7-4.6-.3-6 1.1-1.4-1.4-3.4-1.8-6-1.1v-13z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12 7v12M8.5 10h1.8M13.7 10h1.8M8.5 13h1.8M13.7 13h1.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
      </svg>
    </span>
  );
};

export default function HomePreviewColumns() {
  return (
    <section className="container-page section-gap">
      <div className="grid gap-7 lg:grid-cols-3">
        <div className="soft-card p-6">
          <SoftImageFrame
            src={getImageSrc("home-preview-price.jpg")}
            alt="价格参考预览"
            placeholderName="home-preview-price.jpg"
            suggestedSize="1200 × 760"
            variant="card"
            className="mb-6 shadow-none"
          />
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Icon type="price" />
              <h2 className="font-display text-2xl text-umber">价格参考预览</h2>
            </div>
            <Link className="text-xs font-medium text-moss" to="/price-reference">更多价格参考 →</Link>
          </div>
          <div className="mt-6 divide-y divide-coffee/10">
            {priceItems.slice(0, 4).map((item) => (
              <div className="py-3 text-sm" key={item.id}>
                <p className="font-medium text-umber">{item.city}｜{item.school}周边｜{item.grade}{item.subject}</p>
                <p className="mt-1 text-moss">{item.priceRange}</p>
              </div>
            ))}
          </div>
          <Link className="mt-5 inline-flex text-sm font-medium text-moss" to="/price-reference">查看全部价格参考 →</Link>
        </div>

        <div className="soft-card p-6">
          <SoftImageFrame
            src={getImageSrc("home-preview-community.jpg")}
            alt="互助社区预览"
            placeholderName="home-preview-community.jpg"
            suggestedSize="1200 × 760"
            variant="card"
            className="mb-6 shadow-none"
          />
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Icon type="community" />
              <h2 className="font-display text-2xl text-umber">互助社区预览</h2>
            </div>
            <Link className="text-xs font-medium text-moss" to="/community">进入社区 →</Link>
          </div>
          <div className="mt-6 divide-y divide-coffee/10">
            {mockPosts.slice(0, 4).map((post) => (
              <Link className="flex gap-4 py-3 text-sm hover:text-moss" key={post.id} to={`/community/${post.id}`}>
                <span className="flex-1 font-medium text-umber">{post.title}</span>
                <span className="shrink-0 text-xs text-coffee/60">{post.commentsCount}评</span>
              </Link>
            ))}
          </div>
          <Link className="mt-5 inline-flex text-sm font-medium text-moss" to="/community">查看更多社区内容 →</Link>
        </div>

        <div className="soft-card p-6">
          <SoftImageFrame
            src={getImageSrc("home-preview-experience.jpg")}
            alt="经验库预览"
            placeholderName="home-preview-experience.jpg"
            suggestedSize="1200 × 760"
            variant="card"
            className="mb-6 shadow-none"
          />
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Icon type="article" />
              <h2 className="font-display text-2xl text-umber">经验库预览</h2>
            </div>
            <Link className="text-xs font-medium text-moss" to="/experience-library">进入经验库 →</Link>
          </div>
          <div className="mt-6 divide-y divide-coffee/10">
            {[...libraryContents.slice(0, 2), ...libraryContents.filter((article) => article.contentType === "高级教学包").slice(0, 2)].map((article) => (
              <Link className="flex gap-4 py-3 text-sm hover:text-moss" key={article.id} to={`/experience-library/${article.id}`}>
                <span className="flex-1 font-medium text-umber">{article.title}</span>
                <span className="shrink-0 text-xs text-coffee/60">{article.contentType ?? "免费经验"}</span>
              </Link>
            ))}
          </div>
          <Link className="mt-5 inline-flex text-sm font-medium text-moss" to="/experience-library">进入经验库 →</Link>
        </div>
      </div>
    </section>
  );
}
