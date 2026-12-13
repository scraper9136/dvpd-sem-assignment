import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ANNUAL_SURGE_DATA,
  MONTHLY_2026_DATA,
  POLICY_MILESTONES,
  formatCrore,
  formatLakhs,
  type MetricMode,
  type SurgeDataPoint,
  type ViewMode,
} from '../data/fraudData';

interface SurgeChartProps {
  viewMode: ViewMode;
  metricMode: MetricMode;
}

interface CustomDotProps {
  cx?: number;
  cy?: number;
  payload?: SurgeDataPoint;
}

function CustomDataDot({ cx, cy, payload }: CustomDotProps) {
  if (cx === undefined || cy === undefined || !payload) return null;

  if (payload.isEstimated) {
    return (
      <circle
        cx={cx}
        cy={cy}
        r={4.5}
        fill="#FFFFFF"
        stroke="#DC2626"
        strokeWidth={2}
      />
    );
  }

  return (
    <circle
      cx={cx}
      cy={cy}
      r={4.5}
      fill="#DC2626"
      stroke="#FFFFFF"
      strokeWidth={1.5}
    />
  );
}

interface CustomLabelProps {
  x?: number;
  y?: number;
  value?: number;
  index?: number;
  metricMode: MetricMode;
  viewMode: ViewMode;
}

function CustomValueLabel({
  x,
  y,
  value,
  index,
  metricMode,
  viewMode,
}: CustomLabelProps) {
  if (x === undefined || y === undefined || value === undefined) return null;

  const formatted =
    metricMode === 'loss'
      ? `₹${value.toLocaleString('en-IN')} Cr`
      : `${Number.isInteger(value) ? value.toFixed(1) : value}L`;

  // Shift edge labels slightly inward so values never clip at SVG borders
  const isFirst = index === 0;
  const isLast =
    viewMode === 'annual' ? index === 4 : index === 3;
  const textAnchor = isFirst ? 'start' : isLast ? 'end' : 'middle';
  const dx = isFirst ? -4 : isLast ? 4 : 0;

  return (
    <text
      x={x + dx}
      y={y - 12}
      textAnchor={textAnchor}
      fill="#0F172A"
      fontSize={11.5}
      fontWeight={600}
      fontFamily="IBM Plex Mono, monospace"
    >
      {formatted}
    </text>
  );
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: SurgeDataPoint }>;
  metricMode: MetricMode;
}

