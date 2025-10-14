
import type { Project, BlogArticle, GuestbookEntry } from "./definitions";

// Use let instead of const to allow modification
export let projects: Project[] = [
  {
    id: "1",
    title: "QuantumLeap Analytics Dashboard",
    description: "A comprehensive analytics platform for data visualization and business intelligence.",
    longDescription: "<p>QuantumLeap is a state-of-the-art analytics dashboard built with Next.js and a robust serverless backend. It provides real-time data insights through interactive charts and customizable reports.</p><p>One of the main challenges was handling large datasets efficiently on the client-side. We implemented virtualization and optimized data fetching strategies to ensure a smooth user experience, even with millions of data points.</p>",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Serverless Functions"],
    imageUrl: "https://picsum.photos/seed/proj1/600/400",
    imageUrls: [
        "https://picsum.photos/seed/proj1-1/1200/800",
        "https://picsum.photos/seed/proj1-2/1200/800",
        "https://picsum.photos/seed/proj1-3/1200/800",
    ],
    liveDemoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "2",
    title: "ConnectSphere Mobile App",
    description: "A social networking app designed to connect professionals in niche industries.",
    longDescription: "<p>ConnectSphere is a cross-platform mobile application developed using React Native. It focuses on creating meaningful professional connections by matching users based on skills and interests.</p><p>The app features real-time chat, event scheduling, and a curated content feed. Ensuring data privacy and implementing a secure authentication flow were top priorities during development.</p>",
    techStack: ["React Native", "Firebase", "Redux", "GraphQL"],
    imageUrl: "https://picsum.photos/seed/proj2/600/400",
    imageUrls: [
        "https://picsum.photos/seed/proj2-1/1200/800",
        "https://picsum.photos/seed/proj2-2/1200/800",
    ],
    liveDemoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "3",
    title: "ArtisanGems E-commerce Store",
    description: "An online marketplace for handmade jewelry and crafts, with a focus on user experience.",
    longDescription: "<p>ArtisanGems is a fully-featured e-commerce platform built on Shopify's headless architecture. The frontend, created with Next.js, offers a highly customized and performant shopping experience.</p><p>Integrating with multiple payment gateways and developing a custom inventory management system were key challenges. The result is a seamless checkout process and a beautiful storefront that highlights the unique products.</p>",
    techStack: ["Next.js", "Shopify API", "GraphQL", "Stripe"],
    imageUrl: "https://picsum.photos/seed/proj3/600/400",
    imageUrls: [
        "https://picsum.photos/seed/proj3-1/1200/800",
        "https://picsum.photos/seed/proj3-2/1200/800",
        "https://picsum.photos/seed/proj3-3/1200/800",
    ],
    repoUrl: "#",
  },
   {
    id: "4",
    title: "DevCollab - Real-time Code Editor",
    description: "A collaborative coding platform for remote teams and pair programming.",
    longDescription: "<p>DevCollab is a web-based IDE that allows multiple users to code in the same environment simultaneously. It features syntax highlighting for various languages, shared terminals, and video chat integration.</p><p>The biggest technical challenge was synchronizing document states in real-time with low latency. We used WebSockets and Conflict-free Replicated Data Types (CRDTs) to achieve this, providing a seamless collaborative experience.</p>",
    techStack: ["WebSockets", "React", "Node.js", "Monaco Editor", "WebRTC"],
    imageUrl: "https://picsum.photos/seed/proj4/600/400",
    imageUrls: [
        "https://picsum.photos/seed/proj4-1/1200/800",
    ],
    liveDemoUrl: "#",
  },
];

