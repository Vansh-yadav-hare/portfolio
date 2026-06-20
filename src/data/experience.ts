export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const experience: Experience[] = [
  {
    id: "freelance-dev",
    role: "Full-Stack & AI Developer",
    company: "Freelance / Self-Directed Projects",
    location: "JSS Academy of Technical Education (Noida, India)",
    startDate: "2023-01",
    endDate: "Present",
    description: "Developing end-to-end production systems using full-stack web and generative AI frameworks.",
    achievements: [
      "Delivered three end-to-end, production-grade web applications using the MERN stack and state-of-the-art GenAI orchestrations.",
      "Reduced backend API response latency by 35% by implementing CDN-optimized asset delivery and RESTful path restructuring.",
      "Integrated OpenAI, Gemini, Stripe, and ImageKit APIs; designed prompts resulting in a 40% accuracy bump for LLM queries."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "LangChain", "LangGraph", "Gemini API", "OpenAI API", "Stripe"]
  }
];
