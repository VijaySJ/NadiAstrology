import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleJsonLd } from "@/components/JsonLd";
import { ArticleCard } from "@/components/ArticleCard";
import { articlesData } from "@/content/articles";
import { siteConfig } from "@/lib/config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articlesData.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.keywords,
    alternates: {
      canonical: `${siteConfig.url}/knowledge-centre/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author.name],
      url: `${siteConfig.url}/knowledge-centre/${article.slug}`,
      images: [
        {
          url: `${siteConfig.url}${article.coverImage || "/images/palm-leaf-manuscript.jpg"}`,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Knowledge Centre", href: "/knowledge-centre" },
    { label: article.title },
  ];

  const relatedArticles = articlesData
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <div className="w-full">
      <ArticleJsonLd article={article} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Article Hero */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{article.category}</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            {article.title}
          </h1>

          {article.tamilTitle && (
            <p className="text-sm sm:text-base font-serif text-[#D9AD67]">
              {article.tamilTitle}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-[#ECE3D4]/80">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#D9AD67]" />
              <span>{article.author.name}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#D9AD67]" />
              <span>Published: {article.publishedAt}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#D9AD67]" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Article Content Container */}
      <article className="py-16 lg:py-20 bg-[#F7F0E5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Cover Image */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#D9AD67]/40 shadow-md mb-12 bg-[#241D29]">
            <Image
              src={article.coverImage || "/images/palm-leaf-manuscript.jpg"}
              alt={article.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>

          {/* Key Takeaways Callout Box */}
          <div className="bg-[#FAF6EE] rounded-2xl p-6 sm:p-8 border-2 border-[#D9AD67]/40 shadow-sm mb-12">
            <div className="flex items-center gap-2 text-[#241D29] font-serif font-bold text-lg mb-3">
              <Sparkles className="w-5 h-5 text-[#B38840]" />
              <span>Key Takeaways & Summary</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#302B2B]/90">
              {article.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#B38840] font-bold mt-0.5">•</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Main Text */}
          <div className="space-y-6 text-sm sm:text-base text-[#302B2B] leading-relaxed">
            {article.content.map((paragraph, idx) => (
              <p key={idx} className="text-justify sm:text-left">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Keywords / Tags */}
          <div className="mt-12 pt-6 border-t border-[#D9AD67]/30 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#241D29]">Topics:</span>
            {article.keywords.map((kw, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full text-xs bg-[#ECE3D4] text-[#241D29] border border-[#D9AD67]/30"
              >
                {kw}
              </span>
            ))}
          </div>

          {/* Back Link */}
          <div className="mt-8">
            <Link
              href="/knowledge-centre"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#241D29] hover:text-[#B38840] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all educational articles</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-[#FAF6EE] border-t border-[#D9AD67]/20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-[#241D29] text-center mb-8">
              Related Studies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.slug} article={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
