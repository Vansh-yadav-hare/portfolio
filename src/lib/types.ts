export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  images?: string[];
  technologies: string[];
  link?: string;
  github?: string;
  featured: boolean;
  date: Date;
  metrics?: {
    users?: number;
    stars?: number;
    downloads?: number;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: Date;
  author: string;
  image: string;
  content: string;
  readingTime: number;
  tags: string[];
}

export interface Skill {
  name: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  category: string;
  yearsOfExperience: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
