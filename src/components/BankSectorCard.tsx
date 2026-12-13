import { BANK_SECTOR_SPLIT } from '../data/fraudData';

export function BankSectorCard() {
  const privateBank = BANK_SECTOR_SPLIT[0];
  const publicBank = BANK_SECTOR_SPLIT[1];

  // SVG slope coordinates (0-100% mapped linearly to y: 170 -> 24)
  const yForPercent = (pct: number) => 170 - (pct / 100) * 146;

  const leftX = 112;
  const rightX = 328;

  const privLeftY = yForPercent(privateBank.caseShareNumeric); // ~59%
  const privRightY = yForPercent(privateBank.valueShareNumeric); // <30%
  const pubLeftY = yForPercent(publicBank.caseShareNumeric); // ~41%
  const pubRightY = yForPercent(publicBank.valueShareNumeric); // >70%

  return (
    <section className="flex h-full flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
              Bank Sector Divergence: Volume vs. Value
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Slope comparison contrasting incident frequency share against
              monetary value share
            </p>
          </div>
          <span className="shrink-0 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] font-medium text-[#475569]">
            0%–100% share
          </span>
        </div>

        {/* Crisp SVG Slopegraph */}
        <div className="mt-4">
          <svg
            viewBox="0 0 440 205"
            className="h-[195px] w-full overflow-visible"
            role="img"
            aria-label="Slope comparison showing Private Sector Banks hold ~59% of fraud cases but <30% of value, while Public Sector Banks hold ~41% of cases but >70% of legacy value."
          >
            {/* Axis Column Titles */}
            <text
              x={leftX}
              y={12}
              textAnchor="middle"
              fill="#475569"
              fontSize={10.5}
              fontWeight={700}
              letterSpacing="0.04em"
            >
              SHARE OF CASES
            </text>
            <text
              x={rightX}
              y={12}
              textAnchor="middle"
              fill="#475569"
              fontSize={10.5}
              fontWeight={700}
              letterSpacing="0.04em"
            >
              SHARE OF VALUE
            </text>

            {/* Horizontal 50% Context Guide */}
            <line
              x1={leftX - 16}
              y1={yForPercent(50)}
              x2={rightX + 16}
              y2={yForPercent(50)}
              stroke="#E2E8F0"
              strokeDasharray="3 3"
              strokeWidth={1}
            />
            <text
              x={(leftX + rightX) / 2}
              y={yForPercent(50) - 5}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize={9.5}
              fontFamily="IBM Plex Mono, monospace"
            >
              50% parity
            </text>

            {/* Left & Right Vertical Axis Spines */}
            <line
              x1={leftX}
              y1={24}
              x2={leftX}
              y2={170}
              stroke="#CBD5E1"
              strokeWidth={1.5}
            />
            <line
              x1={rightX}
              y1={24}
              x2={rightX}
              y2={170}
              stroke="#CBD5E1"
              strokeWidth={1.5}
            />

            {/* 0% and 100% baseline ticks */}
            <text
              x={leftX - 6}
              y={182}
              textAnchor="end"
              fill="#94A3B8"
              fontSize={9.5}
              fontFamily="IBM Plex Mono, monospace"
            >
              0%
            </text>
            <text
              x={rightX + 6}
              y={182}
              textAnchor="start"
              fill="#94A3B8"
              fontSize={9.5}
              fontFamily="IBM Plex Mono, monospace"
            >
              0%
            </text>

            {/* Private Sector Slope Line (#0F172A Slate) */}
            <line
              x1={leftX}
              y1={privLeftY}
              x2={rightX}
              y2={privRightY}
              stroke="#0F172A"
              strokeWidth={2.75}
            />
            <circle cx={leftX} cy={privLeftY} r={4.5} fill="#0F172A" />
            <circle cx={rightX} cy={privRightY} r={4.5} fill="#0F172A" />

            {/* Public Sector Slope Line (#D97706 Amber) */}
            <line
              x1={leftX}
              y1={pubLeftY}
              x2={rightX}
              y2={pubRightY}
              stroke="#D97706"
              strokeWidth={2.75}
            />
            <circle cx={leftX} cy={pubLeftY} r={4.5} fill="#D97706" />
            <circle cx={rightX} cy={pubRightY} r={4.5} fill="#D97706" />

            {/* Direct Endpoint Labels (Left: Cases) */}
            <text
              x={leftX - 10}
              y={privLeftY - 2}
              textAnchor="end"
              fill="#0F172A"
              fontSize={12}
              fontWeight={700}
              fontFamily="IBM Plex Mono, monospace"
            >
              {privateBank.caseShareLabel}
            </text>
            <text
              x={leftX - 10}
              y={privLeftY + 11}
              textAnchor="end"
              fill="#475569"
              fontSize={10.5}
              fontWeight={600}
            >
              Private Banks
            </text>

            <text
              x={leftX - 10}
              y={pubLeftY + 4}
              textAnchor="end"
              fill="#B45309"
              fontSize={12}
              fontWeight={700}
              fontFamily="IBM Plex Mono, monospace"
            >
              {publicBank.caseShareLabel}
            </text>
            <text
              x={leftX - 10}
              y={pubLeftY + 17}
              textAnchor="end"
              fill="#64748B"
              fontSize={10.5}
              fontWeight={600}
            >
              Public Sector
            </text>

            {/* Direct Endpoint Labels (Right: Value) */}
            <text
              x={rightX + 10}
              y={pubRightY - 2}
              textAnchor="start"
              fill="#B45309"
              fontSize={12}
              fontWeight={700}
              fontFamily="IBM Plex Mono, monospace"
            >
              {publicBank.valueShareLabel}
            </text>
            <text
              x={rightX + 10}
              y={pubRightY + 11}
              textAnchor="start"
              fill="#64748B"
              fontSize={10.5}
              fontWeight={600}
            >
              Public Sector
            </text>

            <text
              x={rightX + 10}
              y={privRightY + 4}
              textAnchor="start"
              fill="#0F172A"
              fontSize={12}
              fontWeight={700}
              fontFamily="IBM Plex Mono, monospace"
            >
              {privateBank.valueShareLabel}
            </text>
            <text
              x={rightX + 10}
              y={privRightY + 17}
              textAnchor="start"
              fill="#475569"
              fontSize={10.5}
              fontWeight={600}
            >
              Private Banks
            </text>
          </svg>
        </div>
      </div>

      {/* Small Multiples Summary Cards */}
      <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#F1F5F9] pt-4 sm:grid-cols-2">
        {BANK_SECTOR_SPLIT.map((sector) => (
          <div
            key={sector.id}
            className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    sector.id === 'public' ? 'bg-[#D97706]' : 'bg-[#0F172A]'
                  }`}
                />
                <span className="text-xs font-bold text-[#0F172A]">
                  {sector.sector}
                </span>
              </div>
            </div>
            <p className="mt-1 text-[11px] font-semibold text-[#475569]">
              {sector.profileTag}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
              {sector.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
