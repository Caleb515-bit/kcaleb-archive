import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { archiveArticles } from "@/lib/data";

export function generateStaticParams() {
  return archiveArticles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = archiveArticles.find((a) => a.slug === params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | Kcaleb Archive`,
      description: article.excerpt,
    },
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = archiveArticles.find((a) => a.slug === params.slug);
  if (!article) notFound();

  return (
    <article className="relative px-6 pb-28 pt-40 lg:px-10">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/archive"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-bone/50 hover:text-cyan"
        >
          <ArrowLeft size={14} />
          Back to Archive
        </Link>

        <div className="scanlines relative mt-8 border border-white/10 p-8 sm:p-12">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-bone/40">
            <span>Archive #{article.id}</span>
            <span className="text-cyan/70">{article.status}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl text-bone glow-text-gold sm:text-5xl">
            {article.title}
          </h1>

          <div className="mt-8 space-y-5 border-t border-white/10 pt-8 font-body text-base leading-relaxed text-bone/75">
            {article.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
