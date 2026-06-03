export interface Project {
  name: string;
  theme: string;
  summary: string;
  highlights: string[];
  planetType: string;
}

export const projects: Project[] = [
  {
    name: "Reunify",
    theme: "Emergency Response World",
    summary: "Lost person identification system using facial recognition and disaster response workflows.",
    highlights: ["Facial recognition", "Disaster response", "Family reunification"],
    planetType: "emergency",
  },
  {
    name: "Prompt So Good",
    theme: "Prompt Engineering Universe",
    summary: "A prompt engineering project visualized through floating prompt fragments and AI response orbits.",
    highlights: ["Prompt design", "AI responses", "LLM experimentation"],
    planetType: "prompt",
  },
  {
    name: "Smart Bin",
    theme: "Smart City Environment",
    summary: "IoT-inspired smart waste management concept with sensors, signals, and communication beams.",
    highlights: ["IoT signals", "Sensors", "Smart city automation"],
    planetType: "city",
  },
  {
    name: "Traffic Accident Dashboard",
    theme: "Data Visualization City",
    summary: "Dashboard for traffic accident insights where charts emerge from animated city buildings.",
    highlights: ["Data visualization", "Road networks", "Analytics dashboard"],
    planetType: "traffic",
  },
  {
    name: "Local LLM Document Intelligence System",
    theme: "Knowledge Universe",
    summary: "Document intelligence system using local LLM ideas, vector databases, and retrieval pipelines.",
    highlights: ["Local LLMs", "Vector databases", "RAG pipelines"],
    planetType: "knowledge",
  },
  {
    name: "Microplastic Detection Device",
    theme: "Ocean Laboratory",
    summary: "Portable AI system concept for detecting microplastics through spectroscopy-inspired visuals.",
    highlights: ["Microplastic detection", "Spectroscopy visuals", "Portable AI system"],
    planetType: "ocean",
  },
];
