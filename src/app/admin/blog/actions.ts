
"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { addBlogArticle, editBlogArticle, removeBlogArticle } from "@/lib/data";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with dashes"),
  extract: z.string().min(1, "Extract is required"),
  content: z.string().min(1, "Content is required"),
  imageUrl: z.string().url("Must be a valid URL"),
});

export async function createBlogArticle(
  slug: string, // Unused, but kept for signature consistency
  values: z.infer<typeof formSchema>
) {
  const validatedFields = formSchema.safeParse(values);
  if (!validatedFields.success) {
    return { success: false, message: "Invalid data provided." };
  }
  
  const newArticle = addBlogArticle({
    ...validatedFields.data,
    publishedAt: new Date().toISOString(),
  });

  if (!newArticle) {
    return { success: false, message: "An article with this slug already exists." };
  }
  
  revalidatePath("/admin/blog");
  revalidatePath("/blog");

  return { success: true, message: "Article created." };
}

export async function updateBlogArticle(
  slug: string,
  values: z.infer<typeof formSchema>
) {
  const validatedFields = formSchema.safeParse(values);
  if (!validatedFields.success) {
    return { success: false, message: "Invalid data provided." };
  }

  const { slug: newSlug, ...rest } = validatedFields.data;

  const updatedArticle = editBlogArticle(slug, rest);

  if (!updatedArticle) {
    return { success: false, message: "Article not found." };
  }
  
  revalidatePath("/admin/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath(`/blog`);

  return { success: true, message: "Article updated." };
}

export async function deleteBlogArticle(slug: string) {
  if (!slug) {
    return { success: false, message: "Article slug is required." };
  }
  
  const success = removeBlogArticle(slug);

  if (!success) {
      return { success: false, message: "Article not found." };
  }

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  
  return { success: true, message: "Article deleted." };
}
