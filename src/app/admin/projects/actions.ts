
"use server";

import { revalidatePath } from "next/cache";

// NOTE: All Firestore operations are now handled client-side.
// This file can be used for other server-only logic, like revalidation.

export async function revalidateProjectPaths(id?: string) {
    revalidatePath("/admin/projects");
    revalidatePath("/projects");
    if (id) {
      revalidatePath(`/projects/${id}`);
    }
}
