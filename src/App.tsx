import { useState } from 'react';
import { BankSectorCard } from './components/BankSectorCard';
import { DashboardHeader } from './components/DashboardHeader';
import { DvpdDrawer } from './components/DvpdDrawer';
import { GoldenHourCard } from './components/GoldenHourCard';
import { KpiRow } from './components/KpiRow';
import { SurgeChart } from './components/SurgeChart';
import { TypologyChart } from './components/TypologyChart';
import {
  DATA_SOURCE_CITATION,
  type MetricMode,
  type ViewMode,
} from './data/fraudData';

export function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('annual');
  const [metricMode, setMetricMode] = useState<MetricMode>('loss');
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <DashboardHeader
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        metricMode={metricMode}
        onMetricModeChange={setMetricMode}
        onOpenNotes={() => setIsNotesOpen(true)}
      />

      <main className="mx-auto max-w-[1320px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Row 1 — Visual Hierarchy (4 KPI Cards) */}
        <KpiRow />

        {/* Row 2 — Main Analytical View (65% Left / 35% Right on Desktop) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[65fr_35fr]">
          <div className="min-w-0">
            <SurgeChart viewMode={viewMode} metricMode={metricMode} />
          </div>
          <div className="min-w-0">
            <TypologyChart />
          </div>
        </div>

        {/* Row 3 — Golden Hour Recovery Gap & Bank Sector Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GoldenHourCard />
          <BankSectorCard />
        </div>
      </main>

      <footer className="mt-4 border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-4 py-4 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-medium text-[#475569]">{DATA_SOURCE_CITATION}</p>
          <p>
            Methodological note: 2022–2024 annual figures reflect trend
            interpolations; 2026 figures reflect RBI Provisional CPFIR data.
          </p>
        </div>
      </footer>

      <DvpdDrawer isOpen={isNotesOpen} onClose={() => setIsNotesOpen(false)} />
    </div>
  );
}

export default App;
