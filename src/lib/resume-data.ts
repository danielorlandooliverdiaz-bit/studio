import type { ResumeData } from './definitions';

export const resumeData: ResumeData = {
  name: 'Jane Doe',
  title: 'Senior Full-Stack Engineer & AI Specialist',
  contact: {
    email: 'jane.doe@email.com',
    website: 'kerkt.dev',
    linkedin: 'linkedin.com/in/janedoe',
    github: 'github.com/janedoe',
  },
  summary:
    'Innovative and results-driven Senior Full-Stack Engineer with over a decade of experience in building and scaling complex web applications. Proven ability to lead projects from concept to deployment. Recently specializing in the integration of AI and Large Language Models (LLMs) to create intelligent, next-generation user experiences. Passionate about clean code, performance optimization, and continuous learning.',
  skills: [
    {
      category: 'Languages',
      technologies: ['TypeScript', 'JavaScript (ESNext)', 'Python', 'HTML5', 'CSS3/SCSS'],
    },
    {
      category: 'Frameworks & Libraries',
      technologies: ['Next.js', 'React', 'Node.js', 'Express', 'Tailwind CSS', 'tRPC'],
    },
    {
      category: 'Databases & Cloud',
      technologies: ['PostgreSQL', 'MongoDB', 'Firebase', 'Google Cloud Platform (GCP)', 'Vercel'],
    },
    {
      category: 'AI / Machine Learning',
      technologies: ['Genkit', 'LLM Integration', 'Prompt Engineering', 'RAG', 'TensorFlow.js'],
    },
    {
      category: 'Tooling & DevOps',
      technologies: ['Git', 'Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'Webpack'],
    },
  ],
  experience: [
    {
      role: 'Lead AI Engineer',
      company: 'InnovateAI Corp',
      period: '2021 - Present',
      description: [
        'Architected and developed a new AI-powered feature using Genkit and Google\'s Gemini models, resulting in a 40% increase in user engagement.',
        'Led a team of 5 engineers in the design and implementation of a scalable microservices architecture for our flagship product.',
        'Optimized Next.js application performance, reducing initial load times by 60% through server components and advanced caching strategies.',
        'Established and enforced coding standards and best practices, including comprehensive testing and CI/CD pipelines.',
      ],
    },
    {
      role: 'Senior Frontend Engineer',
      company: 'Tech Solutions Inc.',
      period: '2018 - 2021',
      description: [
        'Developed and maintained the user interface for a high-traffic e-commerce platform using React and Redux.',
        'Collaborated with UX/UI designers to translate complex requirements into responsive and accessible components.',
        'Mentored junior developers and conducted regular code reviews to ensure code quality and consistency.',
      ],
    },
    {
      role: 'Full-Stack Developer',
      company: 'Digital Creations LLC',
      period: '2015 - 2018',
      description: [
        'Built and deployed full-stack web applications for various clients using the MERN stack (MongoDB, Express, React, Node.js).',
        'Managed project timelines and client communication to ensure successful project delivery.',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Science in Computer Science',
      institution: 'Georgia Institute of Technology',
      period: '2013 - 2015',
    },
    {
      degree: 'Bachelor of Science in Software Engineering',
      institution: 'University of California, Irvine',
      period: '2009 - 2013',
    },
  ],
};
