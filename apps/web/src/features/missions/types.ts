export type MissionDifficulty =
  | "easy"
  | "moderate"
  | "hard"
  | "son_of_Sparda"
  | "heaven_or_hell";

export type MissionStatus =
  | "planned"
  | "scheduled"
  | "in_progress"
  | "completed"
  | "cancelled";

export type MissionDomain =
  | "academics"
  | "projects"
  | "fitness"
  | "extracurricular"
  | "development"
  | "personal";

export interface Mission {
  id: string;
  title: string;
  description: string;
  domain: MissionDomain;
  difficulty: MissionDifficulty;
  status: MissionStatus;
  priority: "low" | "medium" | "high";
  estimatedDuration: number;
  xpReward: number;
  deadline?: string;
  createdAt: string;
  completedAt?: string;
}

export interface CreateMissionInput {
  title: string;
  description: string;
  domain: MissionDomain;
  difficulty: MissionDifficulty;
  priority: "low" | "medium" | "high";
  estimatedDuration: number;
  deadline?: string;
}

export interface MissionXPTransaction {
  id: string;
  missionId: string;
  missionTitle: string;
  type: "mission_completion";
  amount: number;
  createdAt: string;
}