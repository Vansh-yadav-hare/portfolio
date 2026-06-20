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

export const projects: Project[] = [
  {
    id: "quickgpt",
    title: "QuickGPT — AI Chatbot Platform",
    description: "Full-stack ChatGPT-like AI assistant with multi-turn conversational memory, RAG document Q&A, and Stripe billing.",
    longDescription: "Engineered a production-grade full-stack conversational AI assistant. Integrated LangChain with Gemini API for dynamic token handling, prompt templates, and conversational history memory chains. Implemented a Document Q&A RAG pipeline using Pinecone vector database achieving 90% retrieval accuracy. Optimized image payloads using ImageKit CDN reducing asset loading times by 40%.",
    image: "/images/projects/quickgpt.png",
    technologies: ["React.js", "Node.js", "MongoDB", "LangChain", "Gemini API", "Pinecone", "Stripe"],
    link: "https://quickgpt.demo",
    github: "https://github.com/Vansh-yadav-hare/QuickGPT",
    featured: true,
    date: new Date("2025-02-10"),
    metrics: { users: 1500, stars: 120, downloads: 450 }
  },
  {
    id: "langgraph-assistant",
    title: "LangGraph AI Research Assistant",
    title_short: "LangGraph Research Tool",
    description: "Multi-agent research assistant utilizing LangGraph for stateful, graph-based agent coordination and semantic search.",
    longDescription: "Designed and built a stateful multi-agent system leveraging LangGraph for complex task decomposition and researcher workflows. Applied OpenAI API prompt engineering strategies (Chain-of-Thought, few-shot prompts) leading to a 35% improvement in context accuracy. Formulated semantic indexing using ChromaDB and text-embedding-ada-002 models.",
    image: "/images/projects/langgraph.png",
    technologies: ["LangGraph", "LangChain", "OpenAI API", "ChromaDB", "Python"],
    link: "https://langgraph-research.demo",
    github: "https://github.com/Vansh-yadav-hare",
    featured: true,
    date: new Date("2026-03-01"),
    metrics: { users: 300, stars: 85 }
  } as any,
  {
    id: "tomato",
    title: "Tomato — Food Delivery Platform",
    description: "Full-stack food ordering platform with JWT sessions, admin/customer control hubs, and Stripe webhook logic.",
    longDescription: "Launched an end-to-end food delivery web application. Secured user sessions and dashboards with JWT-based cookies and bcrypt password hashing. Designed 15+ REST API backend paths and integrated Stripe payment webhooks for real-time transaction updates and database consistency.",
    image: "/images/projects/tomato.png",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe", "JWT"],
    link: "https://tomato-delivery.demo",
    github: "https://github.com/Vansh-yadav-hare",
    featured: true,
    date: new Date("2025-06-20"),
    metrics: { users: 2400, downloads: 350 }
  }
];
