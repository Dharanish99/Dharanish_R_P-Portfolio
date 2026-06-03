export interface Achievement {
  title: string;
  type: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    title: "Createathon 2024 Winner",
    type: "Winner",
    description: "Recognized for building and presenting an impactful technology solution.",
  },
  {
    title: "AI Art Biennale Organizer",
    type: "Organizer",
    description: "Contributed to organizing an AI-focused creative and technical event.",
  },
  {
    title: "Multiple Hackathon Projects",
    type: "Builder",
    description: "Built rapid prototypes and practical AI products under competitive constraints.",
  },
  {
    title: "AI/ML Engineering Projects",
    type: "Engineer",
    description: "Developed practical systems across AI, ML, computer vision, and intelligent applications.",
  },
];
