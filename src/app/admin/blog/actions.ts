
"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { deleteDoc, doc, setDoc } from "firebase/firestore";
import { firestore } from "@/firebase/admin-config";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with dashes"),
  extract: z.string().min(1, "Extract is required"),
  content: z.string().min(1, "Content is required"),
  imageUrl: z.string().url("Must be a valid URL"),
});

export async function createBlogArticle(
  values: z.infer<typeof formSchema>
) {
  const validatedFields = formSchema.safeParse(values);
  if (!validatedFields.success) {
    return { success: false, message: "Invalid data provided." };
  }
  
  try {
    const articleRef = doc(firestore, "blog", validatedFields.data.slug);
    await setDoc(articleRef, {
      ...validatedFields.data,
      publishedAt: new Date().toISOString(),
    });

    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    revalidatePath(`/blog/${validatedFields.data.slug}`);

    return { success: true, message: "Article created." };
  } catch(error) {
    console.error("Error creating article:", error);
    // This is a simplified check. In a real app, you'd check for a specific error code.
    if ((error as any).message?.includes("already exists")) {
        return { success: false, message: "An article with this slug already exists." };
    }
    return { success: false, message: "Failed to create article." };
  }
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

  try {
    const articleRef = doc(firestore, 'blog', slug);
    await setDoc(articleRef, rest, { merge: true });

    revalidatePath("/admin/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath(`/blog`);

    return { success: true, message: "Article updated." };
  } catch(error) {
    console.error("Error updating article:", error);
    return { success: false, message: "Failed to update article." };
  }
}

export async function deleteBlogArticle(slug: string) {
  if (!slug) {
    return { success: false, message: "Article slug is required." };
  }
  
  try {
    await deleteDoc(doc(firestore, 'blog', slug));
    
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
  
    return { success: true, message: "Article deleted." };
  } catch(error) {
    console.error("Error deleting article:", error);
    return { success: false, message: "Failed to delete article." };
  }
}