export let blogArticles: BlogArticle[] = [
  {
    slug: "mastering-server-components",
    title: "A Deep Dive into Next.js Server Components",
    extract: "Explore the power of React Server Components in Next.js 14. Learn how they improve performance and change the way we build web applications.",
    content: "<h2>The Evolution of React</h2><p>React has come a long way since its inception. The introduction of Server Components marks a paradigm shift in how we think about rendering and data fetching. By moving rendering to the server, we can significantly reduce the amount of JavaScript sent to the client, leading to faster initial page loads and better user experiences, especially on slower networks.</p><h3>Key Benefits</h3><ul><li>Zero-bundle-size components</li><li>Direct access to server-side data sources</li><li>Automatic code splitting</li></ul><p>This post will walk you through a practical example of refactoring a client-side component to a Server Component, highlighting the performance gains and development workflow changes.</p>",
    publishedAt: "2024-05-15T10:00:00.000Z",
    imageUrl: "https://picsum.photos/seed/blog1/800/450",
  },
  {
    slug: "the-art-of-tailwind-css",
    title: "The Art of Tailwind CSS: Tips and Tricks",
    extract: "Go beyond the basics of Tailwind CSS. This article covers advanced techniques like custom plugins, theming, and optimizing for production.",
    content: "<h2>Thinking in Utilities</h2><p>Tailwind CSS encourages a utility-first workflow, which can be incredibly productive once you get the hang of it. Instead of writing custom CSS for every component, you compose complex designs from a set of constrained primitives.</p><h3>Theming with CSS Variables</h3><p>One of Tailwind's most powerful features is its ability to be customized. We'll explore how to leverage CSS variables within your `tailwind.config.js` file to create dynamic themes that can be switched on the fly, enabling features like dark mode with ease.</p>",
    publishedAt: "2024-04-22T14:30:00.000Z",
    imageUrl: "https://picsum.photos/seed/blog2/800/450",
  },
  {
    slug: "demystifying-web-accessibility",
    title: "Demystifying Web Accessibility (a11y)",
    extract: "An introduction to web accessibility. Learn why it's crucial and how to implement best practices like semantic HTML and ARIA attributes.",
    content: "<h2>Why Accessibility Matters</h2><p>Web accessibility (often abbreviated as a11y) is the inclusive practice of ensuring there are no barriers that prevent interaction with, or access to, websites on the World Wide Web by people with physical disabilities, situational disabilities, and socio-economic restrictions on bandwidth and speed. It's not just a 'nice-to-have'; in many jurisdictions, it's a legal requirement.</p><h3>Practical Steps</h3><ol><li><strong>Use Semantic HTML:</strong> Use tags like `<nav>`, `<main>`, and `<article>` correctly.</li><li><strong>Add Alt Text to Images:</strong> Describe the content of images for screen readers.</li><li><strong>Ensure Color Contrast:</strong> Make sure text is readable against its background.</li></ol><p>By following these simple guidelines, you can make your websites more usable for everyone.</p>",
    publishedAt: "2024-03-10T09:00:00.000Z",
    imageUrl: "https://picsum.photos/seed/blog3/800/450",
  },
];

export let guestbookEntries: GuestbookEntry[] = [
    {
        id: '1',
        name: 'John Doe',
        message: 'This portfolio is awesome! Keep up the great work.',
        createdAt: new Date('2024-05-20T10:00:00Z').toISOString(),
    },
    {
        id: '2',
        name: 'Jane Smith',
        message: 'Really impressive projects. I especially liked the real-time code editor.',
        createdAt: new Date('2024-05-21T14:30:00Z').toISOString(),
    }
];

// Server-side data fetching functions
export const getProjects = async (): Promise<Project[]> => {
    return Promise.resolve(projects);
}

export const getProjectById = async (id: string): Promise<Project | undefined> => {
    return Promise.resolve(projects.find(p => p.id === id));
}

export const getBlogArticles = async (): Promise<BlogArticle[]> => {
    return Promise.resolve(blogArticles);
}

export const getBlogArticleBySlug = async (slug: string): Promise<BlogArticle | undefined> => {
    return Promise.resolve(blogArticles.find(a => a.slug === slug));
}

export const getGuestbookEntries = async (): Promise<GuestbookEntry[]> => {
    return Promise.resolve(guestbookEntries.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
}

// Functions to modify data
export const addProject = (project: Omit<Project, 'id'>) => {
  const newProject: Project = {
    id: (Math.random() + 1).toString(36).substring(7),
    ...project,
  };
  projects.unshift(newProject);
  return newProject;
};

export const editProject = (id: string, projectData: Partial<Omit<Project, 'id'>>) => {
  const projectIndex = projects.findIndex(p => p.id === id);
  if (projectIndex === -1) return null;

  projects[projectIndex] = {
    ...projects[projectIndex],
    ...projectData
  };
  return projects[projectIndex];
};

export const removeProject = (id: string) => {
  const initialLength = projects.length;
  projects = projects.filter(p => p.id !== id);
  return projects.length < initialLength;
};


export const addBlogArticle = (article: BlogArticle) => {
  // check for duplicate slug
  if (blogArticles.some(a => a.slug === article.slug)) {
    return null;
  }
  blogArticles.unshift(article);
  return article;
}

export const editBlogArticle = (slug: string, articleData: Partial<BlogArticle>) => {
  const articleIndex = blogArticles.findIndex(a => a.slug === slug);
  if (articleIndex === -1) return null;

  const updatedArticle = {
    ...blogArticles[articleIndex],
    ...articleData,
    slug // Ensure slug is not changed
  };

  blogArticles[articleIndex] = updatedArticle;
  return updatedArticle;
}

export const removeBlogArticle = (slug: string) => {
    const initialLength = blogArticles.length;
    blogArticles = blogArticles.filter(a => a.slug !== slug);
    return blogArticles.length < initialLength;
}

export const addGuestbookEntry = (entry: Omit<GuestbookEntry, 'id' | 'createdAt'>) => {
    const newEntry: GuestbookEntry = {
        id: (Math.random() + 1).toString(36).substring(7),
        ...entry,
        createdAt: new Date().toISOString(),
    };
    guestbookEntries.push(newEntry);
    return newEntry;
}
