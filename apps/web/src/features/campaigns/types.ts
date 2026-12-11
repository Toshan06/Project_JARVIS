export type CampaignStatus =
  | "planning"
  | "active"
  | "on_hold"
  | "completed"
  | "archived";

export type CampaignPriority = "low" | "medium" | "high" | "critical";

export interface Campaign {
  id: string;
  title: string;
  description: string;
  status: CampaignStatus;
  priority: CampaignPriority;
  missionIds: string[];
  startDate?: string;
  deadline?: string;
  createdAt: string;
  completedAt?: string;
}

export interface CreateCampaignInput {
  title: string;
  description: string;
  priority: CampaignPriority;
  startDate?: string;
  deadline?: string;
  status?: CampaignStatus;
}

export type UpdateCampaignInput = Partial<
  Pick<
    Campaign,
    | "title"
    | "description"
    | "status"
    | "priority"
    | "startDate"
    | "deadline"
  >
>;