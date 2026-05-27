import { Link } from "react-router-dom";
import { useState } from "react";
import type { Article } from "../types";
import { getImageSrc } from "../utils/images";
import {
  getArticleFavorites,
  getUnlockedPacks,
  saveServiceApplication,
  toggleArticleFavorite,
  toggleUnlockedPack
} from "../utils/storage";
import SoftImageFrame from "./SoftImageFrame";

interface ArticleCardProps {
  article: Article;
  compact?: boolean;
}

export default function ArticleCard({ article, compact = false }: ArticleCardProps) {
  const [favorites, setFavorites] = useState(() => getArticleFavorites());
  const [unlocked, setUnlocked] = useState(() => getUnlockedPacks());
  const [requested, setRequested] = useState(false);
  const contentType = article.contentType ?? "免费经验";
  const isPaid = contentType === "高级教学包" || article.isPaid;
  const isFavorite = favorites.includes(article.id);
  const isUnlocked = unlocked.includes(article.id);

  const handleRequest = () => {
    saveServiceApplication({
      serviceType: "高级教学包完整内容意向",
      name: "访客用户",
      contact: "站内原型记录",
      note: `申请获取完整内容：${article.title}`
    });
    setRequested(true);
  };

  return (
    <article className={`group relative overflow-hidden rounded-[24px] border shadow-soft transition hover:-translate-y-0.5 hover:bg-white ${
      isPaid ? "border-goldbrown/25 bg-[#fff9ed]/80" : "border-coffee/10 bg-white/75"
    }`}>
      <Link className="absolute inset-0 z-10" to={`/experience-library/${article.id}`} aria-label={`阅读${article.title}`} />
      {!compact && (
        <SoftImageFrame
          src={getImageSrc(article.coverImage)}
          alt={article.title}
          placeholderName={article.coverImage}
          suggestedSize="1200 × 760"
          variant="card"
          className="rounded-b-none shadow-none"
        />
      )}
      <div className="relative z-20 p-6 pointer-events-none">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-2 text-xs text-coffee/70">
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${isPaid ? "bg-linen text-umber" : "bg-sage/70 text-umber"}`}>
              {contentType}
            </span>
            <span className="tag">{article.category}</span>
            <span className="pt-1">{isPaid && isUnlocked ? "已解锁" : article.readingTime}</span>
          </div>
          <button
            className={`pointer-events-auto rounded-full border px-3 py-1 text-xs transition ${
              isFavorite ? "border-goldbrown bg-linen text-umber" : "border-coffee/15 bg-white/75 text-coffee hover:border-goldbrown"
            }`}
            onClick={() => setFavorites(toggleArticleFavorite(article.id))}
            type="button"
          >
            {isFavorite ? "已收藏" : "收藏"}
          </button>
        </div>
        <h2 className="mt-5 font-display text-2xl leading-snug text-umber">{article.title}</h2>
        <p className="mt-3 text-xs text-moss">适合：{article.targetUser}</p>
        {isPaid && article.contentDirection && <p className="mt-2 text-xs text-goldbrown">方向：{article.contentDirection}</p>}
        <p className="mt-3 text-sm leading-7 text-coffee">{article.summary}</p>
        {isPaid ? (
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-moss">查看样例 →</span>
            <button
              className="pointer-events-auto rounded-full border border-goldbrown/25 bg-linen/70 px-4 py-2 text-sm font-medium text-umber"
              onClick={() => setUnlocked(toggleUnlockedPack(article.id))}
              type="button"
            >
              {isUnlocked ? "取消模拟解锁" : "模拟解锁"}
            </button>
            <button
              className="pointer-events-auto rounded-full border border-coffee/15 bg-white/75 px-4 py-2 text-sm font-medium text-coffee"
              onClick={handleRequest}
              type="button"
            >
              {requested ? "已记录意向" : "申请获取完整内容"}
            </button>
          </div>
        ) : (
          <span className="mt-5 inline-flex text-sm font-medium text-moss">阅读全文 →</span>
        )}
      </div>
    </article>
  );
}
