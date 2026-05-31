import { Link } from "react-router-dom";
import { useState } from "react";
import type { Article } from "../types";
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
  const isPaid = contentType === "内容整理包" || article.isPaid;
  const isFavorite = favorites.includes(article.id);
  const isUnlocked = unlocked.includes(article.id);

  const handleRequest = () => {
    saveServiceApplication({
      serviceType: "内容整理包完整内容意向",
      name: "当前用户",
      contact: "站内原型记录",
        note: `申请获取完整内容：${article.title}`
    });
    setRequested(true);
  };

  return (
    <article className={`group relative overflow-hidden transition hover:-translate-y-0.5 hover:bg-white ${
      isPaid ? "card-read border-goldbrown/25 bg-[#f6e6b8]/35" : "card-read"
    }`}>
      <Link className="absolute inset-0 z-10" to={`/experience-library/${article.id}`} aria-label={`阅读${article.title}`} />
      {!compact && (
        <SoftImageFrame
          fileName={article.coverImage}
          alt={article.title}
          purpose={article.title}
          size="1200 × 760"
          variant="contentCard"
          className="rounded-b-none shadow-none"
        />
      )}
      <div className="relative z-20 p-6 pointer-events-none">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-2 text-xs text-coffee/70">
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${isPaid ? "bg-[#f6e6b8]/80 text-umber" : "bg-[#ead8be]/90 text-umber"}`}>
              {contentType}
            </span>
            <span className="tag-experience">{article.category}</span>
            <span className="rounded-full bg-white/70 px-3 py-1 text-[#c98c65]">{isPaid && isUnlocked ? "已查看样例" : article.readingTime}</span>
          </div>
          <button
            className={`pointer-events-auto rounded-full border px-3 py-1 text-xs transition ${
              isFavorite ? "border-goldbrown bg-linen text-umber" : "border-coffee/15 bg-white/75 text-coffee hover:border-goldbrown"
            }`}
            onClick={() => setFavorites(toggleArticleFavorite(article.id))}
            type="button"
          >
            {isFavorite ? "已收藏" : "收藏本文"}
          </button>
        </div>
        <h2 className="mt-5 font-display text-2xl leading-snug text-umber">{article.title}</h2>
        <p className="mt-3 text-xs text-[#c98c65]">适合：{article.targetUser}</p>
        {isPaid && article.contentDirection && <p className="mt-2 text-xs text-goldbrown">方向：{article.contentDirection}</p>}
        <p className="mt-3 text-sm leading-7 text-coffee">{article.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link className="pointer-events-auto rounded-full bg-white/70 px-3 py-1.5 text-xs font-medium text-umber hover:bg-cream" to="/price-reference">相关价格参考</Link>
          <Link className="pointer-events-auto rounded-full bg-white/70 px-3 py-1.5 text-xs font-medium text-umber hover:bg-cream" to="/community?tab=needs">相关家教需求</Link>
          <Link className="pointer-events-auto rounded-full bg-white/70 px-3 py-1.5 text-xs font-medium text-umber hover:bg-cream" to="/independent-teachers">相关学生/教师</Link>
          <Link className="pointer-events-auto rounded-full bg-sage/70 px-3 py-1.5 text-xs font-medium text-umber hover:bg-sage" to="/create-post">发布我的问题</Link>
        </div>
        {isPaid ? (
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-moss">查看样例 →</span>
            <button
              className="pointer-events-auto rounded-full border border-goldbrown/25 bg-linen/70 px-4 py-2 text-sm font-medium text-umber"
              onClick={() => setUnlocked(toggleUnlockedPack(article.id))}
              type="button"
            >
              {isUnlocked ? "已查看样例" : "了解内容包说明"}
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
