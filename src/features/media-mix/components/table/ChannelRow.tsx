"use client";

import type { ChannelUIState, StageConfig } from "../../types/mediaMix.types";
import { BudgetInput } from "../controls/BudgetInput";
import { BudgetSlider } from "../controls/BudgetSlider";
import { LockButton } from "../controls/LockButton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ChannelRowProps {
  channel: ChannelUIState;
  stageConfig: StageConfig;
  stageExpanded: boolean;
  onPercentChange: (percent: number) => void;
  onToggleLock: () => void;
  onOpenModal: () => void;
}

function formatCurrency(num: number): string {
  if (num >= 1000000) return "$" + (num / 1000000).toFixed(2) + "M";
  if (num >= 1000) return "$" + (num / 1000).toFixed(0) + "K";
  return "$" + Math.round(num).toLocaleString();
}

const TARGET_SHORT: Record<string, string> = {
  "TikTok (Spark Ads)": "TikTok",
  TikTok: "TikTok",
  "Instagram (Reels ads)": "IG",
  "Instagram (Carousel/Stories)": "IG",
  "Instagram (Catalog Ads)": "IG Catalog",
  Instagram: "IG",
  "YouTube (Bumper/Pre-roll)": "YT",
  YouTube: "YT",
  "Connected TV": "CTV",
  "Pinterest (Idea Pins)": "Pinterest",
  Pinterest: "Pinterest",
  "Facebook (Dynamic Product Ads)": "FB DPA",
  Facebook: "FB",
  "Google Ads": "Google",
  "Google Shopping": "Google Shop",
  "Bing Ads": "Bing",
  "Bing Shopping": "Bing Shop",
  "Google Display Network": "GDN",
  "The Trade Desk": "TTD",
  "Amazon Ads": "Amazon",
  "Walmart Connect": "Walmart",
  "Target Roundel": "Target",
  Klaviyo: "Klaviyo",
  Mailchimp: "Mailchimp",
  Bazarrvoice: "Bazaarvoice",
  "Influencer Gifting": "Gifting",
  LinkedIn: "LinkedIn",
};

function getShortTag(target: string): string {
  return TARGET_SHORT[target] || (target.length > 12 ? target.substring(0, 10) + "..." : target);
}

export function ChannelRow({
  channel,
  stageConfig,
  stageExpanded,
  onPercentChange,
  onToggleLock,
  onOpenModal,
}: ChannelRowProps) {
  const salesColor =
    channel.currentPercent > channel.allocationPercent * 1.05
      ? "#10b981"
      : channel.currentPercent < channel.allocationPercent * 0.95
        ? "#ef4444"
        : "inherit";

  if (!stageExpanded) return null;

  return (
    <>
      {/* Channel Name Cell */}
      <td className="p-3">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-bold text-white text-[13px]">{channel.name}</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="material-icons-outlined text-muted text-sm cursor-help hover:text-blue-400 transition-colors">
                    info
                  </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs bg-slate-900 border-slate-700 text-slate-200">
                  <p className="text-xs">{channel.focus}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <div className="flex gap-1 ml-1 flex-wrap">
              {channel.target.map((t) => (
                <span
                  key={t}
                  className="bg-white/5 border border-white/10 text-secondary px-1.5 py-0.5 rounded text-[10px] font-medium tracking-wide"
                >
                  {getShortTag(t)}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={onOpenModal}
            className="btn-analytics self-start px-3 py-2 rounded-full text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-2 transition-all duration-300 relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(192,132,252,0.5),0_0_20px_rgba(45,212,191,0.4)]"
            style={{
              background:
                "linear-gradient(135deg, rgba(88, 28, 135, 0.4), rgba(45, 212, 191, 0.2))",
              border: "1px solid rgba(192, 132, 252, 0.5)",
              color: "#c084fc",
              boxShadow:
                "0 0 15px rgba(192, 132, 252, 0.2), inset 0 0 10px rgba(45, 212, 191, 0.1)",
            }}
          >
            <span className="material-icons-outlined text-sm">auto_awesome</span>
            <span>Data Insights</span>
          </button>
        </div>
      </td>

      {/* Budget Controls Cell */}
      <td className="p-3">
        <div className="flex justify-between items-center mb-1">
          <div className="flex items-center gap-2 bg-black/50 border border-white/10 rounded-md px-2 py-1 focus-within:border-blue-500 focus-within:bg-black/80 focus-within:shadow-[0_0_10px_rgba(59,130,246,0.2)] transition-all">
            <LockButton locked={channel.locked} onToggle={onToggleLock} />
            <BudgetInput
              value={channel.currentPercent}
              onChange={onPercentChange}
            />
            <span className="text-muted text-[13px] font-semibold">%</span>
          </div>
          <div className="text-xs text-secondary font-medium">
            Opt:{" "}
            <strong className="text-amber-400">
              {channel.optimalPercent.toFixed(1)}%
            </strong>{" "}
            · Hist:{" "}
            <span className="text-red-400">
              {channel.historicalPercent.toFixed(1)}%
            </span>{" "}
            · <span>{formatCurrency(channel.currentBudget)}</span>
          </div>
        </div>
        <BudgetSlider
          value={channel.currentPercent}
          optimalValue={channel.optimalPercent}
          historicalValue={channel.historicalPercent}
          color={stageConfig.color}
          onChange={onPercentChange}
        />
      </td>

      {/* Sales Cell */}
      <td className="p-3 text-right pr-6">
        <div
          className="text-base font-extrabold mb-1 transition-colors"
          style={{ color: salesColor }}
        >
          {formatCurrency(channel.currentSales)}
        </div>
        <span className="inline-block bg-white/5 text-secondary px-2 py-0.5 rounded-md text-[11px] font-semibold">
          ROAS {channel.currentRoas.toFixed(2)}x
        </span>
      </td>
    </>
  );
}
