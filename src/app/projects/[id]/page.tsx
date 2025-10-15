
"use client";

import React, { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, Facebook, Linkedin, Twitter } from "lucide-react";
import { linkify } from "@/lib/utils";
import type { Project } from "@/lib/definitions";
import { doc, onSnapshot } from "firebase/firestore";
import { useFirestore } from "@/firebase";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BackToTop } from "@/components/layout/back-to-top";
import { Skeleton } from "@/components/ui/skeleton";


function ProjectDetailPageSkeleton() {
  return (
    <div className="grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2">
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-8 w-full mb-8" />
        <Skeleton className="w-full h-96 mb-8 rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-5/6" />
        </div>
      </div>
      <aside className="lg:col-span-1 space-y-8">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-32 w-full" />
      </aside>
    </div>
  );
}


export default function ProjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();
  
  useEffect(() => {
    if (!firestore || !params.id) return;
    setLoading(true);

    const docRef = doc(firestore, 'projects', params.id);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setProject({ id: docSnap.id, ...docSnap.data() } as Project);
      } else {
        setProject(null); // Or handle not found case
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching project: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, params.id]);


  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <ProjectDetailPageSkeleton />
      </div>
    );
  }

  if (!project) {
    return notFound();
  }
  
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `Check out this project: ${project.title}`;


  return (
    <>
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
              {project.imageUrls && project.imageUrls.map((url, index) => (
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
                {project.techStack && project.techStack.map((tech) => (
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
           <Card>
            <CardHeader>
              <CardTitle className="font-headline">Share</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="flex justify-center items-center space-x-2">
                <Button variant="outline" size="icon" asChild>
                    <Link href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`} target="_blank">
                        <Twitter className="h-5 w-5" />
                    </Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                    <Link href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}`} target="_blank">
                        <Linkedin className="h-5 w-5" />
                    </Link>
                </Button>
                 <Button variant="outline" size="icon" asChild>
                    <Link href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank">
                        <Facebook className="h-5 w-5" />
                    </Link>
                </Button>
            </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
    <BackToTop />
    </>
  );
}
