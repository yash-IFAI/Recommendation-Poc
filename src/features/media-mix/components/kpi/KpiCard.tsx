"use client";

import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  icon: string;
  value: string | number;
  subtext: string;
  color?: string;
  className?: string;
}

export function KpiCard({
  title,
  icon,
  value,
  subtext,
  color = "#3b82f6",
  className,
}: KpiCardProps) {
  return (
    <div
      className={cn(
        "bg-card-bg border border-white/[0.08] rounded-xl p-4 flex flex-col relative backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.2)]",
        className
      )}
      style={{ borderTopColor: color, borderTopWidth: "3px" }}
    >
      <div
        className="text-secondary text-[11px] uppercase font-semibold tracking-wider flex items-center gap-1.5"
        style={{ "--kpi-color": color } as React.CSSProperties}
      >
        <span
          className="material-icons-outlined text-sm"
          style={{ color }}
        >
          {icon}
        </span>
        {title}
      </div>
      <div className="text-[22px] font-extrabold text-primary mt-1 tracking-tight">
        {value}
      </div>
      <div className="text-xs text-muted mt-0.5">{subtext}</div>
    </div>
  );
}
