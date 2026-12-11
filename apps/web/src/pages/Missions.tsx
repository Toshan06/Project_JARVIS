import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Target,
  Clock3,
  Zap,
  CheckCircle2,
  Circle,
  Trash2,
  Pencil,
  X,
  Filter,
  CalendarDays,
} from "lucide-react";

import { useMissionStore, getXPReward } from "../features/missions/missionStore";

import type {
  Mission,
  MissionDomain,
  MissionDifficulty,
  CreateMissionInput,
  MissionStatus,
} from "../features/missions/types";

const domains: { label: string; value: MissionDomain }[] = [
  { label: "Academics", value: "academics" },
  { label: "Projects", value: "projects" },
  { label: "Fitness", value: "fitness" },
  { label: "Extracurricular", value: "extracurricular" },
  { label: "Personal Development", value: "development" },
  { label: "Personal", value: "personal" },
];

const difficulties: {
  label: string;
  value: MissionDifficulty;
}[] = [
  { label: "Easy", value: "easy" },
  { label: "Moderate", value: "moderate" },
  { label: "Hard", value: "hard" },
  { label: "Son of Sparda", value: "son_of_Sparda" },
  { label: "Heaven or Hell", value: "heaven_or_hell" },
];

const initialForm = {
  title: "",
  description: "",
  domain: "academics" as MissionDomain,
  difficulty: "moderate" as MissionDifficulty,
  priority: "medium" as "low" | "medium" | "high",
  estimatedDuration: 60,
  deadline: "",
};

