import { useState } from 'react';
import { FRAUD_TYPOLOGIES, type FraudTypology } from '../data/fraudData';

export function TypologyChart() {
  const [selectedId, setSelectedId] = useState<string>(FRAUD_TYPOLOGIES[0].id);

  const selectedTypology: FraudTypology =
    FRAUD_TYPOLOGIES.find((item) => item.id === selectedId) ??
    FRAUD_TYPOLOGIES[0];

  const scaleMax = 40;

  return (
    <section className="flex h-full flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
              Fraud Typology Breakdown
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Share of total fraud loss value (sorted bar · click a category to
              inspect vector)
            </p>
          </div>
          <span className="shrink-0 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] font-medium text-[#475569]">
            0% baseline
          </span>
        </div>

        {/* Sorted Horizontal Bar Chart */}
        <div
          className="mt-5 space-y-3.5"
          role="listbox"
          aria-label="Fraud Typology Breakdown"
        >
          {FRAUD_TYPOLOGIES.map((item) => {
            const isSelected = item.id === selectedTypology.id;
            const widthPercent = (item.sharePercent / scaleMax) * 100;
            const barColorClass = item.isTopAlert
              ? 'bg-[#DC2626]'
              : isSelected
                ? 'bg-[#0F172A]'
                : 'bg-[#475569]';

            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`group block w-full cursor-pointer rounded-md border px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? 'border-[#0F172A] bg-[#F8FAFC]'
                    : 'border-transparent hover:border-[#E2E8F0] hover:bg-[#F8FAFC]/60'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={`text-xs leading-snug sm:text-[13px] ${
                      isSelected
                        ? 'font-bold text-[#0F172A]'
                        : 'font-medium text-[#334155]'
                    }`}
                  >
                    {item.name}
                  </span>
                  <span
                    className={`shrink-0 font-mono text-xs font-bold tabular-nums ${
                      item.isTopAlert ? 'text-[#DC2626]' : 'text-[#0F172A]'
                    }`}
                  >
                    ~{item.sharePercent}%
                  </span>
                </div>

                {/* Aligned Horizontal Track */}
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-3.5 w-full overflow-hidden rounded-[2px] bg-[#F1F5F9]">
                    <div
                      className={`h-full rounded-[2px] transition-all duration-200 ${barColorClass}`}
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Minimal X-axis Scale Guide */}
        <div className="mt-2 flex justify-between border-t border-[#E2E8F0] px-3 pt-1.5 font-mono text-[10px] text-[#94A3B8]">
          <span>0%</span>
          <span>10%</span>
          <span>20%</span>
          <span>30%</span>
          <span>40%</span>
        </div>
      </div>

      {/* Selected Typology Detail Callout */}
      <div className="mt-4 rounded-md border border-[#E2E8F0] border-l-[3px] border-l-[#DC2626] bg-[#F8FAFC] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10.5px] font-semibold tracking-wider text-[#64748B] uppercase">
            Selected Vector Profile
          </span>
          <span className="font-mono text-xs font-bold text-[#DC2626]">
            ~{selectedTypology.sharePercent}% of loss value
          </span>
        </div>

        <h3 className="mt-1 text-sm font-bold text-[#0F172A]">
          {selectedTypology.name}
        </h3>

        <dl className="mt-2.5 space-y-2 text-xs">
          <div>
            <dt className="font-semibold text-[#475569]">Avg. Ticket Size</dt>
            <dd className="mt-0.5 text-[#0F172A] tabular-nums">
              {selectedTypology.avgTicketProfile}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-[#475569]">
              Primary Attack Vector
            </dt>
            <dd className="mt-0.5 text-[#0F172A]">
              {selectedTypology.primaryVector}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-[#475569]">
              Mitigation / Policy Link
            </dt>
            <dd className="mt-0.5 leading-relaxed text-[#475569]">
              {selectedTypology.policyCountermeasure}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
