export interface Skill {
  name: string;
  category: string;
  description: string;
}

export const skills: Skill[] = [
  { name: "Python", category: "Language", description: "Core language for AI systems and automation." },
  { name: "Java", category: "Language", description: "Object-oriented programming and backend fundamentals." },
  { name: "Machine Learning", category: "AI", description: "Model development for real-world predictive systems." },
  { name: "Deep Learning", category: "AI", description: "Neural networks for vision, language, and perception tasks." },
  { name: "Computer Vision", category: "AI", description: "Image-based intelligence, detection, recognition, and analysis." },
  { name: "NLP", category: "AI", description: "Language understanding and intelligent text workflows." },
  { name: "FastAPI", category: "Backend", description: "High-performance Python APIs for AI products." },
  { name: "Next.js", category: "Frontend", description: "Production web applications with modern React architecture." },
  { name: "React", category: "Frontend", description: "Interactive interfaces and product-level UI systems." },
  { name: "Vue.js", category: "Frontend", description: "Component-driven frontend development." },
  { name: "MongoDB", category: "Database", description: "Flexible document database for app development." },
  { name: "RAG", category: "AI Systems", description: "Retrieval-augmented generation for document intelligence." },
  { name: "Local LLMs", category: "AI Systems", description: "Private, offline, and efficient language model systems." },
  { name: "Edge AI", category: "AI Systems", description: "AI that runs close to devices and real-world environments." },
  { name: "Prompt Engineering", category: "AI Systems", description: "Designing instructions that produce reliable AI behavior." },
];

export const skillCategories = [
  { name: "Language", color: "var(--muted)" },
  { name: "AI", color: "var(--accent)" },
  { name: "Backend", color: "var(--dark)" },
  { name: "Frontend", color: "var(--accent)" },
  { name: "Database", color: "var(--muted)" },
  { name: "AI Systems", color: "var(--gold)" },
];
