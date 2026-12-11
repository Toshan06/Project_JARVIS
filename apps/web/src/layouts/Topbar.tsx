import { useLocation } from "react-router-dom";
import { Bell, Menu, Search, ChevronDown } from "lucide-react";

interface TopbarProps {
  onMenuClick: () => void;
}

const pageTitles: Record<string, string> = {
  "/": "Command Centre",
  "/missions": "Mission Control",
  "/campaigns": "Campaigns",
  "/schedule": "Schedule",
  "/progression": "Progression",
  "/signatures": "Work Signatures",
  "/analytics": "Analytics",
  "/assistant": "JARVIS Assistant",
  "/settings": "Settings",
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  const location = useLocation();
  const title = pageTitles[location.pathname] ?? "JARVIS";

  return (
    <header className="flex h-[76px] items-center justify-between border-b border-slate-800 bg-[#0B1220]/90 px-4 md:px-7">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div>
          <p className="text-[10px] tracking-[0.2em] text-slate-500">
            JARVIS / SYSTEM
          </p>
          <h2 className="text-base font-semibold text-white md:text-lg">
            {title}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-slate-500 md:flex">
          <Search size={16} />
          <span className="text-xs">Search system...</span>
          <kbd className="rounded border border-slate-700 px-1.5 text-[10px]">
            Ctrl K
          </kbd>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-[10px] tracking-wider text-emerald-400">
            SYSTEM ONLINE
          </span>
        </div>

        <button
          title="Notifications"
          className="relative rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <Bell size={19} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-sky-400" />
        </button>

        <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/10 text-sm font-bold text-sky-400">
            U
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-medium text-white">User</p>
            <p className="text-[10px] text-slate-500">Level 01</p>
          </div>
          <ChevronDown size={14} className="hidden text-slate-500 sm:block" />
        </div>
      </div>
    </header>
  );
}