function CustomChartTooltip({ active, payload, metricMode }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const datum = payload[0].payload;

  return (
    <div className="rounded-md border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2.5 shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-[#F1F5F9] pb-1.5">
        <span className="text-xs font-bold text-[#0F172A]">{datum.period}</span>
        {datum.isEstimated ? (
          <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-semibold text-[#92400E]">
            Interpolated
          </span>
        ) : (
          <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[10px] font-medium text-[#475569]">
            Reported
          </span>
        )}
      </div>
      <div className="mt-2 space-y-1 text-xs tabular-nums">
        <div className="flex items-center justify-between gap-6">
          <span className="text-[#64748B]">Fraud Loss:</span>
          <span
            className={`font-mono font-semibold ${
              metricMode === 'loss' ? 'text-[#DC2626]' : 'text-[#0F172A]'
            }`}
          >
            {formatCrore(datum.lossCrore)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="text-[#64748B]">Case Volume:</span>
          <span
            className={`font-mono font-semibold ${
              metricMode === 'cases' ? 'text-[#DC2626]' : 'text-[#0F172A]'
            }`}
          >
            {formatLakhs(datum.casesLakhs)}
          </span>
        </div>
      </div>
      <p className="mt-2 border-t border-[#F1F5F9] pt-1.5 text-[11px] text-[#64748B]">
        {datum.sourceNote}
      </p>
      {datum.extraNote && (
        <p className="mt-0.5 text-[11px] font-medium text-[#DC2626]">
          {datum.extraNote}
        </p>
      )}
    </div>
  );
}

interface PolicyLabelProps {
  viewBox?: { x?: number; y?: number; width?: number; height?: number };
  title: string;
  subtitle: string;
  align: 'left-of-line' | 'right-of-line';
  topOffset: number;
  tone: 'context' | 'alert';
}

function PolicyReferenceLabel({
  viewBox,
  title,
  subtitle,
  align,
  topOffset,
  tone,
}: PolicyLabelProps) {
  if (!viewBox || viewBox.x === undefined || viewBox.y === undefined) {
    return null;
  }

  const isRight = align === 'right-of-line';
  const anchorX = isRight ? viewBox.x + 8 : viewBox.x - 8;
  const textAnchor = isRight ? 'start' : 'end';
  const accentColor = tone === 'alert' ? '#D97706' : '#475569';

  return (
    <g>
      <text
        x={anchorX}
        y={viewBox.y + topOffset}
        textAnchor={textAnchor}
        fill={accentColor}
        fontSize={10.5}
        fontWeight={700}
      >
        {title}
      </text>
      <text
        x={anchorX}
        y={viewBox.y + topOffset + 13}
        textAnchor={textAnchor}
        fill="#64748B"
        fontSize={10}
        fontWeight={500}
      >
        {subtitle}
      </text>
    </g>
  );
}

export function SurgeChart({ viewMode, metricMode }: SurgeChartProps) {
  const data = viewMode === 'annual' ? ANNUAL_SURGE_DATA : MONTHLY_2026_DATA;
  const dataKey = metricMode === 'loss' ? 'lossCrore' : 'casesLakhs';

  const yDomainMax =
    viewMode === 'annual'
      ? metricMode === 'loss'
        ? 26000
        : 32
      : metricMode === 'loss'
        ? 600
        : 4.5;

  const formatYAxis = (val: number) => {
    if (val === 0) return '0';
    if (metricMode === 'loss') {
      return val >= 1000 ? `₹${(val / 1000).toFixed(0)}k` : `₹${val}`;
    }
    return `${val}L`;
  };

  return (
    <section className="flex h-full flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6">
      <div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
                {viewMode === 'annual'
                  ? 'Annual Fraud Surge & Policy Timeline (2021–2025)'
                  : '2026 Monthly Pulse: Provisional CPFIR Trajectory'}
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#64748B]">
              {viewMode === 'annual'
                ? metricMode === 'loss'
                  ? 'Reported financial loss in ₹ Crore (2022–2024* interpolated along NCRP surge curve)'
                  : 'Reported fraud incidents in Lakhs (1 Lakh = 100,000 cases)'
                : metricMode === 'loss'
                  ? 'Monthly digital fraud loss in ₹ Crore (Jun–Sep 2026; Sep up 18% YoY)'
                  : 'Monthly fraud volume in Lakhs (Sep 2026: 1 in 78,408 transactions fraudulent)'}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] font-medium text-[#475569]">
              Y-axis starts at 0
            </span>
          </div>
        </div>

        {/* Pre-series Apr 2026 Policy Context Banner for Monthly Mode */}
        {viewMode === 'monthly' && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold text-[#B45309]">
                ← Apr 2026 Milestone
              </span>
              <span className="text-[#78350F]">
                RBI Discussion Paper on lagged credit (&gt;₹50,000) &amp;
                MuleHunter.AI rollout precedes June CPFIR data.
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#DC2626]">
              Sep 2026: 1 in 78,408 txns
            </span>
          </div>
        )}

        <div className="mt-4 h-[310px] w-full sm:h-[330px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 28, right: 22, left: 4, bottom: 8 }}
            >
              <defs>
                <linearGradient id="surgeRedFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DC2626" stopOpacity={0.14} />
                  <stop offset="100%" stopColor="#DC2626" stopOpacity={0.01} />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="shortLabel"
                axisLine={{ stroke: '#CBD5E1' }}
                tickLine={false}
                tick={{ fill: '#475569', fontSize: 12, fontWeight: 500 }}
                dy={8}
              />

              <YAxis
                domain={[0, yDomainMax]}
                axisLine={false}
                tickLine={false}
                tickFormatter={formatYAxis}
                tick={{
                  fill: '#64748B',
                  fontSize: 11,
                  fontFamily: 'IBM Plex Mono, monospace',
                }}
                width={52}
              />

              <Tooltip
                content={<CustomChartTooltip metricMode={metricMode} />}
                cursor={{ stroke: '#94A3B8', strokeWidth: 1, strokeDasharray: '3 3' }}
              />

              {viewMode === 'annual' && (
                <>
                  <ReferenceLine
                    x="2021"
                    stroke="#64748B"
                    strokeDasharray="4 4"
                    strokeWidth={1.25}
                    label={
                      <PolicyReferenceLabel
                        title="2021 Policy Baseline"
                        subtitle="1930 Helpline & CFCFRMS"
                        align="right-of-line"
                        topOffset={14}
                        tone="context"
                      />
                    }
                  />
                  <ReferenceLine
                    x="2025"
                    stroke="#D97706"
                    strokeDasharray="4 4"
                    strokeWidth={1.5}
                    label={
                      <PolicyReferenceLabel
                        title="Oct 2025 Milestone"
                        subtitle="IDPIC Formed"
                        align="left-of-line"
                        topOffset={110}
                        tone="alert"
                      />
                    }
                  />
                </>
              )}

              {viewMode === 'monthly' && (
                <ReferenceLine
                  x="Sep 2026"
                  stroke="#DC2626"
                  strokeDasharray="4 4"
                  strokeWidth={1.25}
                  label={
                    <PolicyReferenceLabel
                      title="Sep 2026 Peak"
                      subtitle="+18% YoY · 1 in 78,408 txns"
                      align="left-of-line"
                      topOffset={135}
                      tone="alert"
                    />
                  }
                />
              )}

              <Area
                type="monotone"
                dataKey={dataKey}
                stroke="#DC2626"
                strokeWidth={2.5}
                fill="url(#surgeRedFill)"
                isAnimationActive={false}
                dot={<CustomDataDot />}
                activeDot={{
                  r: 6,
                  fill: '#DC2626',
                  stroke: '#FFFFFF',
                  strokeWidth: 2,
                }}
                label={(props: {
                  x?: string | number;
                  y?: string | number;
                  value?: string | number;
                  index?: number;
                }) => (
                  <CustomValueLabel
                    x={props.x !== undefined ? Number(props.x) : undefined}
                    y={props.y !== undefined ? Number(props.y) : undefined}
                    value={
                      props.value !== undefined ? Number(props.value) : undefined
                    }
                    index={props.index}
                    metricMode={metricMode}
                    viewMode={viewMode}
                  />
                )}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Inline Policy Annotations Strip + Legend */}
      <div className="mt-4 border-t border-[#F1F5F9] pt-3.5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
              Reported NCRP / CPFIR Data
            </span>
            {viewMode === 'annual' && (
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-[#DC2626] bg-[#FFFFFF]" />
                * Estimated trend interpolation (2022–2024)
              </span>
            )}
          </div>
          <span className="font-medium text-[#475569]">
            Policy Milestones Plotted on Timeline
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {POLICY_MILESTONES.map((milestone) => (
            <div
              key={milestone.id}
              className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2"
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    milestone.tone === 'alert' ? 'bg-[#D97706]' : 'bg-[#64748B]'
                  }`}
                />
                <span className="font-mono text-[10.5px] font-semibold text-[#0F172A]">
                  {milestone.dateLabel}
                </span>
              </div>
              <p className="mt-0.5 text-[11.5px] leading-snug font-medium text-[#334155]">
                {milestone.fullTitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
