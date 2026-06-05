// Neural Architecture data model for the skills section
// Feed-forward network: Input → Knowledge → Systems → Output

export interface NeuralNode {
  id: string;
  label: string;
  description: string;
  tags?: string[];
}

export interface NeuralLayer {
  id: string;
  label: string;
  nodes: NeuralNode[];
}

export interface NeuralConnection {
  from: string;
  to: string;
}

export const neuralLayers: NeuralLayer[] = [
  {
    id: "input",
    label: "Input Layer",
    nodes: [
      {
        id: "programming",
        label: "Programming",
        description:
          "The foundation for building software systems, AI tools, and production applications.",
      },
      {
        id: "ai-curiosity",
        label: "AI Curiosity",
        description:
          "The drive to explore models, intelligence, automation, and new AI system possibilities.",
      },
      {
        id: "problem-solving",
        label: "Problem Solving",
        description:
          "Breaking real-world challenges into structured, buildable technical solutions.",
      },
    ],
  },
  {
    id: "knowledge",
    label: "Knowledge Layer",
    nodes: [
      {
        id: "machine-learning",
        label: "Machine Learning",
        description:
          "Building predictive systems using data, features, models, and evaluation.",
        tags: ["Supervised", "Unsupervised", "Features", "Evaluation"],
      },
      {
        id: "deep-learning",
        label: "Deep Learning",
        description:
          "Using neural networks for complex perception, language, and representation learning.",
        tags: ["CNNs", "Transformers", "Training", "Architectures"],
      },
      {
        id: "cv-nlp",
        label: "Computer Vision & NLP",
        description:
          "Applying AI to visual understanding and language-based intelligence.",
        tags: ["Detection", "Recognition", "NLU", "Generation"],
      },
      {
        id: "product-engineering",
        label: "Product Engineering",
        description:
          "Turning technical systems into usable applications with frontend, backend, and databases.",
        tags: ["React", "APIs", "Databases", "Deployment"],
      },
    ],
  },
  {
    id: "systems",
    label: "Systems Layer",
    nodes: [
      {
        id: "rag-systems",
        label: "RAG Systems",
        description:
          "Retrieval-augmented generation systems that connect language models with trusted knowledge sources to create grounded, useful, real-world AI applications.",
        tags: ["Retrieval", "Indexing", "Generation", "Grounding"],
      },
      {
        id: "local-llms",
        label: "Local LLMs",
        description:
          "Private and efficient language model workflows that can run closer to the user or device.",
        tags: ["Privacy", "Inference", "Optimization", "Offline AI"],
      },
      {
        id: "edge-ai",
        label: "Edge AI",
        description:
          "Deploying intelligent systems close to real-world devices for speed, privacy, and reliability.",
        tags: ["Devices", "Latency", "Sensors", "Deployment"],
      },
      {
        id: "full-stack-ai-apps",
        label: "Full-Stack AI Apps",
        description:
          "Building complete AI products with interfaces, APIs, databases, and intelligent workflows.",
        tags: ["Frontend", "Backend", "APIs", "Products"],
      },
    ],
  },
  {
    id: "output",
    label: "Output Layer",
    nodes: [
      {
        id: "intelligent-ai-products",
        label: "Intelligent AI Products",
        description:
          "Practical AI applications that users can interact with, understand, and benefit from.",
        tags: ["Usability", "Intelligence", "Product", "Value"],
      },
      {
        id: "real-world-impact",
        label: "Real-World Impact",
        description:
          "AI systems designed to solve meaningful problems beyond notebooks and demos.",
        tags: ["Deployment", "Scale", "Impact", "Reliability"],
      },
    ],
  },
];

// All inter-layer connections
// Each input → all knowledge, each knowledge → all systems, each systems → all outputs
export function generateConnections(): NeuralConnection[] {
  const connections: NeuralConnection[] = [];
  for (let i = 0; i < neuralLayers.length - 1; i++) {
    const fromLayer = neuralLayers[i];
    const toLayer = neuralLayers[i + 1];
    for (const fromNode of fromLayer.nodes) {
      for (const toNode of toLayer.nodes) {
        connections.push({ from: fromNode.id, to: toNode.id });
      }
    }
  }
  return connections;
}

// Default highlighted active pathway
export const defaultActivePath = [
  "ai-curiosity",
  "machine-learning",
  "rag-systems",
  "intelligent-ai-products",
];

// Default selected node
export const defaultActiveNodeId = "rag-systems";

// Get all nodes as a flat lookup
export function getNodeById(id: string): NeuralNode | undefined {
  for (const layer of neuralLayers) {
    const node = layer.nodes.find((n) => n.id === id);
    if (node) return node;
  }
  return undefined;
}

// Get layer for a given node id
export function getLayerForNode(nodeId: string): NeuralLayer | undefined {
  return neuralLayers.find((l) => l.nodes.some((n) => n.id === nodeId));
}

// Get all connections touching a specific node
export function getConnectionsForNode(
  nodeId: string,
  connections: NeuralConnection[]
): NeuralConnection[] {
  return connections.filter((c) => c.from === nodeId || c.to === nodeId);
}

// Check if a connection is on the active path
export function isConnectionOnPath(
  conn: NeuralConnection,
  path: string[]
): boolean {
  const fromIdx = path.indexOf(conn.from);
  const toIdx = path.indexOf(conn.to);
  return fromIdx !== -1 && toIdx !== -1 && toIdx === fromIdx + 1;
}
