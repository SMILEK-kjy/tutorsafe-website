import { Link } from "react-router-dom";
import { useState } from "react";
import type { Article } from "../types";
import { getImageSrc } from "../utils/images";
import { getArticleFavorites, toggleArticleFavorite } from "../utils/storage";
import SoftImageFrame from "./SoftImageFrame";

interface ArticleCardProps {
  article: Article;
  compact?: boolean;
}

export default function ArticleCard({ article, compact = false }: ArticleCardProps) {
  const [favorites, setFavorites] = useState(() => getArticleFavorites());
  const isFavorite = favorites.includes(article.id);

  return (
    <article className="group relative overflow-hidden rounded-[24px] border border-coffee/10 bg-white/75 shadow-soft transition hover:-translate-y-0.5 hover:bg-white">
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
            <span className="tag">{article.category}</span>
            <span className="pt-1">{article.readingTime}</span>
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
        <p className="mt-3 text-sm leading-7 text-coffee">{article.summary}</p>
        <span className="mt-5 inline-flex text-sm font-medium text-moss">阅读全文 →</span>
      </div>
    </article>
  );
}
