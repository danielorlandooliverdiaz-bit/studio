
"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { addProject, editProject, removeProject } from "@/lib/data";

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
  
  const { techStack, imageUrls, ...rest } = validatedFields.data;

  addProject({
    ...rest,
    techStack: techStack.split(',').map(t => t.trim()),
    imageUrls: imageUrls ? imageUrls.split(',').map(t => t.trim()) : [],
  });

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
  
  const { techStack, imageUrls, ...rest } = validatedFields.data;

  const updatedProject = editProject(id, {
    ...rest,
    techStack: techStack.split(',').map(t => t.trim()),
    imageUrls: imageUrls ? imageUrls.split(',').map(t => t.trim()) : [],
  });

  if (!updatedProject) {
    return { success: false, message: "Project not found." };
  }
  
  revalidatePath("/admin/projects");
  revalidatePath(`/projects/${id}`);
  revalidatePath("/projects");

  return { success: true, message: "Project updated." };
}

export async function deleteProject(id: string) {
  if (!id) {
    return { success: false, message: "Project ID is required." };
  }
  
  const success = removeProject(id);

  if (!success) {
    return { success: false, message: "Project not found." };
  }

  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  
  return { success: true, message: "Project deleted." };
}
