import type { Mission, MissionXPTransaction } from "../missions/types";
import type { Campaign } from "./types";

export interface CampaignMetrics {
  assignedMissions: Mission[];
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  xpEarned: number;
  unavailableMissionIds: string[];
}

export function getCampaignMetrics(
  campaign: Campaign,
  missions: Mission[],
  xpTransactions: MissionXPTransaction[]
): CampaignMetrics {
  const missionById = new Map(missions.map((mission) => [mission.id, mission]));
  const assignedMissions = campaign.missionIds
    .map((id) => missionById.get(id))
    .filter((mission): mission is Mission => mission !== undefined);

  const unavailableMissionIds = campaign.missionIds.filter(
    (id) => !missionById.has(id)
  );

  const completedIds = new Set(
    assignedMissions
      .filter((mission) => mission.status === "completed")
      .map((mission) => mission.id)
  );

  // If a completed mission was later deleted, its permanent XP transaction
  // preserves evidence that it had been completed for this campaign.
  for (const id of unavailableMissionIds) {
    if (
      xpTransactions.some(
        (transaction) =>
          transaction.missionId === id &&
          transaction.type === "mission_completion"
      )
    ) {
      completedIds.add(id);
    }
  }

  const totalCount = campaign.missionIds.length;
  const completedCount = completedIds.size;
  const xpEarned = xpTransactions
    .filter((transaction) => campaign.missionIds.includes(transaction.missionId))
    .reduce((total, transaction) => total + transaction.amount, 0);

  return {
    assignedMissions,
    completedCount,
    totalCount,
    progressPercent:
      totalCount === 0 ? 0 : (completedCount / totalCount) * 100,
    xpEarned,
    unavailableMissionIds,
  };
}