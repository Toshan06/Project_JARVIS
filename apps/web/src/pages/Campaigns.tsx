import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  CircleAlert,
  CirclePlus,
  Clock3,
  Edit3,
  FolderKanban,
  Flag,
  Layers3,
  ListChecks,
  MoreHorizontal,
  Plus,
  Search,
  Target,
  Trash2,
  Trophy,
  X,
} from "lucide-react";

import { useCampaignStore } from "../features/campaigns/campaignStore";
import { getCampaignMetrics } from "../features/campaigns/campaignUtils";
import type {
  Campaign,
  CampaignPriority,
  CampaignStatus,
  CreateCampaignInput,
} from "../features/campaigns/types";
import type {
  CreateMissionInput,
  MissionDifficulty,
  MissionDomain,
} from "../features/missions/types";
import { useMissionStore } from "../features/missions/missionStore";

const statusLabels: Record<CampaignStatus, string> = {
  planning: "Planning",
  active: "Active",
  on_hold: "On Hold",
  completed: "Completed",
  archived: "Archived",
};

const statusStyles: Record<CampaignStatus, string> = {
  planning: "border-slate-500/30 bg-slate-500/10 text-slate-300",
  active: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  on_hold: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  completed: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  archived: "border-slate-600/30 bg-slate-700/20 text-slate-400",
};

const priorityStyles: Record<CampaignPriority, string> = {
  low: "text-slate-400",
  medium: "text-sky-300",
  high: "text-amber-300",
  critical: "text-rose-300",
};

const inputClass =
  "w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-sky-400";
const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500";

interface CampaignFormProps {
  initialCampaign?: Campaign | null;
  onClose: () => void;
  onSubmit: (data: CreateCampaignInput) => void;
}

function CampaignForm({
  initialCampaign,
  onClose,
  onSubmit,
}: CampaignFormProps) {
  const [title, setTitle] = useState(initialCampaign?.title ?? "");
  const [description, setDescription] = useState(
    initialCampaign?.description ?? ""
  );
  const [priority, setPriority] = useState<CampaignPriority>(
    initialCampaign?.priority ?? "medium"
  );
  const [status, setStatus] = useState<CampaignStatus>(
    initialCampaign?.status ?? "planning"
  );
  const [startDate, setStartDate] = useState(
    initialCampaign?.startDate ?? ""
  );
  const [deadline, setDeadline] = useState(
    initialCampaign?.deadline ?? ""
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      startDate: startDate || undefined,
      deadline: deadline || undefined,
    });
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="my-8 w-full max-w-xl rounded-2xl border border-slate-700 bg-[#101A2B] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sky-400">
              Campaign Management
            </p>
            <h2 className="mt-1 text-lg font-semibold text-white">
              {initialCampaign ? "Edit Campaign" : "Create Campaign"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close form"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          <div>
            <label className={labelClass}>Campaign title *</label>
            <input
              autoFocus
              required
              maxLength={100}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Build Project JARVIS"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Objective / description</label>
            <textarea
              rows={3}
              maxLength={500}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe the outcome this campaign should achieve..."
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Priority</label>
              <select
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value as CampaignPriority)
                }
                className={inputClass}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Status</label>
              <select
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as CampaignStatus)
                }
                className={inputClass}
              >
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Start date</label>
              <input
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Target deadline</label>
              <input
                type="date"
                value={deadline}
                min={startDate || undefined}
                onChange={(event) => setDeadline(event.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-800 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            {initialCampaign ? "Save Changes" : "Create Campaign"}
          </button>
        </div>
      </form>
    </div>
  );
}

