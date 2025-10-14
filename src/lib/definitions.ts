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
};

export type BlogArticle = {
  slug: string;
  title: string;
  extract: string;
  content: string; // Will be markdown/html string
  publishedAt: string; // ISO date string
  imageUrl: string;
};
