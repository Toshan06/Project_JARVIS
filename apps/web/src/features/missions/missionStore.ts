import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type {
  Mission,
  CreateMissionInput,
  MissionStatus,
  MissionXPTransaction,
} from "./types";

interface MissionState {
  missions: Mission[];
  xpTransactions: MissionXPTransaction[];

  addMission: (data: CreateMissionInput) => string;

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

// Centralized mission status transition.
// XP is awarded only once per mission.
function applyMissionStatus(
  state: MissionState,
  missionId: string,
  status: MissionStatus
): MissionState {
  const mission = state.missions.find(
    (item) => item.id === missionId
  );

  if (!mission || mission.status === "cancelled") {
    return state;
  }

  if (status === "completed") {
    const completedAt = mission.completedAt ?? new Date().toISOString();

    const alreadyAwarded = state.xpTransactions.some(
      (transaction) =>
        transaction.missionId === missionId &&
        transaction.type === "mission_completion"
    );

    const updatedMissions = state.missions.map((item) =>
      item.id === missionId
        ? { ...item, status: "completed" as const, completedAt }
        : item
    );

    if (alreadyAwarded) {
      return {
        ...state,
        missions: updatedMissions,
      };
    }

    const transaction: MissionXPTransaction = {
      id: `mission-completion-${missionId}`,
      missionId,
      missionTitle: mission.title,
      type: "mission_completion",
      amount: mission.xpReward,
      createdAt: completedAt,
    };

    return {
      ...state,
      missions: updatedMissions,
      xpTransactions: [
        ...state.xpTransactions,
        transaction,
      ],
    };
  }

  const updatedMissions = state.missions.map((item) =>
    item.id === missionId
      ? {
          ...item,
          status,
          // Reopening clears the current completion timestamp.
          // The original XP transaction remains untouched.
          completedAt:
            status === "cancelled"
              ? item.completedAt
              : undefined,
        }
      : item
  );

  return {
    ...state,
    missions: updatedMissions,
  };
}

export const useMissionStore = create<MissionState>()(
  persist(
    (set) => ({
      missions: initialMissions,
      xpTransactions: [],

      addMission: (data) => {
        const id = crypto.randomUUID();

        set((state) => ({
          missions: [
            ...state.missions,
            {
              ...data,
              id,
              status: "planned",
              xpReward: getXPReward(data.difficulty),
              createdAt: new Date().toISOString(),
            },
          ],
        }));

        return id;
      },

      updateMission: (id, updates) =>
        set((state) => {
          const mission = state.missions.find(
            (item) => item.id === id
          );

          if (!mission) return state;

          const { status, ...otherUpdates } = updates;

          // Cancelled missions cannot be reactivated.
          const safeUpdates =
            mission.status === "cancelled"
              ? otherUpdates
              : otherUpdates;

          const nextState: MissionState = {
            ...state,
            missions: state.missions.map((item) =>
              item.id === id
                ? { ...item, ...safeUpdates }
                : item
            ),
          };

          if (status !== undefined) {
            return applyMissionStatus(
              nextState,
              id,
              status
            );
          }

          return nextState;
        }),

      deleteMission: (id) =>
        set((state) => ({
          // XP transactions are deliberately preserved.
          missions: state.missions.filter(
            (mission) => mission.id !== id
          ),
        })),

      updateStatus: (id, status) =>
        set((state) =>
          applyMissionStatus(state, id, status)
        ),

      toggleCompletion: (id) =>
        set((state) => {
          const mission = state.missions.find(
            (item) => item.id === id
          );

          if (!mission || mission.status === "cancelled") {
            return state;
          }

          const nextStatus: MissionStatus =
            mission.status === "completed"
              ? "planned"
              : "completed";

          return applyMissionStatus(
            state,
            id,
            nextStatus
          );
        }),
    }),
    {
      name: "jarvis-missions",
      storage: createJSONStorage(() => localStorage),
      version: 1,

      // Migrate existing completed missions into the XP ledger.
      migrate: (persistedState, _version) => {
        const persisted = persistedState as {
          missions?: Mission[];
          xpTransactions?: MissionXPTransaction[];
        };

        const missions = Array.isArray(persisted?.missions)
          ? persisted.missions
          : initialMissions;

        const xpTransactions =
          Array.isArray(persisted?.xpTransactions)
            ? persisted.xpTransactions
            : missions
                .filter(
                  (mission) => mission.status === "completed"
                )
                .map((mission) => ({
                  id: `mission-completion-${mission.id}`,
                  missionId: mission.id,
                  missionTitle: mission.title,
                  type: "mission_completion" as const,
                  amount: mission.xpReward,
                  createdAt:
                    mission.completedAt ?? mission.createdAt,
                }));

        return {
          missions,
          xpTransactions,
        };
      },
    }
  )
);

export function getXPReward(
  difficulty: Mission["difficulty"]
): number {
  const rewards: Record<Mission["difficulty"], number> = {
    easy: 10,
    moderate: 25,
    hard: 50,
    son_of_Sparda: 200,
    heaven_or_hell: 500,
  };

  return rewards[difficulty];
}