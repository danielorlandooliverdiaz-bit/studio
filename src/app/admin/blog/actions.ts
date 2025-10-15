
"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";

// NOTE: Firestore operations are now handled on the client-side.
// This file is kept for potential future server-only actions.
// For now, we only revalidate paths.

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with dashes"),
  extract: z.string().min(1, "Extract is required"),
  content: z.string().min(1, "Content is required"),
  imageUrl: z.string().url("Must be a valid URL"),
});


export async function revalidateBlogPaths(slug?: string) {
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    if (slug) {
        revalidatePath(`/blog/${slug}`);
    }
}
