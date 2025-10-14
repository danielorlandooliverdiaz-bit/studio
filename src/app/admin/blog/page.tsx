
"use client";

import { getBlogArticles } from "@/lib/data";
import { BlogDataTable } from "./_components/blog-data-table";
import { useEffect, useState } from "react";
import type { BlogArticle } from "@/lib/definitions";

export default function AdminBlogPage() {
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
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary text-glow">Blog Articles</h1>
      </div>
      {loading ? <p>Loading articles...</p> : <BlogDataTable data={articles} />}
    </div>
  );
}
