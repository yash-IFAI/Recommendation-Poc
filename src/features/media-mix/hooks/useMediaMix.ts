"use client";

import { useState, useCallback, useMemo } from "react";
import type {
  ApiResponse,
  MediaMixState,
  StageUIState,
  ChannelUIState,
  KpiData,
  InsightData,
  GradeInfo,
  TabType,
  StageConfig,
} from "../types/mediaMix.types";

const STAGE_CONFIGS: Record<string, StageConfig> = {
  AWARENESS: {
    icon: "visibility",
    color: "#3b82f6",
    bg: "rgba(59, 130, 246, 0.2)",
  },
  CONSIDERATION: {
    icon: "lightbulb",
    color: "#a855f7",
    bg: "rgba(139, 92, 246, 0.2)",
  },
  CONVERSION: {
    icon: "shopping_cart",
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.2)",
  },
  LOYALTY: {
    icon: "favorite",
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.2)",
  },
};

function getGrade(efficiency: number): GradeInfo {
  if (efficiency >= 99)
    return {
      letter: "A++",
      color: "#ffb703",
      glow: "0 0 15px rgba(255,183,3,0.5)",
    };
  if (efficiency >= 95)
    return {
      letter: "A+",
      color: "#10b981",
      glow: "0 0 10px rgba(16,185,129,0.3)",
    };
  if (efficiency >= 90)
    return { letter: "A", color: "#10b981", glow: "none" };
  if (efficiency >= 80)
    return { letter: "B", color: "#3b82f6", glow: "none" };
  if (efficiency >= 70)
    return { letter: "C", color: "#8b5cf6", glow: "none" };
  if (efficiency >= 60)
    return { letter: "D", color: "#f59e0b", glow: "none" };
  return { letter: "F", color: "#ef4444", glow: "none" };
}

function normalizeApiResponse(apiData: ApiResponse): {
  stages: StageUIState[];
  channelsFlat: ChannelUIState[];
} {
  let globalId = 0;
  const channelsFlat: ChannelUIState[] = [];

  const stages: StageUIState[] = apiData.stages.map((stage) => {
    const stageKey = stage.id.split(" ")[0].toUpperCase();
    const config = STAGE_CONFIGS[stageKey] || STAGE_CONFIGS.AWARENESS;

    const channels: ChannelUIState[] = stage.channels.map((channel) => {
      // Generate pseudo-random historical percent based on globalId
      const noise = 0.7 + ((globalId * 7) % 60) / 100;
      const historicalPercent = channel.allocationPercent * noise;

      const channelUI: ChannelUIState = {
        ...channel,
        globalId: globalId++,
        stageId: stage.id,
        currentPercent: channel.allocationPercent,
        currentBudget: channel.budget,
        currentSales: channel.budget * channel.baseRoas,
        currentRoas: channel.baseRoas,
        optimalPercent: channel.allocationPercent * 1.05, // Simplified optimal calculation
        historicalPercent,
        locked: false,
      };

      channelsFlat.push(channelUI);
      return channelUI;
    });

    return {
      ...stage,
      channels,
      config,
      expanded: true,
    };
  });

  // Normalize historical percentages to 100%
  const sumHistorical = channelsFlat.reduce(
    (sum, ch) => sum + ch.historicalPercent,
    0
  );
  channelsFlat.forEach((ch) => {
    ch.historicalPercent = (ch.historicalPercent / sumHistorical) * 100;
  });

  return { stages, channelsFlat };
}

function calculateKpiData(
  channelsFlat: ChannelUIState[],
  totalBudget: number
): KpiData {
  const totalSales = channelsFlat.reduce((sum, ch) => sum + ch.currentSales, 0);
  const maxSales = channelsFlat.reduce(
    (sum, ch) => sum + ch.budget * ch.baseRoas * 1.1,
    0
  ); // Simplified max calculation
  const aggregateRoas = totalBudget > 0 ? totalSales / totalBudget : 0;
  const efficiency = Math.max(0, Math.min(100, (totalSales / maxSales) * 100));
  const grade = getGrade(efficiency);
  const lockedCount = channelsFlat.filter((ch) => ch.locked).length;

  const topSpender = channelsFlat.reduce(
    (top, ch) =>
      ch.currentPercent > top.percent
        ? { name: ch.name, percent: ch.currentPercent }
        : top,
    { name: "-", percent: 0 }
  );

  return {
    totalBudget,
    totalSales,
    maxSales,
    aggregateRoas,
    efficiency,
    grade,
    lockedCount,
    topSpender,
  };
}

function calculateInsightData(
  channelsFlat: ChannelUIState[],
  stages: StageUIState[],
  totalBudget: number
): InsightData {
  // Calculate stage totals
  const stageTotals: Record<string, number> = {};
  channelsFlat.forEach((ch) => {
    stageTotals[ch.stageId] = (stageTotals[ch.stageId] || 0) + ch.currentBudget;
  });

  const topStageId = Object.keys(stageTotals).reduce((a, b) =>
    stageTotals[a] > stageTotals[b] ? a : b
  );
  const topStageName =
    stages.find((s) => s.id === topStageId)?.name || topStageId;
  const topStagePercent =
    totalBudget > 0 ? (stageTotals[topStageId] / totalBudget) * 100 : 0;

  // Top ROAS channel
  const sortedByRoas = [...channelsFlat].sort(
    (a, b) => b.currentRoas - a.currentRoas
  );
  const topRoasChannel = sortedByRoas[0] || channelsFlat[0];

  // Lowest budget channel
  const sortedByBudget = [...channelsFlat].sort(
    (a, b) => a.currentBudget - b.currentBudget
  );
  const lowestBudgetChannel = sortedByBudget[0] || channelsFlat[0];

  return {
    topStage: {
      name: topStageName,
      percent: topStagePercent,
    },
    topRoasChannel: {
      name: topRoasChannel?.name || "-",
      roas: topRoasChannel?.currentRoas || 0,
    },
    lowestBudgetChannel: {
      name: lowestBudgetChannel?.name || "-",
      budget: lowestBudgetChannel?.currentBudget || 0,
    },
  };
}

