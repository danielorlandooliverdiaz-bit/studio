
import React from "react";
import type { Project } from "@/lib/definitions";
import { getDocs, collection, query, orderBy } from "firebase/firestore";
import { firestore } from "@/firebase/admin-config";
import { ProjectSearch } from "./_components/project-search";

async function getProjects(): Promise<Project[]> {
  const projectsCollection = collection(firestore, 'projects');
  const q = query(projectsCollection, orderBy("order", "asc"));
  const snapshot = await getDocs(q);
  if (snapshot.empty) {
    return [];
  }
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as Project[];
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
          My Work
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          A selection of projects that showcase my skills in design and
          development.
        </p>
      </div>

      <ProjectSearch projects={projects} />
    </div>
  );
}
