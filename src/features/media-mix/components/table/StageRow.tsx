"use client";

import type { StageUIState } from "../../types/mediaMix.types";

interface StageRowProps {
  stage: StageUIState;
  totalBudget: number;
  onToggleExpand: () => void;
}

function formatCurrency(num: number): string {
  if (num >= 1000000) return "$" + (num / 1000000).toFixed(2) + "M";
  if (num >= 1000) return "$" + (num / 1000).toFixed(0) + "K";
  return "$" + Math.round(num).toLocaleString();
}

export function StageRow({ stage, totalBudget, onToggleExpand }: StageRowProps) {
  const stageBudget = stage.channels.reduce((sum, ch) => sum + ch.currentBudget, 0);
  const stageSales = stage.channels.reduce((sum, ch) => sum + ch.currentSales, 0);
  const stagePercent = totalBudget > 0 ? (stageBudget / totalBudget) * 100 : 0;
  const stageRoas = stageBudget > 0 ? (stageSales / stageBudget).toFixed(2) : "0.00";

  return (
    <tr
      className="stage-funnel-row cursor-pointer hover:bg-white/[0.03]"
      style={{ display: stage.expanded ? "none" : "table-row" }}
      onClick={onToggleExpand}
    >
      <td
        className="p-3 rounded-l-md"
        style={{
          background: `linear-gradient(90deg, ${stage.config.bg}, transparent)`,
          borderLeft: `4px solid ${stage.config.color}`,
        }}
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span
              className="material-icons-outlined text-lg"
              style={{ color: stage.config.color }}
            >
              {stage.config.icon}
            </span>
            <span className="text-sm font-bold text-primary tracking-wide">
              {stage.name.split(" ")[0]}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold text-white">
              {formatCurrency(stageBudget)}
            </span>
            <span className="bg-white/10 text-secondary px-2 py-0.5 rounded-full text-[11px] font-semibold">
              {stagePercent.toFixed(1)}%
            </span>
          </div>
          <div className="text-[9px] text-emerald-400 mt-0.5">
            ROAS: {stageRoas}x
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand();
            }}
            className="mt-1 bg-white/5 border border-white/10 rounded px-1.5 py-0.5 flex items-center gap-1 text-muted text-[9px] font-semibold hover:bg-white/10 transition-colors"
          >
            <span className="material-icons-outlined text-sm">unfold_more</span>
          </button>
        </div>
      </td>
      <td className="p-3 align-middle">
        <div className="font-bold text-primary text-[13px]">{stage.name}</div>
        <div className="text-[10px] text-muted">
          {stage.channels.length} channels · {formatCurrency(stageSales)} sales
        </div>
      </td>
      <td className="p-3">
        <div className="flex justify-between items-center mb-1">
          <div className="text-[13px] font-bold text-white">
            {stagePercent.toFixed(1)}%
          </div>
          <div className="text-xs text-secondary font-medium">
            {formatCurrency(stageBudget)}
          </div>
        </div>
        <div className="h-3 bg-black/60 rounded-full relative w-full shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)] border border-white/5">
          <div
            className="h-full rounded-full"
            style={{
              background: stage.config.color,
              width: `${stagePercent}%`,
              boxShadow: `0 0 12px ${stage.config.color}`,
            }}
          />
        </div>
      </td>
      <td className="p-3 text-right rounded-r-md align-middle pr-6">
        <div className="text-base font-extrabold text-primary mb-1">
          {formatCurrency(stageSales)}
        </div>
        <span className="inline-block bg-white/5 text-secondary px-2 py-0.5 rounded-md text-[11px] font-semibold">
          ROAS {stageRoas}x
        </span>
      </td>
    </tr>
  );
}
