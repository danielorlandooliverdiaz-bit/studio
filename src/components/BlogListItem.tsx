import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "@/lib/definitions";
import { ArrowRight } from "lucide-react";
import { format } from "date-fns";

interface BlogListItemProps {
  article: BlogArticle;
}

export function BlogListItem({ article }: BlogListItemProps) {
  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <article className="grid md:grid-cols-3 gap-6 md:gap-8 items-center">
        <div className="md:col-span-1 relative h-48 w-full rounded-lg overflow-hidden">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="md:col-span-2">
          <p className="text-sm text-muted-foreground mb-2">
            {format(new Date(article.publishedAt), "MMMM d, yyyy")}
          </p>
          <h2 className="font-headline text-2xl font-semibold transition-colors group-hover:text-primary">
            {article.title}
          </h2>
          <p className="mt-2 text-muted-foreground">{article.extract}</p>
          <div className="mt-4 inline-flex items-center font-semibold text-primary">
            Read more
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </article>
    </Link>
  );
}
