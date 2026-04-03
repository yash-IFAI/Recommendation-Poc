export interface Channel {
  name: string;
  allocationPercent: number;
  budget: number;
  target: string[];
  focus: string;
  baseRoas: number;
}

export interface Stage {
  id: string;
  name: string;
  budget: number;
  percentage: number;
  channels: Channel[];
}

export interface ApiResponse {
  totalBudget: number;
  stages: Stage[];
}

// UI State types
export interface ChannelUIState extends Channel {
  globalId: number;
  stageId: string;
  currentPercent: number;
  currentBudget: number;
  currentSales: number;
  currentRoas: number;
  optimalPercent: number;
  historicalPercent: number;
  locked: boolean;
}

export interface StageUIState extends Omit<Stage, 'channels'> {
  channels: ChannelUIState[];
  config: StageConfig;
  expanded: boolean;
}

export interface StageConfig {
  icon: string;
  color: string;
  bg: string;
}

export interface KpiData {
  totalBudget: number;
  totalSales: number;
  maxSales: number;
  aggregateRoas: number;
  efficiency: number;
  grade: GradeInfo;
  lockedCount: number;
  topSpender: {
    name: string;
    percent: number;
  };
}

export interface GradeInfo {
  letter: string;
  color: string;
  glow: string;
}

export interface InsightData {
  topStage: {
    name: string;
    percent: number;
  };
  topRoasChannel: {
    name: string;
    roas: number;
  };
  lowestBudgetChannel: {
    name: string;
    budget: number;
  };
}

export type TabType = 'budget' | 'audience' | 'rf';

export interface MediaMixState {
  totalBudget: number;
  stages: StageUIState[];
  channelsFlat: ChannelUIState[];
  kpiData: KpiData;
  insightData: InsightData;
  selectedTab: TabType;
  modalOpen: boolean;
  modalChannelId: number | null;
  aiDrawerOpen: boolean;
}
