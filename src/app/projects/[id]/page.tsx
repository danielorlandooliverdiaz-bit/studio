
"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProjectById } from "@/lib/data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/definitions";
import { linkify } from "@/lib/utils";

export default function ProjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [project, setProject] = useState<Project | undefined | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setProject(null); // Set to null to show loading state
      const data = await getProjectById(params.id);
      setProject(data);
    };
    fetchData();
  }, [params.id]);


  if (project === null) {
    return <div className="container mx-auto px-4 py-16 text-center">Loading project...</div>;
  }

  if (project === undefined) {
    notFound();
  }


  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            {project.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            {project.description}
          </p>

          <Carousel className="w-full mb-8 rounded-lg overflow-hidden shadow-lg">
            <CarouselContent>
              {project.imageUrls.map((url, index) => (
                <CarouselItem key={index}>
                  <div className="relative h-96">
                    <Image
                      src={url}
                      alt={`${project.title} screenshot ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>

          <div
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: linkify(project.longDescription) }}
          />
        </div>
        <aside className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Tech Stack</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Project Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.repoUrl && (
                <Button asChild className="w-full">
                  <Link href={project.repoUrl} target="_blank">
                    <Github className="mr-2 h-4 w-4" />
                    Code Repository
                  </Link>
                </Button>
              )}
              {project.liveDemoUrl && (
                <Button asChild variant="secondary" className="w-full">
                  <Link href={project.liveDemoUrl} target="_blank">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
