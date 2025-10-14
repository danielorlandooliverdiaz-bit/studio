
import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "@/lib/definitions";
import { ArrowRight } from "lucide-react";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface BlogListItemProps {
  article: BlogArticle;
}

export function BlogListItem({ article }: BlogListItemProps) {
  return (
    <Link href={`/blog/${article.slug}`} className="group block h-full">
       <Card className="h-full overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2 group-hover:shadow-primary/20 flex flex-col">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 flex-grow">
           <p className="text-sm text-muted-foreground mb-2">
            {format(new Date(article.publishedAt), "MMMM d, yyyy")}
          </p>
          <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">
            {article.title}
          </CardTitle>
          <CardDescription className="mt-2 text-base line-clamp-3">
            {article.extract}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-6 pt-0 mt-auto">
            <div className="inline-flex items-center font-semibold text-primary">
                Read more
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