export default function Missions() {
  // Centralised mission state
  const missions = useMissionStore((state) => state.missions);
  const addMission = useMissionStore((state) => state.addMission);
  const updateMission = useMissionStore((state) => state.updateMission);
  const deleteMission = useMissionStore((state) => state.deleteMission);
  const toggleCompletion = useMissionStore(
    (state) => state.toggleCompletion
  );

  // UI state
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMission, setEditingMission] = useState<Mission | null>(null);
  const [form, setForm] = useState(initialForm);

  // Mission statistics
  const totalMissions = missions.length;

  const activeMissions = missions.filter(
    (mission) =>
      mission.status === "planned" ||
      mission.status === "scheduled" ||
      mission.status === "in_progress"
  ).length;

  const completedMissions = missions.filter(
    (mission) => mission.status === "completed"
  ).length;

  const totalXP = missions
    .filter((mission) => mission.status === "completed")
    .reduce((sum, mission) => sum + mission.xpReward, 0);

  // Search and filtering
  const filteredMissions = useMemo(() => {
    return missions.filter((mission) => {
      const matchesSearch =
        mission.title.toLowerCase().includes(search.toLowerCase()) ||
        mission.description.toLowerCase().includes(search.toLowerCase());

      const matchesDomain =
        domainFilter === "all" || mission.domain === domainFilter;

      const matchesDifficulty =
        difficultyFilter === "all" ||
        mission.difficulty === difficultyFilter;

      const matchesStatus =
        statusFilter === "all" || mission.status === statusFilter;

      return (
        matchesSearch &&
        matchesDomain &&
        matchesDifficulty &&
        matchesStatus
      );
    });
  }, [missions, search, domainFilter, difficultyFilter, statusFilter]);

  // Open creation modal
  const openCreateModal = () => {
    setEditingMission(null);
    setForm(initialForm);
    setModalOpen(true);
  };

  // Open editing modal
  const openEditModal = (mission: Mission) => {
    setEditingMission(mission);

    setForm({
      title: mission.title,
      description: mission.description,
      domain: mission.domain,
      difficulty: mission.difficulty,
      priority: mission.priority,
      estimatedDuration: mission.estimatedDuration,
      deadline: mission.deadline?.slice(0, 10) ?? "",
    });

    setModalOpen(true);
  };

  // Create or update mission
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const missionData: CreateMissionInput = {
      ...form,
      deadline: form.deadline
        ? new Date(`${form.deadline}T23:59:00`).toISOString()
        : undefined,
    };

    if (editingMission) {
      updateMission(editingMission.id, {
        ...missionData,
        xpReward: getXPReward(form.difficulty),
      });
    } else {
      addMission(missionData);
    }

    setModalOpen(false);
    setEditingMission(null);
    setForm(initialForm);
  };

  const handleDelete = (mission: Mission) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${mission.title}"?`
    );

    if (confirmed) {
      deleteMission(mission.id);
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-7 p-5 md:p-8">

      {/* PAGE HEADER */}
      <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

        <div>
          <p className="text-[10px] tracking-[0.25em] text-sky-400">
            JARVIS / MISSION MANAGEMENT
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-white">
            Mission Control
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Organise objectives. Execute missions. Earn progression.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          <Plus size={18} />
          Create Mission
        </button>

      </section>

      {/* STATISTICS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={<Target size={21} />}
          label="TOTAL MISSIONS"
          value={totalMissions}
          color="text-sky-400"
        />

        <StatCard
          icon={<Clock3 size={21} />}
          label="ACTIVE MISSIONS"
          value={activeMissions}
          color="text-amber-400"
        />

        <StatCard
          icon={<CheckCircle2 size={21} />}
          label="COMPLETED"
          value={completedMissions}
          color="text-emerald-400"
        />

        <StatCard
          icon={<Zap size={21} />}
          label="XP GENERATED"
          value={`${totalXP} XP`}
          color="text-indigo-400"
        />

      </section>

      {/* FILTERS */}
      <section className="rounded-xl border border-slate-800 bg-[#111B2C] p-4">

        <div className="mb-4 flex items-center gap-2">
          <Filter size={17} className="text-sky-400" />
          <h2 className="text-sm font-semibold text-white">
            Mission Filters
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search missions..."
              className="w-full rounded-lg border border-slate-700 bg-[#0B1220] py-2.5 pl-10 pr-3 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>

          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-sky-400"
          >
            <option value="all">All Domains</option>
            {domains.map((domain) => (
              <option key={domain.value} value={domain.value}>
                {domain.label}
              </option>
            ))}
          </select>

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-sky-400"
          >
            <option value="all">All Difficulties</option>
            {difficulties.map((difficulty) => (
              <option key={difficulty.value} value={difficulty.value}>
                {difficulty.label}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-sky-400"
          >
            <option value="all">All Statuses</option>
            <option value="planned">Planned</option>
            <option value="scheduled">Scheduled</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

        </div>
      </section>

      {/* MISSION LIST */}
      <section>

        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              All Missions
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredMissions.length} missions found
            </p>
          </div>
        </div>

        {filteredMissions.length === 0 ? (

          <div className="rounded-xl border border-dashed border-slate-700 bg-[#111B2C] p-12 text-center">
            <Target size={32} className="mx-auto text-slate-600" />

            <h3 className="mt-4 font-semibold text-white">
              No missions found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your filters or create a new mission.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">

            {filteredMissions.map((mission) => (

              <MissionCard
                key={mission.id}
                mission={mission}
                onComplete={() => toggleCompletion(mission.id)}
                onEdit={() => openEditModal(mission)}
                onDelete={() => handleDelete(mission)}
              />

            ))}

          </div>

        )}

      </section>

      {/* CREATE / EDIT MODAL */}
      {modalOpen && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">

          <div className="my-auto w-full max-w-xl rounded-2xl border border-slate-700 bg-[#111B2C] shadow-2xl">

            <div className="flex items-center justify-between border-b border-slate-800 p-5">

              <div>
                <p className="text-[10px] tracking-[0.2em] text-sky-400">
                  MISSION MANAGEMENT
                </p>

                <h2 className="mt-1 text-xl font-semibold text-white">
                  {editingMission ? "Edit Mission" : "Create Mission"}
                </h2>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">

              {/* TITLE */}
              <FormField label="Mission Title">
                <input
                  required
                  maxLength={100}
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="e.g. Complete research assignment"
                  className="form-input"
                />
              </FormField>

              {/* DESCRIPTION */}
              <FormField label="Description">
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe the mission objective..."
                  rows={3}
                  className="form-input resize-none"
                />
              </FormField>

              {/* DOMAIN AND DIFFICULTY */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <FormField label="Life Domain">
                  <select
                    value={form.domain}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        domain: e.target.value as MissionDomain,
                      })
                    }
                    className="form-input"
                  >
                    {domains.map((domain) => (
                      <option key={domain.value} value={domain.value}>
                        {domain.label}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Difficulty">
                  <select
                    value={form.difficulty}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        difficulty: e.target.value as MissionDifficulty,
                      })
                    }
                    className="form-input"
                  >
                    {difficulties.map((difficulty) => (
                      <option
                        key={difficulty.value}
                        value={difficulty.value}
                      >
                        {difficulty.label}
                      </option>
                    ))}
                  </select>
                </FormField>

              </div>

              {/* PRIORITY AND DURATION */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <FormField label="Priority">
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        priority: e.target.value as "low" | "medium" | "high",
                      })
                    }
                    className="form-input"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </FormField>

                <FormField label="Estimated Duration (minutes)">
                  <input
                    type="number"
                    min={5}
                    max={1440}
                    required
                    value={form.estimatedDuration}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        estimatedDuration: Number(e.target.value),
                      })
                    }
                    className="form-input"
                  />
                </FormField>

              </div>

              {/* DEADLINE */}
              <FormField label="Deadline (optional)">
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) =>
                    setForm({ ...form, deadline: e.target.value })
                  }
                  className="form-input"
                />
              </FormField>

              {/* XP PREVIEW */}
              <div className="flex items-center justify-between rounded-lg border border-sky-400/20 bg-sky-400/5 p-4">

                <div>
                  <p className="text-xs text-slate-400">
                    Mission XP Reward
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Based on selected difficulty
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xl font-bold text-sky-400">
                  <Zap size={20} />
                  {getXPReward(form.difficulty)} XP
                </div>

              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-3 border-t border-slate-800 pt-5">

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 rounded-lg border border-slate-700 py-3 text-sm text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!form.title.trim() || form.estimatedDuration < 5}
                  className="flex-1 rounded-lg bg-sky-500 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {editingMission ? "Save Changes" : "Create Mission"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

