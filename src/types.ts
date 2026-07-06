export interface Formula {
  id: string;
  name: string; // e.g., "গতির ৩য় সমীকরণ" (3rd Equation of Motion)
  expression: string; // e.g., "v² = u² + 2as"
  variables: { symbol: string; meaning: string; unit: string }[];
  description: string; // Bangla description
  calculateFields: { key: string; label: string; placeholder: string; unit: string }[];
  solve: (inputs: Record<string, number>) => { result: number; steps: string[] };
}

export interface Topic {
  id: string;
  name: string; // Bangla name of topic (e.g. "ভেক্টর" or "পর্যায়বৃত্ত গতি")
  englishName: string; // English name (e.g. "Vector")
  description: string; // Detailed Bangla intro
  formulas: Formula[];
  sirSpecialNote?: string; // Sir's legendary short cut or special tip
}

export interface PhysicsCategory {
  id: string;
  name: string; // Bangla Category (e.g. "বলবিদ্যা")
  englishName: string; // English Category (e.g. "Mechanics")
  iconName: string; // Lucide icon name string
  topics: Topic[];
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  question: string; // Bangla text
  options: string[]; // 4 options
  correctIndex: number;
  explanation: string; // Sir's detailed conceptual explanation in Bangla
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export interface SimulationParam {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
}

export interface PhysicsSimulation {
  id: string;
  name: string;
  banglaName: string;
  description: string;
  params: SimulationParam[];
}
