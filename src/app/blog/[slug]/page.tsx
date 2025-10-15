
"use client";

import React, { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Linkedin, Twitter, ArrowLeft, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { linkify } from "@/lib/utils";
import type { BlogArticle } from "@/lib/definitions";
import { collection, doc, getDoc, getDocs, limit, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { useFirestore } from "@/firebase";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { BlogListItem } from "@/components/BlogListItem";
import { BackToTop } from "@/components/layout/back-to-top";
import { resumeData } from "@/lib/resume-data";
import { Skeleton } from "@/components/ui/skeleton";


function BlogArticlePageSkeleton() {
  return (
    <div className="max-w-3xl mx-auto">
        <header className="mb-8">
            <Skeleton className="h-12 w-full mb-4" />
            <Skeleton className="h-8 w-3/4" />
        </header>
        <Skeleton className="h-96 w-full rounded-xl mb-8" />
        <div className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-5/6" />
        </div>
    </div>
  )
}


export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const [article, setArticle] = useState<BlogArticle | null>(null);
  const [related, setRelated] = useState<BlogArticle[]>([]);
  const [prevArticle, setPrevArticle] = useState<BlogArticle | null>(null);
  const [nextArticle, setNextArticle] = useState<BlogArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();


  useEffect(() => {
    if (!firestore || !slug) return;
    setLoading(true);

    const docRef = doc(firestore, 'blog', slug as string);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
            const articleData = docSnap.data() as BlogArticle;
            setArticle(articleData);
            
            // Fetch related and navigation articles after getting the main article
            const articlesCollection = collection(firestore, 'blog');
            
            const relatedQuery = query(articlesCollection, where("slug", "!=", slug), limit(2));
            const prevQuery = query(articlesCollection, where("publishedAt", "<", articleData.publishedAt), orderBy("publishedAt", "desc"), limit(1));
            const nextQuery = query(articlesCollection, where("publishedAt", ">", articleData.publishedAt), orderBy("publishedAt", "asc"), limit(1));

            Promise.all([
                getDocs(relatedQuery),
                getDocs(prevQuery),
                getDocs(nextQuery)
            ]).then(([relatedSnap, prevSnap, nextSnap]) => {
                setRelated(relatedSnap.docs.map(doc => doc.data() as BlogArticle));
                setPrevArticle(prevSnap.empty ? null : prevSnap.docs[0].data() as BlogArticle);
                setNextArticle(nextSnap.empty ? null : nextSnap.docs[0].data() as BlogArticle);
            });

        } else {
            notFound();
        }
        setLoading(false);
    }, (error) => {
      console.error("Error fetching article: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, slug]);


  if (loading) {
    return (
        <div className="container mx-auto px-4 py-16">
            <BlogArticlePageSkeleton />
        </div>
    )
  }

  if (!article) {
    return notFound();
  }
  
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `Check out this article: ${article.title}`;

  return (
    <>
    <div className="container mx-auto px-4 py-16">
      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            {article.title}
          </h1>

          <div className="flex items-center space-x-4 text-muted-foreground">
             <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt={resumeData.name} />
                <AvatarFallback>{resumeData.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="font-medium text-foreground">{resumeData.name}</p>
                <p>Published on {format(new Date(article.publishedAt), "MMMM d, yyyy")}</p>
              </div>
            </div>
          </div>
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
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-headline prose-p:font-body prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-lg prose-img:shadow-md"
          dangerouslySetInnerHTML={{ __html: linkify(article.content) }}
        />
        
        <div className="my-12 border-t pt-8">
            <h3 className="text-lg font-semibold text-center mb-4">Share this article</h3>
            <div className="flex justify-center items-center space-x-2">
                <Button variant="outline" size="icon" asChild>
                    <Link href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`} target="_blank">
                        <Twitter className="h-5 w-5" />
                    </Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                    <Link href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}`} target="_blank">
                        <Linkedin className="h-5 w-5" />
                    </Link>
                </Button>
                 <Button variant="outline" size="icon" asChild>
                    <Link href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank">
                        <Facebook className="h-5 w-5" />
                    </Link>
                </Button>
            </div>
        </div>

      </article>

      {(prevArticle || nextArticle) && (
        <nav className="max-w-3xl mx-auto my-12 border-t pt-8 flex justify-between">
          {prevArticle ? (
            <Button asChild variant="outline">
              <Link href={`/blog/${prevArticle.slug}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous Article
              </Link>
            </Button>
          ) : <div />}
          {nextArticle && (
            <Button asChild variant="outline">
              <Link href={`/blog/${nextArticle.slug}`}>
                Next Article
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
        </nav>
      )}

      {related.length > 0 && (
          <aside className="mt-24 border-t pt-12">
            <h2 className="font-headline text-3xl font-bold text-center mb-12">Related Articles</h2>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
              {related.map((relatedArticle) => (
                <BlogListItem key={relatedArticle.slug} article={relatedArticle} />
              ))}
            </div>
          </aside>
        )}
    </div>
    <BackToTop />
    </>
  );
}
