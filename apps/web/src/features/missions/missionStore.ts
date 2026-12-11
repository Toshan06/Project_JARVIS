import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type {
  Mission,
  CreateMissionInput,
  MissionStatus,
} from "./types";

interface MissionState {
  missions: Mission[];

  addMission: (data: CreateMissionInput) => void;

  updateMission: (
    id: string,
    updates: Partial<Mission>
  ) => void;

  deleteMission: (id: string) => void;

  updateStatus: (
    id: string,
    status: MissionStatus
  ) => void;

  toggleCompletion: (id: string) => void;
}

const initialMissions: Mission[] = [
  {
    id: "mission-001",
    title: "Complete academic assignment",
    description: "Finish pending college assignment.",
    domain: "academics",
    difficulty: "hard",
    priority: "high",
    estimatedDuration: 90,
    xpReward: 100,
    status: "planned",
    createdAt: new Date().toISOString(),
  },
  {
    id: "mission-002",
    title: "Work on personal project",
    description: "Make progress on ongoing development work.",
    domain: "projects",
    difficulty: "hard",
    priority: "high",
    estimatedDuration: 120,
    xpReward: 150,
    status: "in_progress",
    createdAt: new Date().toISOString(),
  },
  {
    id: "mission-003",
    title: "Complete fitness session",
    description: "Complete the planned workout.",
    domain: "fitness",
    difficulty: "moderate",
    priority: "medium",
    estimatedDuration: 45,
    xpReward: 50,
    status: "planned",
    createdAt: new Date().toISOString(),
  },
  {
    id: "mission-004",
    title: "Personal learning session",
    description: "Read and learn something new.",
    domain: "development",
    difficulty: "easy",
    priority: "low",
    estimatedDuration: 30,
    xpReward: 25,
    status: "planned",
    createdAt: new Date().toISOString(),
  },
];

export const useMissionStore = create<MissionState>()(
  persist(
    (set) => ({
      missions: initialMissions,

      addMission: (data) =>
        set((state) => ({
          missions: [
            ...state.missions,
            {
              ...data,
              id: crypto.randomUUID(),
              status: "planned",
              xpReward: getXPReward(data.difficulty),
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      updateMission: (id, updates) =>
        set((state) => ({
          missions: state.missions.map((mission) =>
            mission.id === id
              ? { ...mission, ...updates }
              : mission
          ),
        })),

      deleteMission: (id) =>
        set((state) => ({
          missions: state.missions.filter(
            (mission) => mission.id !== id
          ),
        })),

      updateStatus: (id, status) =>
        set((state) => ({
          missions: state.missions.map((mission) =>
            mission.id === id
              ? { ...mission, status }
              : mission
          ),
        })),

      toggleCompletion: (id) =>
        set((state) => ({
          missions: state.missions.map((mission) => {
            if (mission.id !== id) return mission;

            if (mission.status === "completed") {
              return {
                ...mission,
                status: "planned",
                completedAt: undefined,
              };
            }

            if (mission.status === "cancelled") {
              return mission;
            }

            return {
              ...mission,
              status: "completed",
              completedAt: new Date().toISOString(),
            };
          }),
        })),
    }),
    {
      name: "jarvis-missions",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export function getXPReward(
  difficulty: Mission["difficulty"]
): number {
  const rewards = {
    easy: 10,
    moderate: 25,
    hard: 50,
    son_of_Sparda: 200,
    heaven_or_hell: 500
  };

  return rewards[difficulty];
}