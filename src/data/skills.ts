export interface Skill {
  name: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  yearsOfExperience: number;
  category: string;
}

export const skills: Skill[] = [
  // Languages
  { name: "JavaScript", level: "expert", yearsOfExperience: 3, category: "Languages" },
  { name: "Python", level: "advanced", yearsOfExperience: 3, category: "Languages" },
  { name: "C++", level: "advanced", yearsOfExperience: 4, category: "Languages" },
  { name: "C", level: "intermediate", yearsOfExperience: 3, category: "Languages" },

  // AI & GenAI
  { name: "LangChain", level: "expert", yearsOfExperience: 2, category: "AI & GenAI" },
  { name: "LangGraph", level: "expert", yearsOfExperience: 1, category: "AI & GenAI" },
  { name: "RAG Pipelines", level: "expert", yearsOfExperience: 2, category: "AI & GenAI" },
  { name: "OpenAI API", level: "expert", yearsOfExperience: 2, category: "AI & GenAI" },
  { name: "Gemini API", level: "expert", yearsOfExperience: 2, category: "AI & GenAI" },
  { name: "Vector Embeddings", level: "expert", yearsOfExperience: 2, category: "AI & GenAI" },
  { name: "Prompt Engineering", level: "expert", yearsOfExperience: 2, category: "AI & GenAI" },

  // Frontend
  { name: "React.js", level: "expert", yearsOfExperience: 3, category: "Frontend" },
  { name: "Tailwind CSS", level: "expert", yearsOfExperience: 3, category: "Frontend" },
  { name: "HTML5", level: "expert", yearsOfExperience: 4, category: "Frontend" },
  { name: "CSS3", level: "expert", yearsOfExperience: 4, category: "Frontend" },

  // Backend
  { name: "Node.js", level: "expert", yearsOfExperience: 3, category: "Backend" },
  { name: "Express.js", level: "expert", yearsOfExperience: 3, category: "Backend" },
  { name: "JWT", level: "expert", yearsOfExperience: 3, category: "Backend" },
  { name: "Bcrypt", level: "expert", yearsOfExperience: 3, category: "Backend" },

  // Databases
  { name: "MongoDB", level: "expert", yearsOfExperience: 3, category: "Databases" },
  { name: "Mongoose", level: "expert", yearsOfExperience: 3, category: "Databases" },
  { name: "ChromaDB", level: "advanced", yearsOfExperience: 1, category: "Databases" },
  { name: "Pinecone", level: "advanced", yearsOfExperience: 1, category: "Databases" },

  // API Integration
  { name: "RESTful APIs", level: "expert", yearsOfExperience: 3, category: "API Integration" },
  { name: "Webhooks", level: "advanced", yearsOfExperience: 2, category: "API Integration" },
  { name: "Axios", level: "expert", yearsOfExperience: 3, category: "API Integration" },
  { name: "Stripe API", level: "advanced", yearsOfExperience: 2, category: "API Integration" },
  { name: "ImageKit API", level: "advanced", yearsOfExperience: 2, category: "API Integration" },

  // Tools
  { name: "Git", level: "advanced", yearsOfExperience: 4, category: "Tools" },
  { name: "GitHub", level: "advanced", yearsOfExperience: 4, category: "Tools" },
  { name: "Postman", level: "advanced", yearsOfExperience: 3, category: "Tools" },
  { name: "VS Code", level: "expert", yearsOfExperience: 4, category: "Tools" },
];
