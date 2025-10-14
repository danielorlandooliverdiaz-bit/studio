import { getBlogArticles } from "@/lib/data";
import { BlogDataTable } from "./_components/blog-data-table";

export default async function AdminBlogPage() {
  const articles = await getBlogArticles();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline">Blog Articles</h1>
      </div>
      <BlogDataTable data={articles} />
    </div>
  );
}
