"use client";

import { cn } from "@/lib/utils";

interface InsightCardProps {
  title: string;
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export function InsightCard({
  title,
  children,
  color = "#3b82f6",
  className,
}: InsightCardProps) {
  return (
    <div
      className={cn(
        "bg-[rgba(30,41,59,0.3)] border border-white/5 p-3.5 rounded-xl transition-all duration-300 relative overflow-hidden",
        "hover:-translate-y-1 hover:bg-[rgba(30,41,59,0.6)] hover:border-white/10 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]",
        className
      )}
    >
      {/* Left border accent */}
      <div
        className="absolute top-0 left-0 w-1 bottom-0 rounded-l-xl"
        style={{ background: color }}
      />
      <div className="pl-2">
        <div className="text-[13px] text-slate-400 mb-2 font-bold tracking-wide uppercase">
          {title}
        </div>
        <div className="text-sm text-slate-300 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
