
"use client";

import * as React from "react";
import type { BlogArticle } from "@/lib/definitions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, PlusCircle, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { BlogDialog } from "./blog-dialog";
import { format } from "date-fns";
import { useFirestore } from "@/firebase";
import { deleteDoc, doc } from "firebase/firestore";
import { revalidateBlogPaths } from "../actions";

export function BlogDataTable({ data }: { data: BlogArticle[] }) {
  const [isBlogDialogOpen, setIsBlogDialogOpen] = React.useState(false);
  const [selectedArticle, setSelectedArticle] = React.useState<BlogArticle | null>(null);
  const { toast } = useToast();
  const firestore = useFirestore();

  const handleEdit = (article: BlogArticle) => {
    setSelectedArticle(article);
    setIsBlogDialogOpen(true);
  };

  const handleAddNew = () => {
    setSelectedArticle(null);
    setIsBlogDialogOpen(true);
  };

  const handleDelete = async (slug: string) => {
    if (!firestore) return;
    try {
      await deleteDoc(doc(firestore, 'blog', slug));
      await revalidateBlogPaths();
      toast({ title: "Article deleted successfully" });
    } catch (error) {
      console.error("Error deleting article: ", error);
      toast({ variant: "destructive", title: "Error", description: "Failed to delete article." });
    }
  };

  return (
    <>
      <div className="flex justify-end mb-4">
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Article
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Published Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={3} className="text-center h-24">
                    No articles found.
                    </TableCell>
                </TableRow>
            ) : (
                data.map((article) => (
                <TableRow key={article.slug}>
                    <TableCell className="font-medium">{article.title}</TableCell>
                    <TableCell>{format(new Date(article.publishedAt), "MMMM d, yyyy")}</TableCell>
                    <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(article)}>
                        <Pencil className="h-4 w-4" />
                    </Button>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the article.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(article.slug)}>
                            Delete
                            </AlertDialogAction>
                        </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                    </TableCell>
                </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </div>
      <BlogDialog
        isOpen={isBlogDialogOpen}
        setIsOpen={setIsBlogDialogOpen}
        article={selectedArticle}
      />
    </>
  );
}
