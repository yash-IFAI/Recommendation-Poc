"use client";

import { useState } from "react";
import type { ApiResponse } from "./types/mediaMix.types";
import { useMediaMix } from "./hooks/useMediaMix";
import { Sidebar } from "./components/layout/Sidebar";
import { Topbar } from "./components/layout/Topbar";
import { KpiGrid } from "./components/kpi/KpiGrid";
import { ChannelTable } from "./components/table/ChannelTable";
import { AiInsights } from "./components/insights/AiInsights";
import { AnalyticsModal } from "./components/modal/AnalyticsModal";
import { StrategyTabs } from "./components/controls/StrategyTabs";

interface MediaMixPageProps {
  apiData: ApiResponse;
}

export function MediaMixPage({ apiData }: MediaMixPageProps) {
  const { state, actions } = useMediaMix(apiData);
  const [campaignDuration, setCampaignDuration] = useState(3);

  const selectedChannel =
    state.modalChannelId !== null
      ? state.channelsFlat.find((ch) => ch.globalId === state.modalChannelId) || null
      : null;

  return (
    <div className="flex h-screen bg-app-bg text-primary font-sans text-[13px] leading-relaxed overflow-x-hidden antialiased">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_center,rgba(30,41,59,1)_0%,transparent_600px)] pointer-events-none" />

      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden relative">
        <Topbar
          onReset={actions.resetBudgets}
          campaignDuration={campaignDuration}
          onDurationChange={setCampaignDuration}
        />

        <main className="flex-1 overflow-y-auto p-4 px-6">
          <StrategyTabs
            selectedTab={state.selectedTab}
            onTabChange={actions.setSelectedTab}
          />

          {/* Sticky KPI Wrapper */}
          <div className="sticky top-0 z-[8] bg-app-bg pb-2 -mx-6 px-6 mt-4">
            <KpiGrid kpiData={state.kpiData} />
          </div>

          {/* AI Insights Drawer */}
          <AiInsights
            insightData={state.insightData}
            isOpen={state.aiDrawerOpen}
            onToggle={actions.toggleAiDrawer}
          />

          {/* Channel Table */}
          <div className="dashboard-content">
            <ChannelTable
              stages={state.stages}
              totalBudget={state.totalBudget}
              onChannelPercentChange={actions.updateChannelPercent}
              onToggleChannelLock={actions.toggleChannelLock}
              onToggleStageExpand={actions.toggleStageExpanded}
              onOpenModal={actions.openModal}
            />
          </div>
        </main>
      </div>

      {/* Analytics Modal */}
      <AnalyticsModal
        open={state.modalOpen}
        onClose={actions.closeModal}
        channel={selectedChannel}
        totalBudget={state.totalBudget}
      />
    </div>
  );
}
