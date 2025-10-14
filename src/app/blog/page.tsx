"use client";

import { BlogListItem } from "@/components/BlogListItem";
import { getBlogArticles } from "@/lib/data";
import { useEffect, useState } from "react";
import type { BlogArticle } from "@/lib/definitions";

export default function BlogPage() {
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getBlogArticles();
      setArticles(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
          Blog
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Thoughts on technology, design, and development.
        </p>
      </div>
      <div className="max-w-3xl mx-auto space-y-12">
        {loading ? (
            <p>Loading articles...</p>
        ) : (
            articles.map((article) => (
                <BlogListItem key={article.slug} article={article} />
            ))
        )}
      </div>
    </div>
  );
}
