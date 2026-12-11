import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type {
  Campaign,
  CampaignStatus,
  CreateCampaignInput,
  UpdateCampaignInput,
} from "./types";

interface CampaignState {
  campaigns: Campaign[];
  addCampaign: (data: CreateCampaignInput) => void;
  updateCampaign: (id: string, updates: UpdateCampaignInput) => void;
  deleteCampaign: (id: string) => void;
  setCampaignStatus: (id: string, status: CampaignStatus) => void;
  assignMission: (campaignId: string, missionId: string) => void;
  removeMission: (campaignId: string, missionId: string) => void;
  removeUnavailableMission: (campaignId: string, missionId: string) => void;
}

export const useCampaignStore = create<CampaignState>()(
  persist(
    (set) => ({
      campaigns: [],

      addCampaign: (data) =>
        set((state) => ({
          campaigns: [
            ...state.campaigns,
            {
              ...data,
              id: crypto.randomUUID(),
              status: data.status ?? "planning",
              missionIds: [],
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      updateCampaign: (id, updates) =>
        set((state) => ({
          campaigns: state.campaigns.map((campaign) => {
            if (campaign.id !== id) return campaign;

            const nextStatus = updates.status ?? campaign.status;
            return {
              ...campaign,
              ...updates,
              completedAt:
                nextStatus === "completed"
                  ? campaign.completedAt ?? new Date().toISOString()
                  : undefined,
            };
          }),
        })),

      deleteCampaign: (id) =>
        set((state) => ({
          campaigns: state.campaigns.filter(
            (campaign) => campaign.id !== id
          ),
        })),

      setCampaignStatus: (id, status) =>
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === id
              ? {
                  ...campaign,
                  status,
                  completedAt:
                    status === "completed"
                      ? campaign.completedAt ?? new Date().toISOString()
                      : undefined,
                }
              : campaign
          ),
        })),

      assignMission: (campaignId, missionId) =>
        set((state) => ({
          campaigns: state.campaigns.map((campaign) => {
            if (campaign.id !== campaignId) return campaign;
            if (campaign.missionIds.includes(missionId)) return campaign;

            return {
              ...campaign,
              missionIds: [...campaign.missionIds, missionId],
            };
          }),
        })),

      removeMission: (campaignId, missionId) =>
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === campaignId
              ? {
                  ...campaign,
                  missionIds: campaign.missionIds.filter(
                    (id) => id !== missionId
                  ),
                }
              : campaign
          ),
        })),

      removeUnavailableMission: (campaignId, missionId) =>
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === campaignId
              ? {
                  ...campaign,
                  missionIds: campaign.missionIds.filter(
                    (id) => id !== missionId
                  ),
                }
              : campaign
          ),
        })),
    }),
    {
      name: "jarvis-campaigns",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);