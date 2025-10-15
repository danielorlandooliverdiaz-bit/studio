
"use client";

import { ProjectsDataTable } from "./_components/projects-data-table";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/definitions";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useFirestore } from "@/firebase";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) return;

    setLoading(true);
    const projectsCollection = collection(firestore, 'projects');
    const q = query(projectsCollection, orderBy("order", "asc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const data: Project[] = [];
        querySnapshot.forEach((doc) => {
            data.push({ id: doc.id, ...doc.data() } as Project);
        });
        setProjects(data);
        setLoading(false);
    }, (error) => {
        console.error("Error fetching projects:", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary text-glow">Projects</h1>
      </div>
      {loading ? <p>Loading projects...</p> : <ProjectsDataTable data={projects} />}
    </div>
  );
}
