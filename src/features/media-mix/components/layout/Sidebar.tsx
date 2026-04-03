"use client";

import { cn } from "@/lib/utils";

interface NavItem {
  icon: string;
  title: string;
  active?: boolean;
}

const navItems: NavItem[] = [
  { icon: "dashboard", title: "Dashboard" },
  { icon: "psychology", title: "Strategy", active: true },
  { icon: "campaign", title: "Campaigns" },
];

export function Sidebar() {
  return (
    <aside className="w-16 bg-sidebar-bg backdrop-blur-xl flex flex-col items-center py-6 border-r border-white/[0.08] shrink-0 shadow-[5px_0_20px_rgba(0,0,0,0.2)] z-10">
      {/* Logo */}
      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-[10px] flex items-center justify-center mb-8 shadow-[0_4px_15px_rgba(16,185,129,0.3)]">
        <span className="material-icons-outlined text-white text-xl">
          insights
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col">
        {navItems.map((item) => (
          <button
            key={item.title}
            title={item.title}
            className={cn(
              "w-10 h-10 flex items-center justify-center rounded-[10px] text-muted mb-2 cursor-pointer transition-all duration-200",
              item.active
                ? "bg-blue-500/15 text-blue-500"
                : "hover:bg-white/[0.08] hover:text-primary"
            )}
          >
            <span className="material-icons-outlined text-xl">{item.icon}</span>
          </button>
        ))}
      </nav>

      {/* Settings */}
      <div className="mt-auto">
        <button
          title="Settings"
          className="w-10 h-10 flex items-center justify-center rounded-[10px] text-muted cursor-pointer transition-all duration-200 hover:bg-white/[0.08] hover:text-primary"
        >
          <span className="material-icons-outlined text-xl">settings</span>
        </button>
      </div>
    </aside>
  );
}
