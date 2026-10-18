import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, ArrowRight } from "lucide-react";
import { ArticleItem } from "@/types";

interface ArticleCardProps {
  article: ArticleItem;
  imageSrc?: string;
}

export function ArticleCard({ article, imageSrc }: ArticleCardProps) {
  const coverImage =
    imageSrc || article.coverImage || "/images/palm-leaf-manuscript.jpg";

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-[#D9AD67]/30 hover:border-[#D9AD67] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Thumbnail */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#241D29]">
          <Image
            src={coverImage}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241D29]/70 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#241D29]/90 text-[#D9AD67] border border-[#D9AD67]/40 shadow-sm backdrop-blur-sm">
              {article.category}
            </span>
          </div>
        </div>

        {/* Content body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-3 text-[11px] text-[#302B2B]/70 mb-2.5">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#B38840]" />
              <span>{article.publishedAt}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#B38840]" />
              <span>{article.readTime}</span>
            </span>
          </div>

          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#241D29] group-hover:text-[#B38840] transition-colors leading-snug line-clamp-2">
            {article.title}
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>

      {/* Read Article link */}
      <div className="p-5 sm:p-6 pt-0 border-t border-[#D9AD67]/10 flex items-center justify-between">
        <Link
          href={`/knowledge-centre/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#241D29] group-hover:text-[#B38840] transition-colors"
          aria-label={`Read full article: ${article.title}`}
        >
          <span>Read Full Article</span>
          <ArrowRight className="w-4 h-4 text-[#D9AD67] group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
