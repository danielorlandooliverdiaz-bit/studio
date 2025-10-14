
"use client";

import { getProjects } from "@/lib/data";
import { ProjectsDataTable } from "./_components/projects-data-table";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/definitions";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getProjects();
      setProjects(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary text-glow">Projects</h1>
      </div>
      {loading ? <p>Loading projects...</p> : <ProjectsDataTable data={projects} />}
    </div>
  );
}
