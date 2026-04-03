"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { ChannelUIState } from "../../types/mediaMix.types";

interface AnalyticsModalProps {
  open: boolean;
  onClose: () => void;
  channel: ChannelUIState | null;
  totalBudget: number;
}

function formatCurrency(num: number): string {
  if (num >= 1000000) return "$" + (num / 1000000).toFixed(2) + "M";
  if (num >= 1000) return "$" + (num / 1000).toFixed(0) + "K";
  return "$" + Math.round(num).toLocaleString();
}

export function AnalyticsModal({
  open,
  onClose,
  channel,
  totalBudget,
}: AnalyticsModalProps) {
  if (!channel) return null;

  // Generate response curve data
  const chartData = generateResponseCurve(channel, totalBudget);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-app-bg border-white/[0.08] text-primary max-w-[900px] max-h-[90vh] overflow-y-auto shadow-[0_25px_50px_-12px_rgba(0,0,0,1)]">
        <DialogHeader className="border-b border-white/5 pb-4">
          <DialogTitle className="flex items-center gap-3 text-lg font-bold text-white">
            <span className="material-icons-outlined text-emerald-400">
              query_stats
            </span>
            Channel Evidence: {channel.name}
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis
                  dataKey="budget"
                  tickFormatter={(v) => formatCurrency(v)}
                  stroke="#64748b"
                  fontSize={11}
                  label={{
                    value: "Budget Allocation",
                    position: "bottom",
                    fill: "#64748b",
                    fontSize: 12,
                  }}
                />
                <YAxis
                  tickFormatter={(v) => formatCurrency(v)}
                  stroke="#64748b"
                  fontSize={11}
                  label={{
                    value: "Est. Sales",
                    angle: -90,
                    position: "insideLeft",
                    fill: "#64748b",
                    fontSize: 12,
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#f8fafc",
                  }}
                  formatter={(value: number) => [formatCurrency(value), "Sales"]}
                  labelFormatter={(label: number) =>
                    `Budget: ${formatCurrency(label)}`
                  }
                />
                {/* Current position reference */}
                <ReferenceLine
                  x={channel.currentBudget}
                  stroke="#3b82f6"
                  strokeDasharray="5 5"
                  label={{
                    value: "Current",
                    fill: "#3b82f6",
                    fontSize: 10,
                    position: "top",
                  }}
                />
                {/* Optimal position reference */}
                <ReferenceLine
                  x={(channel.optimalPercent / 100) * totalBudget}
                  stroke="#f59e0b"
                  strokeDasharray="5 5"
                  label={{
                    value: "Optimal",
                    fill: "#f59e0b",
                    fontSize: 10,
                    position: "top",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6, fill: "#10b981" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Channel Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6 pt-4 border-t border-white/5">
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-[10px] uppercase text-muted tracking-wide">
                Base ROAS
              </div>
              <div className="text-xl font-bold text-primary">
                {channel.baseRoas.toFixed(2)}x
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-[10px] uppercase text-muted tracking-wide">
                Current ROAS
              </div>
              <div className="text-xl font-bold text-emerald-400">
                {channel.currentRoas.toFixed(2)}x
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-[10px] uppercase text-muted tracking-wide">
                Current Budget
              </div>
              <div className="text-xl font-bold text-blue-400">
                {formatCurrency(channel.currentBudget)}
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-[10px] uppercase text-muted tracking-wide">
                Est. Sales
              </div>
              <div className="text-xl font-bold text-primary">
                {formatCurrency(channel.currentSales)}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function generateResponseCurve(
  channel: ChannelUIState,
  totalBudget: number
): { budget: number; sales: number }[] {
  const data: { budget: number; sales: number }[] = [];
  const steps = 50;
  const maxBudget = totalBudget * 0.3; // Max 30% of total budget for any single channel

  for (let i = 0; i <= steps; i++) {
    const budget = (i / steps) * maxBudget;
    // Simplified Hill function for visualization
    const sales = budget * channel.baseRoas * (1 - Math.exp(-budget / (totalBudget * 0.1)));
    data.push({ budget, sales });
  }

  return data;
}
