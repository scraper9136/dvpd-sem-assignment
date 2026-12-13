import { KPI_METRICS } from '../data/fraudData';

export function KpiRow() {
  const borderColorMap = {
    alert: 'border-t-[#DC2626]',
    dark: 'border-t-[#0F172A]',
    muted: 'border-t-[#94A3B8]',
  };

  const deltaColorMap = {
    alert: 'text-[#DC2626]',
    dark: 'text-[#0F172A]',
    muted: 'text-[#475569]',
  };

  return (
    <section aria-label="Key Performance Indicators">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_METRICS.map((kpi) => (
          <article
            key={kpi.id}
            className={`rounded-md border border-[#E2E8F0] border-t-[3px] bg-[#FFFFFF] px-5 py-4 ${borderColorMap[kpi.accent]}`}
          >
            <p className="text-[11px] font-semibold tracking-[0.06em] text-[#64748B] uppercase">
              {kpi.label}
            </p>
            <p className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums sm:text-[26px]">
              {kpi.value}
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
              <span
                className={`font-semibold tabular-nums ${deltaColorMap[kpi.accent]}`}
              >
                {kpi.delta}
              </span>
              <span className="text-[#64748B]">{kpi.context}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
