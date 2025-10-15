
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import type { Project } from "@/lib/definitions";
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
import { useFirestore } from "@/firebase";
import { addDoc, collection, doc, getCountFromServer, serverTimestamp, setDoc } from "firebase/firestore";
import { revalidateProjectPaths } from "../actions";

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

interface ProjectDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  project: Project | null;
}

export function ProjectDialog({ isOpen, setIsOpen, project }: ProjectDialogProps) {
  const { toast } = useToast();
  const firestore = useFirestore();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      longDescription: "",
      techStack: "",
      imageUrl: "",
      imageUrls: "",
      liveDemoUrl: "",
      repoUrl: "",
    },
  });

  React.useEffect(() => {
    if (isOpen) {
        form.reset({
            title: project?.title || "",
            description: project?.description || "",
            longDescription: project?.longDescription || "",
            techStack: project?.techStack.join(", ") || "",
            imageUrl: project?.imageUrl || "",
            imageUrls: project?.imageUrls?.join(", ") || "",
            liveDemoUrl: project?.liveDemoUrl || "",
            repoUrl: project?.repoUrl || "",
        });
    }
  }, [project, form, isOpen]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!firestore) return;
    
    const { techStack, imageUrls, ...rest } = values;
    const dataToSave = {
        ...rest,
        techStack: techStack.split(',').map(t => t.trim()),
        imageUrls: imageUrls ? imageUrls.split(',').map(t => t.trim()) : [],
    }

    try {
        if (project) {
            const projectRef = doc(firestore, 'projects', project.id);
            await setDoc(projectRef, dataToSave, { merge: true });
        } else {
            const projectsCollection = collection(firestore, 'projects');
            const snapshot = await getCountFromServer(projectsCollection);
            const order = snapshot.data().count + 1;
            await addDoc(projectsCollection, {
                ...dataToSave,
                createdAt: serverTimestamp(),
                order: order
            });
        }

        await revalidateProjectPaths(project?.id);
        toast({ title: `Project ${project ? "updated" : "created"} successfully` });
        setIsOpen(false);
    } catch(error) {
        console.error("Error saving project: ", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to save project." });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-primary text-glow">{project ? "Edit" : "Create"} Project</DialogTitle>
          <DialogDescription>
            {project ? "Make changes to your project here." : "Add a new project to your portfolio."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-4">
            <FormField control={form.control} name="title" render={({ field }) => (
              <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="description" render={({ field }) => (
              <FormItem><FormLabel>Short Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="longDescription" render={({ field }) => (
              <FormItem><FormLabel>Long Description (HTML supported)</FormLabel><FormControl><Textarea className="min-h-48" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="techStack" render={({ field }) => (
              <FormItem><FormLabel>Tech Stack (comma separated)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="imageUrl" render={({ field }) => (
              <FormItem><FormLabel>Main Image URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="imageUrls" render={({ field }) => (
              <FormItem><FormLabel>Gallery Image URLs (comma separated)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="liveDemoUrl" render={({ field }) => (
              <FormItem><FormLabel>Live Demo URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="repoUrl" render={({ field }) => (
              <FormItem><FormLabel>Repository URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <DialogFooter className="mt-4 pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Saving..." : "Save Project"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
