"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";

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
  
  // In a real app, you would create the article in the database here.
  console.log("Creating article:", validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));
  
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

  // In a real app, you would update the article in the database here.
  console.log(`Updating article ${slug}:`, validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  revalidatePath("/admin/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath(`/blog`);

  return { success: true, message: "Article updated." };
}

export async function deleteBlogArticle(slug: string) {
  if (!slug) {
    return { success: false, message: "Article slug is required." };
  }
  
  // In a real app, you would delete the article from the database here.
  console.log(`Deleting article ${slug}`);
  await new Promise(resolve => setTimeout(resolve, 1000));

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  
  return { success: true, message: "Article deleted." };
}
