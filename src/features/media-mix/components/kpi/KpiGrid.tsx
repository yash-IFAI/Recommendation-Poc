"use client";

import type { KpiData } from "../../types/mediaMix.types";
import { KpiCard } from "./KpiCard";

interface KpiGridProps {
  kpiData: KpiData;
}

function formatCurrency(num: number): string {
  if (num >= 1000000) return "$" + (num / 1000000).toFixed(2) + "M";
  if (num >= 1000) return "$" + (num / 1000).toFixed(0) + "K";
  return "$" + Math.round(num).toLocaleString();
}

export function KpiGrid({ kpiData }: KpiGridProps) {
  const {
    totalSales,
    maxSales,
    efficiency,
    grade,
    aggregateRoas,
    lockedCount,
    topSpender,
  } = kpiData;

  return (
    <div className="grid grid-cols-4 gap-3 mb-4">
      {/* Gamified Scorecard - Spans 2 columns */}
      <div
        className="col-span-2 bg-gradient-to-br from-[rgba(30,41,59,0.7)] to-[rgba(15,23,42,0.9)] border border-white/[0.08] rounded-xl p-4 relative overflow-hidden backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
        style={{ borderTopColor: grade.color, borderTopWidth: "4px" }}
      >
        <div className="flex justify-between items-start mb-2 z-2 relative">
          <div>
            <div className="text-white text-[11px] uppercase font-semibold tracking-wider flex items-center gap-1.5">
              <span className="material-icons-outlined text-sm text-purple-400">
                psychology
              </span>
              Strategy Efficiency Score
            </div>
            <div className="w-full h-1.5 bg-black/50 rounded mt-2 overflow-hidden">
              <div
                className="h-full transition-all duration-600 ease-out"
                style={{
                  width: `${efficiency}%`,
                  background: grade.color,
                  boxShadow: grade.glow,
                }}
              />
            </div>
          </div>
          <div
            className="text-[32px] font-black px-4 py-1 border-2 rounded-md italic bg-black/20 backdrop-blur-sm"
            style={{
              color: grade.color,
              borderColor: grade.color,
              textShadow: "0 0 15px rgba(0,0,0,0.5)",
            }}
          >
            {grade.letter}
          </div>
        </div>
        <div className="flex justify-between items-end text-sm z-2 relative">
          <div className="text-sm font-bold">
            Drive:{" "}
            <strong className="text-primary">{formatCurrency(totalSales)}</strong>
          </div>
          <div className="text-muted">
            Algorithm Max Limit: {formatCurrency(maxSales)}
          </div>
        </div>
      </div>

      {/* Aggregate ROAS */}
      <KpiCard
        title="Aggregate ROAS Engine"
        icon="insights"
        value={`${aggregateRoas.toFixed(2)}x`}
        subtext="Real-time Blended Return"
        color="#3b82f6"
      />

      {/* Locked Constraints */}
      <KpiCard
        title="Locked Constraint"
        icon="lock"
        value={`${lockedCount} Anchors`}
        subtext={`${topSpender.name} is lead (${topSpender.percent.toFixed(1)}%)`}
        color="#f59e0b"
      />
    </div>
  );
}
