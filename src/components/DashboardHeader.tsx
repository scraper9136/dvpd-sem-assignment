import type { MetricMode, ViewMode } from '../data/fraudData';

interface DashboardHeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  metricMode: MetricMode;
  onMetricModeChange: (metric: MetricMode) => void;
  onOpenNotes: () => void;
}

export function DashboardHeader({
  viewMode,
  onViewModeChange,
  metricMode,
  onMetricModeChange,
  onOpenNotes,
}: DashboardHeaderProps) {
  return (
    <header className="border-b border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
              <span>Payment Security Monitor</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                /
              </span>
              <span>DVPD Editorial Brief</span>
            </div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[32px] sm:leading-[1.15]">
              India UPI &amp; Digital Fraud Surge Tracker (2021–2026)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
              Reported digital payment fraud losses jumped{' '}
              <span className="font-semibold text-[#DC2626] tabular-nums">
                41x
              </span>{' '}
              between 2021 and 2025, outpacing institutional recovery mechanisms.
            </p>
          </div>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={onOpenNotes}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#F8FAFC]"
            >
              <span
                className="inline-block h-2 w-2 rounded-full bg-[#DC2626]"
                aria-hidden="true"
              />
              DVPD Design Notes
            </button>
          </div>
        </div>

        {/* Global Interactive Filter Controls */}
        <div className="mt-5 flex flex-col gap-3 border-t border-[#F1F5F9] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                View Mode
              </span>
              <div
                role="group"
                aria-label="View Mode"
                className="inline-flex rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onViewModeChange('annual')}
                  aria-pressed={viewMode === 'annual'}
                  className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === 'annual'
                      ? 'bg-[#0F172A] text-[#FFFFFF] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Annual 2021–2025
                </button>
                <button
                  type="button"
                  onClick={() => onViewModeChange('monthly')}
                  aria-pressed={viewMode === 'monthly'}
                  className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === 'monthly'
                      ? 'bg-[#0F172A] text-[#FFFFFF] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  2026 Monthly Pulse
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                Metric
              </span>
              <div
                role="group"
                aria-label="Metric Toggle"
                className="inline-flex rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onMetricModeChange('loss')}
                  aria-pressed={metricMode === 'loss'}
                  className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    metricMode === 'loss'
                      ? 'bg-[#DC2626] text-[#FFFFFF] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Loss in ₹ Crore
                </button>
                <button
                  type="button"
                  onClick={() => onMetricModeChange('cases')}
                  aria-pressed={metricMode === 'cases'}
                  className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    metricMode === 'cases'
                      ? 'bg-[#DC2626] text-[#FFFFFF] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Case Volume in Lakhs
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#64748B]">
            Active lens:{' '}
            <span className="font-medium text-[#0F172A]">
              {viewMode === 'annual'
                ? 'NCRP 5-Year Trajectory (2021–2025)'
                : 'RBI Provisional CPFIR (Jun–Sep 2026)'}
            </span>{' '}
            ·{' '}
            <span className="font-medium text-[#0F172A]">
              {metricMode === 'loss' ? '₹ Crore Lost' : 'Cases (Lakhs)'}
            </span>
          </p>
        </div>
      </div>
    </header>
  );
}
