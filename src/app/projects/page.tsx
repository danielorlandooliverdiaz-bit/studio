
"use client";

import React, { useEffect, useState } from "react";
import type { Project } from "@/lib/definitions";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { ProjectSearch } from "./_components/project-search";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) return;
    setLoading(true);
    const projectsCollection = collection(firestore, 'projects');
    const q = query(projectsCollection, orderBy("order", "asc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (snapshot.empty) {
        setProjects([]);
      } else {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Project[];
        setProjects(data);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching projects:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);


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

      <ProjectSearch projects={projects} loading={loading} />
    </div>
  );
}
