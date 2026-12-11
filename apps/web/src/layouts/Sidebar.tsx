import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Target,
  FolderKanban,
  CalendarDays,
  Bot,
  TrendingUp,
  Award,
  FileText,
  ChartNoAxesCombined,
  Settings,
  Orbit,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
}

const mainNavigation = [
  { name: "Command Centre", path: "/", icon: LayoutDashboard },
  { name: "Mission Control", path: "/missions", icon: Target },
  { name: "Campaigns", path: "/campaigns", icon: FolderKanban },
  { name: "Schedule", path: "/schedule", icon: CalendarDays },
  { name: "JARVIS Assistant", path: "/assistant", icon: Bot },
];

const progressionNavigation = [
  { name: "Progression", path: "/progression", icon: TrendingUp },
  { name: "Achievements", path: "/progression", icon: Award },
  { name: "Work Signatures", path: "/signatures", icon: FileText },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
];

export default function Sidebar({
  collapsed,
  onToggle,
  onNavigate,
}: SidebarProps) {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all duration-200
    ${
      isActive
        ? "border border-sky-400/20 bg-sky-400/10 text-sky-400"
        : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
    }`;

  return (
    <aside
      className={`flex h-full shrink-0 flex-col border-r border-slate-800
      bg-[#0B1220] transition-all duration-300
      ${collapsed ? "w-[76px]" : "w-[260px]"}`}
    >
      <div className="flex h-[76px] items-center justify-between border-b border-slate-800 px-5">
        <div className="flex items-center gap-3 overflow-hidden">
          <Orbit className="h-7 w-7 shrink-0 text-sky-400" />
          {!collapsed && (
            <div className="whitespace-nowrap">
              <h1 className="text-lg font-bold tracking-[0.18em] text-white">
                J.A.R.V.I.S.
              </h1>
              <p className="text-[9px] tracking-[0.25em] text-slate-500">
                PERSONAL AI SYSTEM
              </p>
            </div>
          )}
        </div>

        <button
          onClick={onToggle}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="rounded-md p-1.5 text-slate-500 hover:bg-slate-800 hover:text-white"
        >
          {collapsed ? (
            <PanelLeftOpen size={18} />
          ) : (
            <PanelLeftClose size={18} />
          )}
        </button>
      </div>

      <div className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
        <div>
          {!collapsed && (
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.2em] text-slate-600">
              MAIN CONTROL
            </p>
          )}

          <nav className="space-y-1">
            {mainNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={onNavigate}
                  title={collapsed ? item.name : undefined}
                  className={navClass}
                >
                  <Icon size={19} className="shrink-0" />
                  {!collapsed && (
                    <span className="whitespace-nowrap">{item.name}</span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div>
          {!collapsed && (
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.2em] text-slate-600">
              PERSONAL PROGRESSION
            </p>
          )}

          <nav className="space-y-1">
            {progressionNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={onNavigate}
                  title={collapsed ? item.name : undefined}
                  className={navClass}
                >
                  <Icon size={19} className="shrink-0" />
                  {!collapsed && (
                    <span className="whitespace-nowrap">{item.name}</span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="border-t border-slate-800 p-3">
        <NavLink
          to="/settings"
          onClick={onNavigate}
          title={collapsed ? "Settings" : undefined}
          className={navClass}
        >
          <Settings size={19} />
          {!collapsed && <span>Settings</span>}
        </NavLink>

        {!collapsed && (
          <p className="mt-4 px-3 pb-2 text-[9px] tracking-widest text-slate-600">
            JARVIS CORE • VERSION 1.0
          </p>
        )}
      </div>
    </aside>
  );
}