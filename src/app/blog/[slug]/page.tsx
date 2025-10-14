"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import { getBlogArticleBySlug } from "@/lib/data";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import type { BlogArticle } from "@/lib/definitions";

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const [article, setArticle] = useState<BlogArticle | undefined | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getBlogArticleBySlug(params.slug);
      setArticle(data);
    };
    fetchData();
  }, [params.slug]);

  if (article === undefined) {
    notFound();
  }
  
  if (article === null) {
    return <div className="container mx-auto px-4 py-16 text-center">Loading article...</div>
  }

  return (
    <article className="container mx-auto px-4 py-16 max-w-3xl">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          {article.title}
        </h1>
        <p className="text-muted-foreground">
          Published on{" "}
          {format(new Date(article.publishedAt), "MMMM d, yyyy")}
        </p>
      </header>

      <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-lg mb-8">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          className="object-cover"
        />
      </div>

      <div
        className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-headline prose-p:font-body prose-a:text-primary hover:prose-a:text-primary/80"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </article>
  );
}
