import { useMissionStore } from "../features/missions/missionStore";
import { calculateXPProgress } from "../features/missions/progression";

import {
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Clock3,
  Flame,
  Target,
  Zap,
  CalendarDays,
  Bot,
  TrendingUp,
} from "lucide-react";

import type { ReactNode } from "react";

export default function Dashboard() {
  // Zustand subscriptions
  const missions = useMissionStore((state) => state.missions);

  const xpTransactions = useMissionStore(
    (state) => state.xpTransactions
  );

  const toggleCompletion = useMissionStore(
    (state) => state.toggleCompletion
  );

  // Mission statistics
  const activeMissions = missions.filter(
    (mission) => mission.status !== "cancelled"
  );

  const completedMissions = activeMissions.filter(
    (mission) => mission.status === "completed"
  );

  const inProgressMissions = activeMissions.filter(
    (mission) => mission.status === "in_progress"
  );

  const pendingMissions = activeMissions.filter(
    (mission) =>
      mission.status === "planned" ||
      mission.status === "scheduled"
  );

  const completionRate =
    activeMissions.length > 0
      ? (completedMissions.length / activeMissions.length) * 100
      : 0;

  // XP statistics from permanent transaction ledger
  const totalXP = xpTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );

  const today = new Date().toDateString();

  const xpEarnedToday = xpTransactions
    .filter(
      (transaction) =>
        new Date(transaction.createdAt).toDateString() === today
    )
    .reduce(
      (total, transaction) => total + transaction.amount,
      0
    );

  // Level progression
  const progression = calculateXPProgress(totalXP);

  // Current date
  const date = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-[1600px] space-y-7 p-5 md:p-8">

      {/* Welcome Header */}
      <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <p className="text-[11px] tracking-[0.25em] text-sky-400">
            PERSONAL COMMAND CENTRE
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Good day, User.
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            {date}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-sky-400/20 bg-sky-400/5 px-4 py-3">
          <Bot className="text-sky-400" size={24} />

          <div>
            <p className="text-xs font-semibold text-white">
              JARVIS SYSTEM
            </p>

            <p className="text-[11px] text-emerald-400">
              All systems operational
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={<Target size={21} />}
          label="TOTAL MISSIONS"
          value={`${activeMissions.length}`}
          detail={`${pendingMissions.length} pending`}
          color="text-sky-400"
        />

        <StatCard
          icon={<TrendingUp size={21} />}
          label="TOTAL EXPERIENCE"
          value={`${totalXP} XP`}
          detail={`Level ${progression.level} · +${xpEarnedToday} XP today`}
          color="text-indigo-400"
        />

        <StatCard
          icon={<Flame size={21} />}
          label="IN PROGRESS"
          value={`${inProgressMissions.length}`}
          detail="Currently active missions"
          color="text-orange-400"
        />

        <StatCard
          icon={<CheckCircle2 size={21} />}
          label="MISSIONS COMPLETED"
          value={`${completedMissions.length}/${activeMissions.length}`}
          detail={`${Math.round(completionRate)}% completion`}
          color="text-emerald-400"
        />

      </section>

      {/* XP Level Progression */}
      <section className="rounded-xl border border-slate-800 bg-[#111B2C] p-5 md:p-6">

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-slate-500">
              EXPERIENCE PROGRESSION
            </p>

            <h2 className="mt-1 text-lg font-semibold text-white">
              Level {progression.level}
            </h2>
          </div>

          <Zap className="text-sky-400" size={25} />
        </div>

        <div className="mt-5 flex justify-between text-xs">
          <span className="text-slate-400">
            {progression.xpIntoLevel} XP
          </span>

          <span className="text-sky-400">
            {progression.xpRequiredForNextLevel} XP
          </span>
        </div>

        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-500"
            style={{
              width: `${progression.progressPercent}%`,
            }}
          />
        </div>

        <div className="mt-3 flex flex-wrap justify-between gap-2">
          <p className="text-xs text-slate-500">
            {progression.xpToNextLevel} XP remaining to Level{" "}
            {progression.level + 1}
          </p>

          <p className="text-xs font-medium text-sky-400">
            {Math.round(progression.progressPercent)}% complete
          </p>
        </div>

      </section>

      {/* Mission Completion Progress */}
      <section className="rounded-xl border border-slate-800 bg-[#111B2C] p-5 md:p-6">

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-slate-500">
              MISSION PROGRESSION
            </p>

            <h2 className="mt-1 text-lg font-semibold text-white">
              Overall Mission Completion
            </h2>
          </div>

          <Target className="text-sky-400" size={25} />
        </div>

        <div className="mt-5 flex justify-between text-xs">
          <span className="text-slate-400">
            {completedMissions.length} completed
          </span>

          <span className="text-sky-400">
            {Math.round(completionRate)}%
          </span>
        </div>

        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-500"
            style={{
              width: `${completionRate}%`,
            }}
          />
        </div>

      </section>

      {/* Main Dashboard Grid */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">

        {/* Missions */}
        <div className="rounded-xl border border-slate-800 bg-[#111B2C] p-5">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] tracking-[0.2em] text-slate-500">
                MISSION CONTROL
              </p>

              <h2 className="mt-1 text-xl font-semibold text-white">
                Your Missions
              </h2>
            </div>

            <Target className="text-sky-400" size={23} />
          </div>

          <div className="mt-5 space-y-3">

            {activeMissions.map((mission) => {
              const isCompleted = mission.status === "completed";

              return (
                <div
                  key={mission.id}
                  className={`flex items-center gap-3 rounded-lg border p-4 transition-all
                    ${
                      isCompleted
                        ? "border-emerald-500/20 bg-emerald-500/5"
                        : "border-slate-800 bg-[#0C1422] hover:border-sky-400/30"
                    }`}
                >

                  <button
                    onClick={() => toggleCompletion(mission.id)}
                    aria-label={
                      isCompleted
                        ? "Mark mission incomplete"
                        : "Complete mission"
                    }
                    className="shrink-0"
                  >
                    {isCompleted ? (
                      <CheckCircle2
                        size={22}
                        className="text-emerald-400"
                      />
                    ) : (
                      <Circle
                        size={22}
                        className="text-slate-500 hover:text-sky-400"
                      />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate text-sm font-medium ${
                        isCompleted
                          ? "text-slate-500 line-through"
                          : "text-white"
                      }`}
                    >
                      {mission.title}
                    </p>

                    <p className="mt-1 text-[10px] tracking-wider text-slate-500">
                      {mission.domain.toUpperCase()} •{" "}
                      {mission.estimatedDuration} min
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-xs font-semibold text-sky-400">
                      +{mission.xpReward} XP
                    </p>

                    <p className="mt-1 text-[9px] text-slate-500">
                      {mission.status.replace("_", " ").toUpperCase()}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>

          {/* Empty State */}
          {activeMissions.length === 0 && (
            <div className="rounded-lg border border-dashed border-slate-700 p-8 text-center">
              <Target
                className="mx-auto text-slate-500"
                size={28}
              />

              <p className="mt-3 text-sm text-slate-400">
                No missions available.
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Create a mission in Mission Control to get started.
              </p>
            </div>
          )}

          {/* Mission Footer */}
          <div className="mt-5 flex justify-between border-t border-slate-800 pt-4">
            <span className="text-xs text-slate-400">
              {completedMissions.length} of {activeMissions.length} missions complete
            </span>

            <span className="text-xs font-semibold text-sky-400">
              {Math.round(completionRate)}%
            </span>
          </div>

        </div>

        {/* Right Column */}
        <div className="space-y-5">

          {/* AI Recommendation */}
          <div className="rounded-xl border border-sky-400/20 bg-gradient-to-br from-[#142B43] to-[#111B2C] p-5">

            <div className="flex items-center gap-2">
              <Bot size={22} className="text-sky-400" />

              <p className="text-xs font-semibold tracking-wider text-sky-400">
                JARVIS RECOMMENDATION
              </p>
            </div>

            <h3 className="mt-4 text-lg font-semibold text-white">
              Maintain your momentum.
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Prioritise your academic work, then dedicate focused time
              to your ongoing projects. Keep your fitness session and
              personal time protected.
            </p>

            <button className="mt-5 flex items-center gap-2 text-xs font-semibold text-sky-400 hover:text-sky-300">
              View recommendations
              <ArrowUpRight size={15} />
            </button>

          </div>

          {/* Schedule */}
          <div className="rounded-xl border border-slate-800 bg-[#111B2C] p-5">

            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white">
                Upcoming Schedule
              </h3>

              <CalendarDays
                size={19}
                className="text-sky-400"
              />
            </div>

            <div className="mt-5 space-y-4">

              <ScheduleItem
                time="09:00 AM"
                title="Academic Session"
                detail="College"
              />

              <ScheduleItem
                time="02:00 PM"
                title="Project Development"
                detail="Personal project"
              />

              <ScheduleItem
                time="06:00 PM"
                title="Fitness Session"
                detail="Workout"
              />

              <ScheduleItem
                time="09:00 PM"
                title="Personal Time"
                detail="Relax and recharge"
              />

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

// Statistics Card
function StatCard({
  icon,
  label,
  value,
  detail,
  color,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  detail: string;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#111B2C] p-5 transition-all hover:border-sky-400/30">

      <div className="flex items-center justify-between">
        <p className="text-[10px] tracking-[0.17em] text-slate-500">
          {label}
        </p>

        <span className={color}>
          {icon}
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-semibold text-white">
        {value}
      </h2>

      <p className="mt-1 text-xs text-slate-500">
        {detail}
      </p>

    </div>
  );
}

// Schedule Item
function ScheduleItem({
  time,
  title,
  detail,
}: {
  time: string;
  title: string;
  detail: string;
}) {
  return (
    <div className="flex gap-3">

      <div className="flex flex-col items-center">
        <Clock3
          size={16}
          className="text-sky-400"
        />

        <div className="mt-2 h-full w-px bg-slate-800" />
      </div>

      <div className="pb-2">
        <p className="text-[10px] text-sky-400">
          {time}
        </p>

        <p className="mt-1 text-sm font-medium text-white">
          {title}
        </p>

        <p className="mt-1 text-[10px] text-slate-500">
          {detail}
        </p>
      </div>

    </div>
  );
}