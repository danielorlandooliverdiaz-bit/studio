
import { Timestamp } from "firebase/firestore";

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  imageUrl: string;
  imageUrls: string[];
  liveDemoUrl?: string;
  repoUrl?: string;
  order: number;
  createdAt: Timestamp;
};

export type BlogArticle = {
  slug: string;
  title: string;
  extract: string;
  content: string; // Will be markdown/html string
  publishedAt: string; // ISO date string
  imageUrl: string;
};

export type Skill = {
  category: string;
  technologies: string[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string[];
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
};

export type ResumeData = {
  name: string;
  title: string;
  contact: {
    email: string;
    website: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  skills: Skill[];
  experience: Experience[];
  education: Education[];
};

export type GuestbookEntry = {
    id: string;
    name: string;
    message: string;
    createdAt: string; // Stored as ISO string on client, but can be Timestamp from server
};
