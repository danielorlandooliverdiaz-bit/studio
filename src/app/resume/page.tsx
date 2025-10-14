
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { resumeData } from "@/lib/resume-data";
import { Globe, Mail, Github, Linkedin, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BackToTop } from "@/components/layout/back-to-top";

export default function ResumePage() {
  
  const handlePrint = () => {
    window.print();
  }

  return (
    <>
    <div className="container mx-auto px-4 py-16 print-container">
      <header className="text-center mb-12 no-print">
        <h1 className="font-headline text-4xl md:text-5xl tracking-tighter glitch">
          <span aria-hidden="true">RESUME</span>
          RESUME
          <span aria-hidden="true">RESUME</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          &gt; My professional background and technical expertise.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-8">
          <Card className="border-primary/20 print-card">
            <CardHeader>
              <CardTitle className="text-primary text-glow print-text-glow print-text-primary">Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary print-text-primary" />
                <a href={`mailto:${resumeData.contact.email}`} className="hover:text-primary transition-colors">
                  {resumeData.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Globe className="h-5 w-5 text-primary print-text-primary" />
                <Link href={`https://${resumeData.contact.website}`} target="_blank" className="hover:text-primary transition-colors">
                  {resumeData.contact.website}
                </Link>
              </div>
              <div className="flex items-center gap-4">
                <Linkedin className="h-5 w-5 text-primary print-text-primary" />
                <Link href={`https://${resumeData.contact.linkedin}`} target="_blank" className="hover:text-primary transition-colors">
                  {resumeData.contact.linkedin}
                </Link>
              </div>
              <div className="flex items-center gap-4">
                <Github className="h-5 w-5 text-primary print-text-primary" />
                <Link href={`https://${resumeData.contact.github}`} target="_blank" className="hover:text-primary transition-colors">
                  {resumeData.contact.github}
                </Link>
              </div>
               <Button className="w-full mt-4 no-print" onClick={handlePrint}>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </CardContent>
          </Card>

          <Card className="border-primary/20 print-card">
            <CardHeader>
              <CardTitle className="text-primary text-glow print-text-glow print-text-primary">Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {resumeData.skills.map((skill) => (
                <div key={skill.category}>
                  <h3 className="font-bold mb-2 text-foreground">{`// ${skill.category}`}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="border-primary/50">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

           <Card className="border-primary/20 print-card">
            <CardHeader>
              <CardTitle className="text-primary text-glow print-text-glow print-text-primary">Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {resumeData.education.map((edu) => (
                <div key={edu.institution}>
                  <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                  <p className="text-muted-foreground">{edu.institution}</p>
                  <p className="text-xs text-muted-foreground">{edu.period}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-8">
           <Card className="border-primary/20 print-card">
            <CardHeader>
               <CardTitle className="text-2xl text-foreground">{resumeData.name}</CardTitle>
               <CardDescription className="text-primary text-glow print-text-glow print-text-primary">{resumeData.title}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{resumeData.summary}</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 print-card">
            <CardHeader>
              <CardTitle className="text-primary text-glow print-text-glow print-text-primary">Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              {resumeData.experience.map((exp) => (
                <div key={exp.company} className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-primary/20">
                   <div className="absolute left-[-2px] top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-background"></div>
                  <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-muted-foreground font-medium">
                    {exp.company} <span className="text-primary/80 ml-2 text-xs">| {exp.period}</span>
                  </p>
                  <ul className="mt-4 list-none space-y-2">
                    {exp.description.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-primary mr-2 mt-1">&#9657;</span>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    <BackToTop />
    </>
  );
}
