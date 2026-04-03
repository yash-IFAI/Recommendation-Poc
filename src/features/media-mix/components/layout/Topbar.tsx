"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  onReset: () => void;
  campaignDuration: number;
  onDurationChange: (months: number) => void;
}

const durations = [
  { label: "1M", months: 1 },
  { label: "3M", months: 3 },
  { label: "6M", months: 6 },
  { label: "12M", months: 12 },
];

export function Topbar({
  onReset,
  campaignDuration,
  onDurationChange,
}: TopbarProps) {
  return (
    <header className="h-[60px] flex justify-between items-center px-8 border-b border-white/[0.08] bg-app-bg/70 backdrop-blur-xl z-5">
      {/* Page Context */}
      <div className="flex items-center gap-3 text-secondary text-[13px] font-medium">
        <span className="material-icons-outlined text-lg text-purple-500">
          folder
        </span>
        <span>
          Campaigns / U.S. Bank Checking /{" "}
          <strong className="text-primary font-semibold tracking-wide">
            Budget Strategy Engine
          </strong>
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-4 items-center">
        {/* Campaign Duration Selector */}
        <div className="flex gap-1 items-center mr-3">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wide mr-1">
            Flight
          </span>
          {durations.map((d) => (
            <button
              key={d.months}
              onClick={() => onDurationChange(d.months)}
              className={cn(
                "px-2.5 py-0.5 text-[10px] font-bold tracking-wide rounded-full border transition-all duration-200 font-sans",
                campaignDuration === d.months
                  ? "bg-blue-500/15 border-blue-500/50 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]"
                  : "bg-white/[0.04] border-white/10 text-muted hover:bg-white/[0.08] hover:text-secondary hover:border-white/20"
              )}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* Global Analytics */}
        <button
          title="Global Portfolio Analysis"
          className="w-9 h-9 flex items-center justify-center rounded-md bg-white/5 border border-white/[0.08] text-muted hover:bg-white/10 hover:text-primary transition-all"
        >
          <span className="material-icons-outlined text-lg">query_stats</span>
        </button>

        {/* Reset Button */}
        <Button
          onClick={onReset}
          size="sm"
          className="bg-blue-500 hover:bg-blue-600 text-white shadow-[0_4px_12px_rgba(59,130,246,0.4)] hover:shadow-[0_6px_15px_rgba(59,130,246,0.5)] hover:-translate-y-px transition-all"
        >
          <span className="material-icons-outlined text-sm mr-1">
            restart_alt
          </span>
          Restart Game
        </Button>
      </div>
    </header>
  );
}