function formatDate(value?: string) {
  if (!value) return "Not set";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "Not set";
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function CampaignCard({
  campaign,
  onEdit,
}: {
  campaign: Campaign;
  onEdit: (campaign: Campaign) => void;
}) {
  const missions = useMissionStore((state) => state.missions);
  const xpTransactions = useMissionStore((state) => state.xpTransactions);
  const addMission = useMissionStore((state) => state.addMission);

  const assignMission = useCampaignStore((state) => state.assignMission);
  const removeMission = useCampaignStore((state) => state.removeMission);
  const removeUnavailableMission = useCampaignStore(
    (state) => state.removeUnavailableMission
  );
  const setCampaignStatus = useCampaignStore(
    (state) => state.setCampaignStatus
  );
  const deleteCampaign = useCampaignStore((state) => state.deleteCampaign);

  const [expanded, setExpanded] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [missionFormOpen, setMissionFormOpen] = useState(false);
  const [newMissionTitle, setNewMissionTitle] = useState("");
  const [newMissionDescription, setNewMissionDescription] = useState("");
  const [newMissionDomain, setNewMissionDomain] = useState<MissionDomain>("projects");
  const [newMissionDifficulty, setNewMissionDifficulty] = useState<MissionDifficulty>("moderate");
  const [newMissionPriority, setNewMissionPriority] = useState<"low" | "medium" | "high">("medium");
  const [newMissionDuration, setNewMissionDuration] = useState(60);
  const [newMissionDeadline, setNewMissionDeadline] = useState("");
  const metrics = getCampaignMetrics(campaign, missions, xpTransactions);
  const assignedIds = new Set(campaign.missionIds);
  const availableMissions = missions.filter(
    (mission) => mission.status !== "cancelled" || assignedIds.has(mission.id)
  );

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${campaign.title}"? This will not delete any of its missions or XP records.`
    );
    if (confirmed) deleteCampaign(campaign.id);
  }

  return (
    <article className="rounded-2xl border border-slate-800 bg-[#0D1727] transition hover:border-slate-700">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="rounded-xl border border-sky-400/20 bg-sky-400/10 p-3 text-sky-300">
              <FolderKanban size={21} />
            </div>
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${statusStyles[campaign.status]}`}
                >
                  {statusLabels[campaign.status]}
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider ${priorityStyles[campaign.priority]}`}
                >
                  {campaign.priority} priority
                </span>
              </div>
              <h3 className="break-words text-base font-semibold text-white">
                {campaign.title}
              </h3>
              {campaign.description && (
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-400">
                  {campaign.description}
                </p>
              )}
            </div>
          </div>

          <div className="relative shrink-0">
            <button
              onClick={() => setShowActions((value) => !value)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-800 hover:text-white"
              aria-label="Campaign actions"
            >
              <MoreHorizontal size={19} />
            </button>
            {showActions && (
              <div className="absolute right-0 top-10 z-20 w-44 rounded-xl border border-slate-700 bg-[#152238] p-1.5 shadow-xl">
                <button
                  onClick={() => {
                    onEdit(campaign);
                    setShowActions(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-800"
                >
                  <Edit3 size={15} /> Edit campaign
                </button>
                <button
                  onClick={() => {
                    handleDelete();
                    setShowActions(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-300 hover:bg-rose-400/10"
                >
                  <Trash2 size={15} /> Delete campaign
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Mission completion
            </span>
            <span className="font-mono text-sm font-semibold text-white">
              {Math.round(metrics.progressPercent)}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-400 transition-all duration-500"
              style={{ width: `${metrics.progressPercent}%` }}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Metric
            icon={<ListChecks size={15} />}
            label="Missions"
            value={`${metrics.completedCount}/${metrics.totalCount}`}
          />
          <Metric
            icon={<Trophy size={15} />}
            label="XP contribution"
            value={metrics.xpEarned.toLocaleString()}
          />
          <Metric
            icon={<CalendarDays size={15} />}
            label="Deadline"
            value={campaign.deadline ? formatDate(campaign.deadline) : "—"}
          />
          <Metric
            icon={<Clock3 size={15} />}
            label="Started"
            value={campaign.startDate ? formatDate(campaign.startDate) : "—"}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-500" htmlFor={`status-${campaign.id}`}>
              Status
            </label>
            <select
              id={`status-${campaign.id}`}
              value={campaign.status}
              onChange={(event) =>
                setCampaignStatus(
                  campaign.id,
                  event.target.value as CampaignStatus
                )
              }
              className="rounded-lg border border-slate-700 bg-[#101A2B] px-2.5 py-1.5 text-xs text-slate-300 outline-none focus:border-sky-400"
            >
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setExpanded((value) => !value)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-400/10"
          >
            Manage missions
            <ChevronDown
              size={15}
              className={`transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-800 bg-[#0A1321] px-5 py-5 sm:px-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-semibold text-white">
                Campaign missions
              </h4>
              <p className="mt-1 text-xs text-slate-500">
                Assign existing missions. A mission can belong to multiple campaigns.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[10px] text-slate-400">
                {campaign.missionIds.length} assigned
              </span>
              <button
                onClick={() => setMissionFormOpen((value) => !value)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-sky-400/10 px-3 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-400/15"
              >
                {missionFormOpen ? <X size={14} /> : <Plus size={14} />}
                {missionFormOpen ? "Close" : "Create mission"}
              </button>
            </div>
          </div>

          {missionFormOpen && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!newMissionTitle.trim()) return;

                const missionData: CreateMissionInput = {
                  title: newMissionTitle.trim(),
                  description: newMissionDescription.trim(),
                  domain: newMissionDomain,
                  difficulty: newMissionDifficulty,
                  priority: newMissionPriority,
                  estimatedDuration: Math.max(5, newMissionDuration),
                  deadline: newMissionDeadline || undefined,
                };

                const createdMissionId = addMission(missionData);
                assignMission(campaign.id, createdMissionId);

                setNewMissionTitle("");
                setNewMissionDescription("");
                setNewMissionDomain("projects");
                setNewMissionDifficulty("moderate");
                setNewMissionPriority("medium");
                setNewMissionDuration(60);
                setNewMissionDeadline("");
                setMissionFormOpen(false);
              }}
              className="mb-5 rounded-xl border border-sky-400/20 bg-sky-400/5 p-4"
            >
              <div className="mb-3 flex items-center gap-2">
                <CirclePlus size={16} className="text-sky-300" />
                <h5 className="text-sm font-semibold text-white">
                  New mission for this campaign
                </h5>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Mission title *</label>
                  <input
                    required
                    maxLength={100}
                    autoFocus
                    value={newMissionTitle}
                    onChange={(event) => setNewMissionTitle(event.target.value)}
                    placeholder="e.g. Implement campaign milestones"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Description</label>
                  <textarea
                    rows={2}
                    maxLength={500}
                    value={newMissionDescription}
                    onChange={(event) => setNewMissionDescription(event.target.value)}
                    placeholder="What needs to be accomplished?"
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <div>
                  <label className={labelClass}>Domain</label>
                  <select
                    value={newMissionDomain}
                    onChange={(event) => setNewMissionDomain(event.target.value as MissionDomain)}
                    className={inputClass}
                  >
                    <option value="academics">Academics</option>
                    <option value="projects">Projects</option>
                    <option value="fitness">Fitness</option>
                    <option value="extracurricular">Extracurricular</option>
                    <option value="development">Development</option>
                    <option value="personal">Personal</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Difficulty</label>
                  <select
                    value={newMissionDifficulty}
                    onChange={(event) => setNewMissionDifficulty(event.target.value as MissionDifficulty)}
                    className={inputClass}
                  >
                    <option value="easy">Easy</option>
                    <option value="moderate">Moderate</option>
                    <option value="hard">Hard</option>
                    <option value="son_of_Sparda">Son of Sparda</option>
                    <option value="heaven_or_hell">Heaven or Hell</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Priority</label>
                  <select
                    value={newMissionPriority}
                    onChange={(event) => setNewMissionPriority(event.target.value as "low" | "medium" | "high")}
                    className={inputClass}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Estimated duration (minutes)</label>
                  <input
                    type="number"
                    min={5}
                    max={1440}
                    value={newMissionDuration}
                    onChange={(event) => setNewMissionDuration(Number(event.target.value))}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Deadline</label>
                  <input
                    type="date"
                    value={newMissionDeadline}
                    onChange={(event) => setNewMissionDeadline(event.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setMissionFormOpen(false)}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newMissionTitle.trim()}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Plus size={14} />
                  Create & assign mission
                </button>
              </div>
              <p className="mt-3 text-[10px] leading-5 text-slate-500">
                This creates a regular mission in Mission Control and automatically links it to this campaign.
              </p>
            </form>
          )}

          {availableMissions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-700 p-5 text-center">
              <Target className="mx-auto mb-2 text-slate-600" size={22} />
              <p className="text-sm text-slate-400">No missions available yet.</p>
              <p className="mt-1 text-xs text-slate-600">
                Create a mission here or add one from Mission Control.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {availableMissions.map((mission) => {
                const isAssigned = assignedIds.has(mission.id);
                return (
                  <label
                    key={mission.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${
                      isAssigned
                        ? "border-sky-400/30 bg-sky-400/5"
                        : "border-slate-800 bg-[#0D1727] hover:border-slate-700"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isAssigned}
                      onChange={() =>
                        isAssigned
                          ? removeMission(campaign.id, mission.id)
                          : assignMission(campaign.id, mission.id)
                      }
                      className="h-4 w-4 accent-sky-400"
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm font-medium ${
                          mission.status === "completed"
                            ? "text-slate-400"
                            : "text-slate-200"
                        }`}
                      >
                        {mission.title}
                      </p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">
                        {mission.domain.replace("_", " ")} ·{" "}
                        {mission.status.replace("_", " ")}
                      </p>
                    </div>
                    {mission.status === "completed" && (
                      <Check size={16} className="text-emerald-400" />
                    )}
                    <span className="text-xs font-mono text-amber-300">
                      +{mission.xpReward} XP
                    </span>
                  </label>
                );
              })}
            </div>
          )}

          {metrics.unavailableMissionIds.length > 0 && (
            <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3">
              <div className="flex items-start gap-2">
                <CircleAlert size={16} className="mt-0.5 shrink-0 text-amber-300" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-amber-200">
                    {metrics.unavailableMissionIds.length} unavailable mission
                    {metrics.unavailableMissionIds.length > 1 ? "s" : ""}
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-400">
                    These missions were deleted from Mission Control. Their historical XP remains in your ledger.
                  </p>
                  {metrics.unavailableMissionIds.map((missionId) => (
                    <button
                      key={missionId}
                      onClick={() =>
                        removeUnavailableMission(campaign.id, missionId)
                      }
                      className="mr-2 mt-2 rounded-md border border-amber-400/20 px-2 py-1 font-mono text-[10px] text-amber-200 hover:bg-amber-400/10"
                    >
                      Remove {missionId.slice(0, 12)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#101A2B] px-3 py-3">
      <div className="mb-2 flex items-center gap-1.5 text-slate-500">
        {icon}
        <span className="text-[10px] uppercase tracking-wider">{label}</span>
      </div>
      <p className="truncate text-sm font-semibold text-slate-200">{value}</p>
    </div>
  );
}

export default function Campaigns() {
  const campaigns = useCampaignStore((state) => state.campaigns);
  const addCampaign = useCampaignStore((state) => state.addCampaign);
  const updateCampaign = useCampaignStore((state) => state.updateCampaign);

  const xpTransactions = useMissionStore((state) => state.xpTransactions);

  const [formOpen, setFormOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | CampaignStatus>("all");

  const filteredCampaigns = useMemo(() => {
    const query = search.trim().toLowerCase();
    return campaigns.filter((campaign) => {
      const matchesSearch =
        !query ||
        campaign.title.toLowerCase().includes(query) ||
        campaign.description.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "all" || campaign.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [campaigns, search, statusFilter]);

  const summary = useMemo(() => {
    const total = campaigns.length;
    const active = campaigns.filter((item) => item.status === "active").length;
    const completed = campaigns.filter(
      (item) => item.status === "completed"
    ).length;
    const linkedMissionIds = new Set(
      campaigns.flatMap((campaign) => campaign.missionIds)
    );
    const xp = xpTransactions
      .filter((transaction) => linkedMissionIds.has(transaction.missionId))
      .reduce((totalXP, transaction) => totalXP + transaction.amount, 0);

    return { total, active, completed, xp };
  }, [campaigns, xpTransactions]);

  function handleFormSubmit(data: CreateCampaignInput) {
    if (editingCampaign) {
      updateCampaign(editingCampaign.id, data);
    } else {
      addCampaign(data);
    }
    setFormOpen(false);
    setEditingCampaign(null);
  }

  function openCreateForm() {
    setEditingCampaign(null);
    setFormOpen(true);
  }

  function openEditForm(campaign: Campaign) {
    setEditingCampaign(campaign);
    setFormOpen(true);
  }

  return (
    <div className="min-h-full bg-[#080D18] px-4 py-6 text-slate-200 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-sky-400">
              <Layers3 size={14} />
              Strategic Operations
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Campaign Management
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Organise missions into larger objectives, monitor execution, and track progress across your long-term goals.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-950/30 transition hover:bg-sky-400"
          >
            <Plus size={17} />
            New Campaign
          </button>
        </div>

        <div className="mb-7 grid grid-cols-2 gap-3 xl:grid-cols-4">
          <SummaryCard
            icon={<FolderKanban size={18} />}
            label="Total campaigns"
            value={summary.total}
            accent="sky"
          />
          <SummaryCard
            icon={<Flag size={18} />}
            label="Active campaigns"
            value={summary.active}
            accent="emerald"
          />
          <SummaryCard
            icon={<Check size={18} />}
            label="Completed campaigns"
            value={summary.completed}
            accent="violet"
          />
          <SummaryCard
            icon={<Trophy size={18} />}
            label="Campaign XP contribution"
            value={summary.xp.toLocaleString()}
            accent="amber"
          />
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search campaigns..."
              className={`${inputClass} pl-10`}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as "all" | CampaignStatus)
            }
            className={`${inputClass} sm:w-48`}
            aria-label="Filter campaigns by status"
          >
            <option value="all">All statuses</option>
            {Object.entries(statusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {filteredCampaigns.length > 0 ? (
          <div className="grid gap-4 xl:grid-cols-2">
            {filteredCampaigns.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                onEdit={openEditForm}
              />
            ))}
          </div>
        ) : campaigns.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-[#0D1727]/60 px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10 text-sky-300">
              <FolderKanban size={25} />
            </div>
            <h2 className="text-lg font-semibold text-white">
              No campaigns created yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Create your first campaign to group related missions under a larger objective.
            </p>
            <button
              onClick={openCreateForm}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400"
            >
              <CirclePlus size={16} />
              Create your first campaign
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-[#0D1727] px-6 py-12 text-center">
            <Search className="mx-auto mb-3 text-slate-600" size={23} />
            <p className="font-medium text-slate-300">No matching campaigns</p>
            <p className="mt-1 text-sm text-slate-500">
              Try another search term or status filter.
            </p>
          </div>
        )}

        <div className="mt-7 flex items-start gap-3 rounded-xl border border-sky-400/15 bg-sky-400/5 p-4">
          <Trophy size={17} className="mt-0.5 shrink-0 text-sky-300" />
          <p className="text-xs leading-5 text-slate-400">
            <span className="font-semibold text-sky-200">XP contribution is informational.</span>{" "}
            It shows the XP earned by missions linked to campaigns. Assigning one mission to multiple campaigns does not award XP more than once or increase your global XP total.
          </p>
        </div>
      </div>

      {formOpen && (
        <CampaignForm
          initialCampaign={editingCampaign}
          onClose={() => {
            setFormOpen(false);
            setEditingCampaign(null);
          }}
          onSubmit={handleFormSubmit}
        />
      )}
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: number | string;
  accent: "sky" | "emerald" | "violet" | "amber";
}) {
  const accents = {
    sky: "border-sky-400/20 bg-sky-400/10 text-sky-300",
    emerald: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    violet: "border-violet-400/20 bg-violet-400/10 text-violet-300",
    amber: "border-amber-400/20 bg-amber-400/10 text-amber-300",
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0D1727] p-4 sm:p-5">
      <div
        className={`mb-4 inline-flex rounded-xl border p-2.5 ${accents[accent]}`}
      >
        {icon}
      </div>
      <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}