
"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { addDoc, collection, deleteDoc, doc, getCountFromServer, serverTimestamp, setDoc } from "firebase/firestore";
import { firestore } from "@/firebase/admin-config";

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
  values: z.infer<typeof formSchema>
) {
  const validatedFields = formSchema.safeParse(values);
  if (!validatedFields.success) {
    return { success: false, message: "Invalid data provided." };
  }
  
  const { techStack, imageUrls, ...rest } = validatedFields.data;

  try {
    const projectsCollection = collection(firestore, 'projects');
    // Get the current number of projects to set the order
    const snapshot = await getCountFromServer(projectsCollection);
    const order = snapshot.data().count + 1;

    await addDoc(projectsCollection, {
        ...rest,
        techStack: techStack.split(',').map(t => t.trim()),
        imageUrls: imageUrls ? imageUrls.split(',').map(t => t.trim()) : [],
        createdAt: serverTimestamp(),
        order: order
    });

    revalidatePath("/admin/projects");
    revalidatePath("/projects");

    return { success: true, message: "Project created." };

  } catch (error) {
    console.error("Error creating project:", error);
    return { success: false, message: "Failed to create project." };
  }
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
  
  try {
    const projectRef = doc(firestore, 'projects', id);
    await setDoc(projectRef, {
        ...rest,
        techStack: techStack.split(',').map(t => t.trim()),
        imageUrls: imageUrls ? imageUrls.split(',').map(t => t.trim()) : [],
    }, { merge: true });

    revalidatePath("/admin/projects");
    revalidatePath(`/projects/${id}`);
    revalidatePath("/projects");

    return { success: true, message: "Project updated." };

  } catch (error) {
    console.error("Error updating project:", error);
    return { success: false, message: "Failed to update project." };
  }
}

export async function deleteProject(id: string) {
  if (!id) {
    return { success: false, message: "Project ID is required." };
  }
  
  try {
    await deleteDoc(doc(firestore, 'projects', id));

    revalidatePath("/admin/projects");
    revalidatePath("/projects");
    
    return { success: true, message: "Project deleted." };

  } catch (error) {
    console.error("Error deleting project:", error);
    return { success: false, message: "Failed to delete project." };
  }
}

export async function updateProjectOrder(projects: { id: string; order: number }[]) {
  try {
    const batch = [];
    for (const project of projects) {
        const projectRef = doc(firestore, 'projects', project.id);
        batch.push(setDoc(projectRef, { order: project.order }, { merge: true }));
    }
    await Promise.all(batch);

    revalidatePath('/admin/projects');
    revalidatePath('/projects');

    return { success: true, message: "Project order updated." };
  } catch (error) {
    console.error("Error updating project order:", error);
    return { success: false, message: "Failed to update project order." };
  }
}
