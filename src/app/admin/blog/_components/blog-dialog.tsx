
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import type { BlogArticle } from "@/lib/definitions";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import React from "react";
import { doc, setDoc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { revalidateBlogPaths } from "../actions";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with dashes"),
  extract: z.string().min(1, "Extract is required"),
  content: z.string().min(1, "Content is required"),
  imageUrl: z.string().url("Must be a valid URL"),
});

interface BlogDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  article: BlogArticle | null;
}

export function BlogDialog({ isOpen, setIsOpen, article }: BlogDialogProps) {
  const { toast } = useToast();
  const firestore = useFirestore();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      slug: "",
      extract: "",
      content: "",
      imageUrl: "",
    },
  });

  React.useEffect(() => {
    if (isOpen) {
        form.reset({
            title: article?.title || "",
            slug: article?.slug || "",
            extract: article?.extract || "",
            content: article?.content || "",
            imageUrl: article?.imageUrl || "",
        });
    }
  }, [article, form, isOpen]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!firestore) return;

    try {
      const slug = article ? article.slug : values.slug;
      const articleRef = doc(firestore, "blog", slug);
      const data: Omit<BlogArticle, 'slug'> & { slug?: string } = {
          ...values,
          publishedAt: article?.publishedAt || new Date().toISOString()
      };
      
      if (article) {
        delete data.slug; // slug cannot be changed
        await setDoc(articleRef, data, { merge: true });
      } else {
        await setDoc(articleRef, data);
      }
      
      await revalidateBlogPaths(slug);

      toast({ title: `Article ${article ? "updated" : "created"} successfully` });
      setIsOpen(false);
    } catch(error) {
        console.error("Error saving article: ", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to save article." });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-primary text-glow">{article ? "Edit" : "Create"} Article</DialogTitle>
          <DialogDescription>
            {article ? "Make changes to your article here." : "Write a new article for your blog."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-4">
            <FormField control={form.control} name="title" render={({ field }) => (
              <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="slug" render={({ field }) => (
              <FormItem><FormLabel>Slug</FormLabel><FormControl><Input {...field} disabled={!!article} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="extract" render={({ field }) => (
              <FormItem><FormLabel>Extract</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="content" render={({ field }) => (
              <FormItem><FormLabel>Content (WYSIWYG/HTML)</FormLabel><FormControl><Textarea className="min-h-48" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="imageUrl" render={({ field }) => (
              <FormItem><FormLabel>Image URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <DialogFooter className="mt-4 pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Saving..." : "Save Article"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
