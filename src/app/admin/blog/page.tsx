
"use client";

import { BlogDataTable } from "./_components/blog-data-table";
import { useEffect, useState } from "react";
import type { BlogArticle } from "@/lib/definitions";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useFirestore } from "@/firebase";

export default function AdminBlogPage() {
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) return;
    setLoading(true);
    const blogCollection = collection(firestore, 'blog');
    const q = query(blogCollection, orderBy("publishedAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const data: BlogArticle[] = [];
        querySnapshot.forEach((doc) => {
            data.push(doc.data() as BlogArticle);
        });
        setArticles(data);
        setLoading(false);
    }, (error) => {
        console.error("Error fetching articles:", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);


  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary text-glow">Blog Articles</h1>
      </div>
      {loading ? <p>Loading articles...</p> : <BlogDataTable data={articles} />}
    </div>
  );
}
