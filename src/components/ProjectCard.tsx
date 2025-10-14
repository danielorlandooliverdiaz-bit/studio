
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/definitions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 group-hover:border-primary/80 group-hover:shadow-xl group-hover:-translate-y-2 group-hover:shadow-primary/20">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors text-glow">
            {project.title}
          </CardTitle>
          <CardDescription className="mt-2 text-base">
            {project.description}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <div className="flex flex-wrap gap-2">
            {project.techStack.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
