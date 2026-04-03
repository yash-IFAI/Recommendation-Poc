"use client";

import { cn } from "@/lib/utils";
import type { InsightData } from "../../types/mediaMix.types";
import { InsightCard } from "./InsightCard";

interface AiInsightsProps {
  insightData: InsightData;
  isOpen: boolean;
  onToggle: () => void;
}

function formatCurrency(num: number): string {
  if (num >= 1000000) return "$" + (num / 1000000).toFixed(2) + "M";
  if (num >= 1000) return "$" + (num / 1000).toFixed(0) + "K";
  return "$" + Math.round(num).toLocaleString();
}

export function AiInsights({ insightData, isOpen, onToggle }: AiInsightsProps) {
  const { topStage, topRoasChannel, lowestBudgetChannel } = insightData;

  return (
    <div className="mb-4">
      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-2 px-3.5 py-2 mb-1.5 bg-[rgba(15,23,42,0.5)] border border-white/[0.06] rounded-lg text-slate-400 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all duration-200 hover:bg-[rgba(15,23,42,0.8)] hover:text-slate-300 hover:border-purple-500/30"
      >
        <span className="material-icons-outlined text-base text-purple-500">
          auto_awesome
        </span>
        Strategic Qualitative Justification
        <span className="material-icons-outlined text-lg ml-auto">
          {isOpen ? "expand_less" : "expand_more"}
        </span>
      </button>

      {/* Collapsible Content */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-350",
          isOpen ? "max-h-[600px]" : "max-h-0"
        )}
      >
        <div className="bg-[rgba(15,23,42,0.4)] border border-[rgba(148,163,184,0.1)] shadow-[inset_0_0_20px_rgba(59,130,246,0.05),0_8px_32px_rgba(0,0,0,0.3)] rounded-2xl p-6 relative overflow-hidden backdrop-blur-xl">
          {/* Top gradient line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-70" />

          {/* Header */}
          <div className="flex items-center gap-3 text-primary font-semibold text-[15px] tracking-wide uppercase mb-3">
            <span
              className="material-icons-outlined text-[22px]"
              style={{
                background: "linear-gradient(135deg, #a855f7, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              psychology
            </span>
            Strategic Qualitative Justification
          </div>

          {/* Insights Grid */}
          <div className="grid grid-cols-3 gap-4">
            <InsightCard title="1. Structural Anchoring" color="#8b5cf6">
              The deliberate concentration of{" "}
              <strong className="text-primary font-bold">
                {topStage.percent.toFixed(1)}%
              </strong>{" "}
              of aggregate capital in{" "}
              <strong className="text-primary font-bold">
                {topStage.name}
              </strong>{" "}
              establishes a dominant market beachhead, artificially multiplying
              the down-funnel velocity of all subsequent touchpoints.
            </InsightCard>

            <InsightCard title="2. Systemic Yield Ballast" color="#10b981">
              Aggressive positioning in{" "}
              <strong className="text-primary font-bold">
                {topRoasChannel.name}
              </strong>{" "}
              (generating a highly robust{" "}
              <strong className="text-primary font-bold">
                {topRoasChannel.roas.toFixed(2)}x
              </strong>{" "}
              multiplier) mathematically insulates the portfolio&apos;s absolute
              floor from broader market volatility.
            </InsightCard>

            <InsightCard title="3. Tactical Constraint" color="#f59e0b">
              By strategically starving{" "}
              <strong className="text-primary font-bold">
                {lowestBudgetChannel.name}
              </strong>{" "}
              to just{" "}
              <strong className="text-primary font-bold">
                {formatCurrency(lowestBudgetChannel.budget)}
              </strong>
              , the portfolio explicitly bypasses its punishing S-Curve
              saturation drag, rerouting vital liquidity into compounding growth
              vectors.
            </InsightCard>
          </div>
        </div>
      </div>
    </div>
  );
}
