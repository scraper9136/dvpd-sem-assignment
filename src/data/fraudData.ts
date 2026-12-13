export type ViewMode = 'annual' | 'monthly';
export type MetricMode = 'loss' | 'cases';

export interface SurgeDataPoint {
  period: string;
  shortLabel: string;
  casesLakhs: number;
  lossCrore: number;
  isEstimated?: boolean;
  sourceNote: string;
  extraNote?: string;
}

export interface PolicyMilestone {
  id: string;
  dateLabel: string;
  shortTitle: string;
  fullTitle: string;
  description: string;
  /** Matches `period` in annualData when applicable */
  annualPeriod?: string;
  /** Context placement for monthly view */
  monthlyPlacement?: 'pre-series' | 'in-series';
  tone: 'context' | 'alert';
}

export interface FraudTypology {
  id: string;
  name: string;
  shortName: string;
  sharePercent: number;
  frequencyTier: string;
  avgTicketProfile: string;
  primaryVector: string;
  mechanismSummary: string;
  policyCountermeasure: string;
  isTopAlert?: boolean;
}

export interface RecoveryGapData {
  scopeLabel: string;
  totalReportedCrore: number;
  savedLienCrore: number;
  savedPercent: number;
  unrecoveredCrore: number;
  unrecoveredPercent: number;
}

export interface BankSectorSplitItem {
  id: 'private' | 'public';
  sector: string;
  shortLabel: string;
  caseShareNumeric: number;
  caseShareLabel: string;
  valueShareNumeric: number;
  valueShareLabel: string;
  profileTag: string;
  summary: string;
}

export interface DvpdPrincipleNote {
  id: string;
  concept: string;
  appliedTo: string;
  explanation: string;
}

export const DATA_SOURCE_CITATION =
  'Source: RBI Payment System Indicators & NCRP/I4C Reports';

export const ANNUAL_SURGE_DATA: SurgeDataPoint[] = [
  {
    period: '2021',
    shortLabel: '2021',
    casesLakhs: 2.6,
    lossCrore: 551,
    isEstimated: false,
    sourceNote: 'NCRP baseline year',
  },
  {
    period: '2022',
    shortLabel: '2022*',
    casesLakhs: 6.9,
    lossCrore: 2290,
    isEstimated: true,
    sourceNote: 'Estimated trend interpolation',
  },
  {
    period: '2023',
    shortLabel: '2023*',
    casesLakhs: 13.1,
    lossCrore: 7465,
    isEstimated: true,
    sourceNote: 'Estimated trend interpolation',
  },
  {
    period: '2024',
    shortLabel: '2024*',
    casesLakhs: 21.4,
    lossCrore: 15820,
    isEstimated: true,
    sourceNote: 'Estimated trend interpolation',
  },
  {
    period: '2025',
    shortLabel: '2025',
    casesLakhs: 28.0,
    lossCrore: 22931,
    isEstimated: false,
    sourceNote: 'NCRP reported total (41.6x 2021 loss)',
  },
];

export const MONTHLY_2026_DATA: SurgeDataPoint[] = [
  {
    period: 'June 2026',
    shortLabel: 'Jun 2026',
    casesLakhs: 3.53,
    lossCrore: 445,
    isEstimated: false,
    sourceNote: 'RBI Provisional CPFIR Data',
  },
  {
    period: 'July 2026',
    shortLabel: 'Jul 2026',
    casesLakhs: 3.41,
    lossCrore: 452,
    isEstimated: false,
    sourceNote: 'RBI Provisional CPFIR Data',
  },
  {
    period: 'August 2026',
    shortLabel: 'Aug 2026',
    casesLakhs: 3.43,
    lossCrore: 460,
    isEstimated: false,
    sourceNote: 'RBI Provisional CPFIR Data',
  },
  {
    period: 'September 2026',
    shortLabel: 'Sep 2026',
    casesLakhs: 3.58,
    lossCrore: 493,
    isEstimated: false,
    sourceNote: 'RBI Provisional CPFIR Data',
    extraNote: 'Up 18% YoY; 1 in 78,408 transactions fraudulent',
  },
];