export function useMediaMix(apiData: ApiResponse) {
  const { stages: initialStages, channelsFlat: initialChannels } = useMemo(
    () => normalizeApiResponse(apiData),
    [apiData]
  );

  const [stages, setStages] = useState<StageUIState[]>(initialStages);
  const [channelsFlat, setChannelsFlat] =
    useState<ChannelUIState[]>(initialChannels);
  const [selectedTab, setSelectedTab] = useState<TabType>("budget");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalChannelId, setModalChannelId] = useState<number | null>(null);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(true);

  const kpiData = useMemo(
    () => calculateKpiData(channelsFlat, apiData.totalBudget),
    [channelsFlat, apiData.totalBudget]
  );

  const insightData = useMemo(
    () => calculateInsightData(channelsFlat, stages, apiData.totalBudget),
    [channelsFlat, stages, apiData.totalBudget]
  );

  const updateChannelPercent = useCallback(
    (channelId: number, newPercent: number) => {
      setChannelsFlat((prev) => {
        const updated = [...prev];
        const channel = updated.find((ch) => ch.globalId === channelId);
        if (!channel) return prev;

        // Clamp percent
        newPercent = Math.max(0, Math.min(100, newPercent));

        // Auto-lock on change
        channel.locked = true;

        // Calculate available budget
        let sumLockedOthers = 0;
        let sumUnlockedOthers = 0;
        updated.forEach((ch) => {
          if (ch.globalId !== channelId) {
            if (ch.locked) sumLockedOthers += ch.currentPercent;
            else sumUnlockedOthers += ch.currentPercent;
          }
        });

        const available = 100 - sumLockedOthers;
        if (newPercent > available) newPercent = available;

        channel.currentPercent = newPercent;
        channel.currentBudget =
          (newPercent / 100) * apiData.totalBudget;
        channel.currentSales = channel.currentBudget * channel.baseRoas;
        channel.currentRoas = channel.baseRoas;

        // Redistribute to unlocked channels
        const newOtherSum = available - newPercent;
        const k = sumUnlockedOthers > 0.0001 ? newOtherSum / sumUnlockedOthers : 0;

        updated.forEach((ch) => {
          if (ch.globalId !== channelId && !ch.locked) {
            ch.currentPercent =
              sumUnlockedOthers > 0.0001
                ? ch.currentPercent * k
                : newOtherSum /
                  updated.filter((x) => !x.locked && x.globalId !== channelId)
                    .length;
            ch.currentPercent = Math.max(0, ch.currentPercent);
            ch.currentBudget =
              (ch.currentPercent / 100) * apiData.totalBudget;
            ch.currentSales = ch.currentBudget * ch.baseRoas;
          }
        });

        return updated;
      });

      // Update stages with new channel data
      setStages((prev) =>
        prev.map((stage) => ({
          ...stage,
          channels: stage.channels.map((ch) => {
            const updatedCh = channelsFlat.find((c) => c.globalId === ch.globalId);
            return updatedCh || ch;
          }),
        }))
      );
    },
    [apiData.totalBudget, channelsFlat]
  );

  const toggleChannelLock = useCallback((channelId: number) => {
    setChannelsFlat((prev) =>
      prev.map((ch) =>
        ch.globalId === channelId ? { ...ch, locked: !ch.locked } : ch
      )
    );
  }, []);

  const toggleStageExpanded = useCallback((stageId: string) => {
    setStages((prev) =>
      prev.map((stage) =>
        stage.id === stageId ? { ...stage, expanded: !stage.expanded } : stage
      )
    );
  }, []);

  const openModal = useCallback((channelId: number) => {
    setModalChannelId(channelId);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setModalChannelId(null);
  }, []);

  const toggleAiDrawer = useCallback(() => {
    setAiDrawerOpen((prev) => !prev);
  }, []);

  const resetBudgets = useCallback(() => {
    const { stages: resetStages, channelsFlat: resetChannels } =
      normalizeApiResponse(apiData);
    setStages(resetStages);
    setChannelsFlat(resetChannels);
  }, [apiData]);

  const state: MediaMixState = {
    totalBudget: apiData.totalBudget,
    stages,
    channelsFlat,
    kpiData,
    insightData,
    selectedTab,
    modalOpen,
    modalChannelId,
    aiDrawerOpen,
  };

  return {
    state,
    actions: {
      updateChannelPercent,
      toggleChannelLock,
      toggleStageExpanded,
      setSelectedTab,
      openModal,
      closeModal,
      toggleAiDrawer,
      resetBudgets,
    },
  };
}
