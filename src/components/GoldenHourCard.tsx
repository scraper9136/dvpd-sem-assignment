import { RECOVERY_GAP_DATA, formatCrore } from '../data/fraudData';

export function GoldenHourCard() {
  const {
    totalReportedCrore,
    savedLienCrore,
    savedPercent,
    unrecoveredCrore,
    unrecoveredPercent,
  } = RECOVERY_GAP_DATA;

  return (
    <section className="flex h-full flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
              The &ldquo;Golden Hour&rdquo; Recovery Gap (2025 CFCFRMS)
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Focus + Context comparison of lien-marked savings vs. unrecovered
              losses across reported frauds
            </p>
          </div>
          <span className="shrink-0 font-mono text-xs font-bold text-[#0F172A] tabular-nums">
            Total: {formatCrore(totalReportedCrore)}
          </span>
        </div>

        {/* Bullet / Stacked Comparison Visualization */}
        <div className="mt-6">
          {/* Direct Segment Header Labels */}
          <div className="mb-2 flex items-end justify-between text-xs">
            <div>
              <span className="block text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">
                Saved / Lien Marked (Context)
              </span>
              <span className="font-mono text-sm font-bold text-[#475569] tabular-nums">
                {formatCrore(savedLienCrore)} ({savedPercent}%)
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[11px] font-semibold tracking-wide text-[#DC2626] uppercase">
                Unrecovered Loss (Focus)
              </span>
              <span className="font-mono text-sm font-bold text-[#DC2626] tabular-nums">
                {formatCrore(unrecoveredCrore)} ({unrecoveredPercent}%)
              </span>
            </div>
          </div>

          {/* Stacked Bullet Track */}
          <div
            className="relative flex h-11 w-full overflow-hidden rounded border border-[#CBD5E1] bg-[#F1F5F9]"
            role="img"
            aria-label={`Out of ${formatCrore(totalReportedCrore)} reported loss, ${formatCrore(savedLienCrore)} (${savedPercent}%) was saved or lien marked and ${formatCrore(unrecoveredCrore)} (${unrecoveredPercent}%) remains unrecovered.`}
          >
            <div
              className="flex h-full items-center justify-center border-r-2 border-[#FFFFFF] bg-[#94A3B8] px-2 text-xs font-semibold text-[#FFFFFF] tabular-nums"
              style={{ width: `${savedPercent}%` }}
            >
              <span>{savedPercent}%</span>
            </div>
            <div
              className="flex h-full items-center justify-center bg-[#DC2626] px-2 text-xs font-bold text-[#FFFFFF] tabular-nums"
              style={{ width: `${unrecoveredPercent}%` }}
            >
              <span>{unrecoveredPercent}% Unrecovered</span>
            </div>
          </div>

          {/* Quantitative Bullet Reference Scale */}
          <div className="mt-2 flex justify-between font-mono text-[10px] text-[#94A3B8]">
            <span>₹0 Cr</span>
            <span>₹5,624 Cr (25%)</span>
            <span>₹11,248 Cr (50%)</span>
            <span>₹16,871 Cr (75%)</span>
            <span>₹22,495 Cr (100%)</span>
          </div>
        </div>
      </div>

      {/* Diagnostic Takeaways */}
      <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#F1F5F9] pt-4 sm:grid-cols-2">
        <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#94A3B8]" />
            <span className="text-xs font-semibold text-[#334155]">
              1930 &amp; CFCFRMS Lien Window
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
            Only{' '}
            <span className="font-semibold text-[#0F172A] tabular-nums">
              36.4%
            </span>{' '}
            is frozen in time; alerts reported after the initial 60–120 minute
            &ldquo;Golden Hour&rdquo; face multi-hop ATM/crypto cash-outs.
          </p>
        </div>

        <div className="rounded border border-[#FECACA] bg-[#FEF2F2]/60 p-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#DC2626]" />
            <span className="text-xs font-semibold text-[#991B1B]">
              Structural Mule Leakage
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#7F1D1D]">
            <span className="font-semibold tabular-nums">
              {formatCrore(unrecoveredCrore)}
            </span>{' '}
            (~63.6%) remains unrecovered—motivating RBI&rsquo;s proposed Apr
            2026 lagged credit on transfers &gt;₹50,000.
          </p>
        </div>
      </div>
    </section>
  );
}