export const POLICY_MILESTONES: PolicyMilestone[] = [
  {
    id: 'helpline-1930',
    dateLabel: '2021',
    shortTitle: '1930 Helpline & CFCFRMS Launch',
    fullTitle: '1930 National Cyber Helpline & CFCFRMS Launch',
    description:
      'Citizen Financial Cyber Fraud Reporting and Management System launched for rapid lien-marking across banks.',
    annualPeriod: '2021',
    tone: 'context',
  },
  {
    id: 'idpic-2025',
    dateLabel: 'Oct 2025',
    shortTitle: 'IDPIC Formed',
    fullTitle: 'Indian Digital Payment Intelligence Corp (IDPIC) Formed',
    description:
      'Sector-wide real-time fraud intelligence exchange established to flag mule accounts and anomalous payment velocity.',
    annualPeriod: '2025',
    tone: 'alert',
  },
  {
    id: 'rbi-apr-2026',
    dateLabel: 'Apr 2026',
    shortTitle: 'Lagged Credit (>₹50k) & MuleHunter.AI',
    fullTitle:
      'RBI Discussion Paper on lagged credit (>₹50,000) & MuleHunter.AI rollout',
    description:
      'Proposed cooling-off window for high-value digital transfers alongside RBI Innovation Hub MuleHunter.AI deployment.',
    monthlyPlacement: 'pre-series',
    tone: 'alert',
  },
];

export const KPI_METRICS = [
  {
    id: 'total-2025-loss',
    label: 'Total 2025 Loss',
    value: '₹22,931 Cr',
    delta: '+41x since 2021',
    context: 'Up from ₹551 Cr in 2021 (NCRP)',
    accent: 'alert' as const,
  },
  {
    id: 'reported-cases-2025',
    label: '2025 Reported Cases',
    value: '28.0 Lakh',
    delta: '10.8x since 2021',
    context: 'Up from 2.6 Lakh complaints in 2021',
    accent: 'dark' as const,
  },
  {
    id: 'latest-monthly-peak',
    label: 'Latest Monthly Peak',
    value: '3.58 Lakh / ₹493 Cr',
    delta: 'Sept 2026 · +18% YoY',
    context: '1 in 78,408 transactions fraudulent (CPFIR)',
    accent: 'alert' as const,
  },
  {
    id: 'recovery-rate',
    label: 'Recovery Rate (2025)',
    value: '36.4%',
    delta: '₹8,189 Cr saved via 1930',
    context: 'Out of ₹22,495 Cr reported on CFCFRMS',
    accent: 'muted' as const,
  },
];

export const FRAUD_TYPOLOGIES: FraudTypology[] = [
  {
    id: 'digital-arrest',
    name: 'Digital Arrest & Impersonation Scams',
    shortName: 'Digital Arrest & Impersonation',
    sharePercent: 32,
    frequencyTier: 'Low-to-moderate volume · Highest severity',
    avgTicketProfile: 'High-value (typically ₹2 Lakh – ₹50 Lakh+ per victim)',
    primaryVector: 'Video-call coercion impersonating CBI, Police, or Customs officers',
    mechanismSummary:
      'Psychological isolation via fabricated arrest warrants forces victims to liquidate savings and wire large NEFT/RTGS or split UPI tranches under threat.',
    policyCountermeasure:
      'Directly targeted by the Apr 2026 RBI Discussion Paper proposing lagged credit on transfers >₹50,000.',
    isTopAlert: true,
  },
  {
    id: 'upi-collect-qr',
    name: 'UPI Collect-Request & Fake QR Scams',
    shortName: 'UPI Collect & Fake QR',
    sharePercent: 26,
    frequencyTier: 'Highest incident frequency across retail payments',
    avgTicketProfile: 'Low-to-medium ticket (typically ₹2,000 – ₹45,000)',
    primaryVector: 'Social-engineered "Receive Money" QR codes & merchant collect requests',
    mechanismSummary:
      'Exploits mental model confusion—victims enter their UPI PIN expecting an incoming refund, OLX/marketplace payout, or cashback credit.',
    policyCountermeasure:
      'Explicit PIN-intent warnings and P2P collect-request caps under NPCI guidelines.',
  },
  {
    id: 'phishing-ekyc',
    name: 'Phishing, eKYC & Malware Account Takeover',
    shortName: 'Phishing, eKYC & Malware ATO',
    sharePercent: 22,
    frequencyTier: 'Moderate-to-high frequency',
    avgTicketProfile: 'Medium-to-high ticket (typically ₹25,000 – ₹3 Lakh)',
    primaryVector: 'Fake APK sideloads, SMS KYC-expiry links, & screen-sharing apps',
    mechanismSummary:
      'Malicious APKs intercept SMS OTPs and banking credentials or trick users into granting remote device access for unauthorized SIM/app re-registration.',
    policyCountermeasure:
      'Telecom DLT header enforcement, device-binding checks, and SIM-swap cooling periods.',
  },
  {
    id: 'mule-investment',
    name: 'Mule Account Layering & Investment Scams',
    shortName: 'Mule Layering & Task/Investment',
    sharePercent: 20,
    frequencyTier: 'Persistent multi-hop laundering network',
    avgTicketProfile: 'Escalating micro-to-high deposits (₹5,000 – ₹10 Lakh+)',
    primaryVector: 'Telegram/WhatsApp "part-time task" & fraudulent IPO/trading apps',
    mechanismSummary:
      'Initial small payouts build trust before victims deposit large sums that are fragmented within minutes across layered mule accounts.',
    policyCountermeasure:
      'MuleHunter.AI graph detection & IDPIC cross-bank velocity freezing.',
  },
];

