"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  longDescription: z.string().min(1, "Long description is required"),
  techStack: z.string().min(1, "Tech stack is required"),
  imageUrl: z.string().url("Must be a valid URL"),
  imageUrls: z.string().optional(),
  liveDemoUrl: z.string().url().optional().or(z.literal('')),
  repoUrl: z.string().url().optional().or(z.literal('')),
});

export async function createProject(
  id: string, // Unused, but kept for signature consistency with updateProject
  values: z.infer<typeof formSchema>
) {
  const validatedFields = formSchema.safeParse(values);
  if (!validatedFields.success) {
    return { success: false, message: "Invalid data provided." };
  }
  
  // In a real app, you would create the project in the database here.
  console.log("Creating project:", validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  revalidatePath("/admin/projects");
  revalidatePath("/projects");

  return { success: true, message: "Project created." };
}

export async function updateProject(
  id: string,
  values: z.infer<typeof formSchema>
) {
  const validatedFields = formSchema.safeParse(values);
  if (!validatedFields.success) {
    return { success: false, message: "Invalid data provided." };
  }

  // In a real app, you would update the project in the database here.
  console.log(`Updating project ${id}:`, validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  revalidatePath("/admin/projects");
  revalidatePath(`/projects/${id}`);

  return { success: true, message: "Project updated." };
}

export async function deleteProject(id: string) {
  if (!id) {
    return { success: false, message: "Project ID is required." };
  }
  
  // In a real app, you would delete the project from the database here.
  console.log(`Deleting project ${id}`);
  await new Promise(resolve => setTimeout(resolve, 1000));

  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  
  return { success: true, message: "Project deleted." };
}
