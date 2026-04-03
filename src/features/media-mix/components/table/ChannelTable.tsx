"use client";

import type { StageUIState, ChannelUIState } from "../../types/mediaMix.types";
import { StageRow } from "./StageRow";
import { ChannelRow } from "./ChannelRow";

interface ChannelTableProps {
  stages: StageUIState[];
  totalBudget: number;
  onChannelPercentChange: (channelId: number, percent: number) => void;
  onToggleChannelLock: (channelId: number) => void;
  onToggleStageExpand: (stageId: string) => void;
  onOpenModal: (channelId: number) => void;
}

function formatCurrency(num: number): string {
  if (num >= 1000000) return "$" + (num / 1000000).toFixed(2) + "M";
  if (num >= 1000) return "$" + (num / 1000).toFixed(0) + "K";
  return "$" + Math.round(num).toLocaleString();
}

export function ChannelTable({
  stages,
  totalBudget,
  onChannelPercentChange,
  onToggleChannelLock,
  onToggleStageExpand,
  onOpenModal,
}: ChannelTableProps) {
  return (
    <div className="bg-[rgba(15,23,42,0.4)] border border-white/[0.08] rounded-2xl overflow-visible relative shadow-[0_20px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl p-4">
      {/* Legend */}
      <div className="text-[11px] text-muted px-4 py-2 mb-2 bg-black/20 rounded-md flex items-center gap-6">
        <span className="font-semibold text-slate-200 tracking-wide">
          SLIDER LEGEND
        </span>
        <span className="flex items-center gap-1.5">
          <div className="w-4 h-1.5 bg-blue-400 rounded-sm" /> Current
        </span>
        <span className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 bg-amber-400 rotate-45" /> Algorithm
          Optimal
        </span>
        <span className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 bg-red-500 rounded-full" /> Historical:
          Top 3 Campaign Average
        </span>
      </div>

      <table className="w-full border-collapse table-fixed">
        <thead>
          <tr>
            <th className="text-left p-3 text-[10px] uppercase tracking-wider text-muted font-semibold border-b border-white/[0.08] w-[15%]">
              Funnel Stage
            </th>
            <th className="text-left p-3 text-[10px] uppercase tracking-wider text-muted font-semibold border-b border-white/[0.08] w-[25%]">
              Investment Channel
            </th>
            <th className="text-left p-3 text-[10px] uppercase tracking-wider text-muted font-semibold border-b border-white/[0.08] w-[45%]">
              Capital Allocation Engine
            </th>
            <th className="text-right p-3 text-[10px] uppercase tracking-wider text-muted font-semibold border-b border-white/[0.08] w-[15%] pr-6">
              Est. Net Sales
            </th>
          </tr>
        </thead>
        <tbody>
          {stages.map((stage) => (
            <StageGroup
              key={stage.id}
              stage={stage}
              totalBudget={totalBudget}
              onToggleExpand={() => onToggleStageExpand(stage.id)}
              onChannelPercentChange={onChannelPercentChange}
              onToggleChannelLock={onToggleChannelLock}
              onOpenModal={onOpenModal}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface StageGroupProps {
  stage: StageUIState;
  totalBudget: number;
  onToggleExpand: () => void;
  onChannelPercentChange: (channelId: number, percent: number) => void;
  onToggleChannelLock: (channelId: number) => void;
  onOpenModal: (channelId: number) => void;
}

function StageGroup({
  stage,
  totalBudget,
  onToggleExpand,
  onChannelPercentChange,
  onToggleChannelLock,
  onOpenModal,
}: StageGroupProps) {
  const stageBudget = stage.channels.reduce((sum, ch) => sum + ch.currentBudget, 0);
  const stageSales = stage.channels.reduce((sum, ch) => sum + ch.currentSales, 0);
  const stagePercent = totalBudget > 0 ? (stageBudget / totalBudget) * 100 : 0;
  const stageRoas = stageBudget > 0 ? (stageSales / stageBudget).toFixed(2) : "0.00";

  return (
    <>
      {/* Collapsed State - Stage Summary Row */}
      <StageRow
        stage={stage}
        totalBudget={totalBudget}
        onToggleExpand={onToggleExpand}
      />

      {/* Expanded State - Individual Channel Rows */}
      {stage.expanded && (
        <>
          {stage.channels.map((channel, index) => (
            <tr
              key={channel.globalId}
              className="stage-channel-row hover:bg-white/[0.04] transition-colors"
            >
              {/* Stage cell only on first channel */}
              {index === 0 && (
                <td
                  rowSpan={stage.channels.length}
                  className="p-3 rounded-l-md align-top"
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
                      <span className="material-icons-outlined text-sm stage-chevron hover:text-primary transition-colors">
                        unfold_less
                      </span>
                    </button>
                  </div>
                </td>
              )}
              <ChannelRow
                channel={channel}
                stageConfig={stage.config}
                stageExpanded={stage.expanded}
                onPercentChange={(percent) =>
                  onChannelPercentChange(channel.globalId, percent)
                }
                onToggleLock={() => onToggleChannelLock(channel.globalId)}
                onOpenModal={() => onOpenModal(channel.globalId)}
              />
            </tr>
          ))}
        </>
      )}
    </>
  );
}