export const RECOVERY_GAP_DATA: RecoveryGapData = {
  scopeLabel: '2025 CFCFRMS Systemic Recovery Breakdown',
  totalReportedCrore: 22495,
  savedLienCrore: 8189,
  savedPercent: 36.4,
  unrecoveredCrore: 14306,
  unrecoveredPercent: 63.6,
};

export const BANK_SECTOR_SPLIT: BankSectorSplitItem[] = [
  {
    id: 'private',
    sector: 'Private Sector Banks',
    shortLabel: 'Private Banks',
    caseShareNumeric: 59,
    caseShareLabel: '~59%',
    valueShareNumeric: 30,
    valueShareLabel: '<30%',
    profileTag: 'High-frequency · Lower-value digital frauds',
    summary:
      'Higher retail digital/UPI transaction velocity generates ~59% of reported fraud volume, predominantly lower-ticket card and UPI incidents.',
  },
  {
    id: 'public',
    sector: 'Public Sector Banks',
    shortLabel: 'Public Sector Banks',
    caseShareNumeric: 41,
    caseShareLabel: '~41%',
    valueShareNumeric: 70,
    valueShareLabel: '>70%',
    profileTag: 'Lower-frequency · Higher-value legacy & branch-linked value',
    summary:
      'Account for fewer total cases (~41% complement) yet bear >70% of legacy fraud value due to larger average ticket exposures.',
  },
];

export const DVPD_PRINCIPLES: DvpdPrincipleNote[] = [
  {
    id: 'visual-hierarchy',
    concept: 'Visual Hierarchy',
    appliedTo: 'Top KPI Strip & 65/35 Row-2 Split',
    explanation:
      'Reading order flows from the headline takeaway ("41x jump") to 4 scannable KPIs, then to the primary 65%-wide surge trajectory, followed by secondary diagnostic breakdowns (typology, recovery gap, bank sector split).',
  },
  {
    id: 'data-ink-ratio',
    concept: 'Data-Ink Ratio (Tufte)',
    appliedTo: 'All Charts & KPI Cards',
    explanation:
      'Eliminated decorative icons, heavy card drop-shadows, 3D effects, and redundant legends. Gridlines are whispered (#E2E8F0) horizontal guides only; values are labeled directly on points and bars.',
  },
  {
    id: 'scale-integrity',
    concept: 'Scale Integrity & Lie Factor',
    appliedTo: 'Surge Chart & Typology Bars',
    explanation:
      'Y-axis strictly starts at 0 in both Annual and 2026 Monthly views so magnitude comparisons remain truthful. Pie charts are avoided in favor of an aligned-baseline horizontal bar chart. Interpolated years (2022–2024) are explicitly marked with asterisks and hollow markers.',
  },
  {
    id: 'pre-attentive',
    concept: 'Pre-Attentive Attributes',
    appliedTo: 'Semantic Color Restraint',
    explanation:
      'Over 85% of the canvas uses calm editorial neutrals (#F8FAFC, #FFFFFF, #0F172A, #94A3B8). Alert red (#DC2626) and amber (#D97706) are reserved exclusively for fraud surges, unrecovered loss, and high-severity signals.',
  },
  {
    id: 'focus-context',
    concept: 'Focus + Context',
    appliedTo: 'Golden Hour Gap & Policy Milestones',
    explanation:
      'In the CFCFRMS bar, the ₹8,189 Cr saved is muted in cool grey as context while the ₹14,306 Cr unrecovered gap commands red focus. On the main chart, policy milestones (1930 Helpline, IDPIC, MuleHunter.AI) anchor institutional context directly onto the surge curve.',
  },
  {
    id: 'colorblind-safe',
    concept: 'Colourblind-Safe Palette',
    appliedTo: 'Global Palette & Slope Chart',
    explanation:
      'Avoids red-vs-green encodings entirely. Pairs high-luminance-contrast slate (#0F172A / #94A3B8) with distinct red (#DC2626) or amber (#D97706), reinforced by direct numeric labels, dashed vs. solid markers, and distinct line weights.',
  },
];

export function formatCrore(value: number): string {
  return `₹${value.toLocaleString('en-IN')} Cr`;
}

export function formatLakhs(value: number): string {
  const formatted = Number.isInteger(value) ? value.toFixed(1) : value.toString();
  return `${formatted} Lakh`;
}
