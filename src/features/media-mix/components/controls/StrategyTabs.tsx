"use client";

import { cn } from "@/lib/utils";
import type { TabType } from "../../types/mediaMix.types";

interface StrategyTabsProps {
  selectedTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs: { id: TabType; icon: string; label: string }[] = [
  { id: "budget", icon: "account_balance_wallet", label: "Budget Simulator" },
  { id: "audience", icon: "groups", label: "Audience Simulator" },
  { id: "rf", icon: "track_changes", label: "Reach & Frequency Simulator" },
];

export function StrategyTabs({ selectedTab, onTabChange }: StrategyTabsProps) {
  return (
    <div className="flex gap-2 bg-black/30 p-1 rounded-xl border border-white/5 mx-6 mt-2 justify-center relative z-10">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "flex items-center gap-2 px-8 py-2.5 bg-transparent border border-transparent rounded-md text-muted font-semibold text-sm cursor-pointer transition-all duration-300",
            "hover:text-primary hover:bg-white/5",
            selectedTab === tab.id &&
              "bg-gradient-to-r from-[rgba(88,28,135,0.4)] to-[rgba(45,212,191,0.2)] border-purple-400/40 text-white shadow-[0_4px_15px_rgba(192,132,252,0.15)]"
          )}
        >
          <span className="material-icons-outlined text-lg">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