// STATISTICS CARD
function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#111B2C] p-5">

      <div className="flex items-center justify-between">
        <p className="text-[10px] tracking-widest text-slate-500">
          {label}
        </p>
        <span className={color}>{icon}</span>
      </div>

      <h2 className="mt-4 text-2xl font-semibold text-white">
        {value}
      </h2>

    </div>
  );
}

// MISSION CARD
function MissionCard({
  mission,
  onComplete,
  onEdit,
  onDelete,
}: {
  mission: Mission;
  onComplete: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const domain = domains.find(
    (item) => item.value === mission.domain
  );

  const difficulty = difficulties.find(
    (item) => item.value === mission.difficulty
  );

  const isCompleted = mission.status === "completed";

  const statusColors: Record<MissionStatus, string> = {
    planned: "text-slate-300 bg-slate-700/40",
    scheduled: "text-indigo-300 bg-indigo-400/10",
    in_progress: "text-amber-300 bg-amber-400/10",
    completed: "text-emerald-300 bg-emerald-400/10",
    cancelled: "text-red-300 bg-red-400/10",
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-[#111B2C] p-5 transition hover:border-sky-400/30">

      <div className="flex items-start justify-between gap-3">

        <div className="flex min-w-0 gap-3">

          <button
            onClick={onComplete}
            disabled={mission.status === "cancelled"}
            title={isCompleted ? "Reopen mission" : "Complete mission"}
            className="mt-1 shrink-0 disabled:opacity-40"
          >
            {isCompleted ? (
              <CheckCircle2 className="text-emerald-400" size={22} />
            ) : (
              <Circle className="text-slate-500 hover:text-sky-400" size={22} />
            )}
          </button>

          <div className="min-w-0">
            <h3 className={`font-semibold ${
              isCompleted
                ? "text-slate-500 line-through"
                : "text-white"
            }`}>
              {mission.title}
            </h3>

            <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
              {mission.description || "No description provided."}
            </p>
          </div>

        </div>

        <span className={`shrink-0 rounded-md px-2 py-1 text-[9px] font-semibold uppercase ${statusColors[mission.status]}`}>
          {mission.status.replace("_", " ")}
        </span>

      </div>

      <div className="mt-5 flex flex-wrap gap-2">

        <span className="rounded-md border border-slate-700 px-2 py-1 text-[10px] text-slate-400">
          {domain?.label ?? mission.domain}
        </span>

        <span className="rounded-md border border-slate-700 px-2 py-1 text-[10px] text-slate-400">
          {difficulty?.label ?? mission.difficulty}
        </span>

        <span className="rounded-md border border-slate-700 px-2 py-1 text-[10px] text-slate-400">
          {mission.priority.toUpperCase()} PRIORITY
        </span>

      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">

        <div className="flex flex-wrap items-center gap-4">

          <span className="flex items-center gap-1.5 text-xs text-sky-400">
            <Zap size={15} />
            {mission.xpReward} XP
          </span>

          <span className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock3 size={14} />
            {mission.estimatedDuration} min
          </span>

          {mission.deadline && (
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <CalendarDays size={14} />
              {new Date(mission.deadline).toLocaleDateString("en-IN")}
            </span>
          )}

        </div>

        <div className="flex items-center gap-2">

          <button
            onClick={onEdit}
            disabled={isCompleted || mission.status === "cancelled"}
            title="Edit mission"
            className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:border-sky-400/30 hover:text-sky-400 disabled:opacity-30"
          >
            <Pencil size={15} />
          </button>

          <button
            onClick={onDelete}
            title="Delete mission"
            className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:border-red-400/30 hover:text-red-400"
          >
            <Trash2 size={15} />
          </button>

        </div>

      </div>

    </div>
  );
}

// FORM FIELD WRAPPER
function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-medium text-slate-300">
        {label}
      </span>

      {children}
    </label>
  );
}