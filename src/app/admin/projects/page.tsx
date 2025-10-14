import { getProjects } from "@/lib/data";
import { ProjectsDataTable } from "./_components/projects-data-table";

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline">Projects</h1>
      </div>
      <ProjectsDataTable data={projects} />
    </div>
  );
}
