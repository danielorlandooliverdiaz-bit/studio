
"use client";

import React, { useEffect, useState } from "react";
import type { BlogArticle } from "@/lib/definitions";
import { BlogListItem } from "@/components/BlogListItem";
import { Skeleton } from "@/components/ui/skeleton";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useFirestore } from "@/firebase";

function BlogPageSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex flex-col space-y-3">
          <Skeleton className="h-[200px] w-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function BlogPage() {
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) return;
    setLoading(true);
    const blogCollection = collection(firestore, 'blog');
    const q = query(blogCollection, orderBy("publishedAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs.map(doc => doc.data() as BlogArticle);
        setArticles(data);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching blog articles:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);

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
      <div className="max-w-5xl mx-auto">
        {loading ? (
            <BlogPageSkeleton />
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {articles.map((article) => (
                  <BlogListItem key={article.slug} article={article} />
              ))}
            </div>
        )}
      </div>
    </div>
  );
}
