import { useEffect } from 'react';
import { DVPD_PRINCIPLES } from '../data/fraudData';

interface DvpdDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const PALETTE_SWATCHES = [
  { hex: '#F8FAFC', label: 'Canvas', role: 'Editorial paper ground' },
  { hex: '#FFFFFF', label: 'Surface', role: 'Crisp chart containers' },
  { hex: '#0F172A', label: 'Primary Ink', role: 'Headlines & primary values' },
  { hex: '#94A3B8', label: 'Context Muted', role: 'Saved funds & axis guides' },
  { hex: '#DC2626', label: 'Alert Red', role: 'Fraud surge & unrecovered gap' },
  { hex: '#D97706', label: 'Alert Amber', role: 'Policy milestones & PSU slope' },
];

export function DvpdDrawer({ isOpen, onClose }: DvpdDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dvpd-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close DVPD Design Notes"
        onClick={onClose}
        className="fixed inset-0 cursor-default bg-[#0F172A]/35 transition-opacity"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#CBD5E1] bg-[#FFFFFF] shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5">
          <div>
            <span className="text-[10.5px] font-semibold tracking-[0.08em] text-[#DC2626] uppercase">
              Presentation Aid
            </span>
            <h2
              id="dvpd-drawer-title"
              className="mt-1 font-serif text-xl font-bold text-[#0F172A]"
            >
              DVPD Design Notes &amp; Rationale
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              How editorial data visualization principles govern every chart on
              screen.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#0F172A] hover:border-[#0F172A] hover:bg-[#FFFFFF]"
          >
            Close (Esc)
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Palette Discipline Summary */}
          <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <h3 className="text-[11px] font-bold tracking-wider text-[#475569] uppercase">
              Editorial Color Restraint (No Cyberpunk Clutter)
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {PALETTE_SWATCHES.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="flex items-center gap-2 rounded border border-[#E2E8F0] bg-[#FFFFFF] p-2"
                >
                  <span
                    className="h-5 w-5 shrink-0 rounded-sm border border-[#CBD5E1]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-[#0F172A]">
                      {swatch.label}
                    </p>
                    <p className="font-mono text-[10px] text-[#64748B]">
                      {swatch.hex}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6 Core DVPD Principles */}
          <div className="space-y-3.5">
            {DVPD_PRINCIPLES.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    {idx + 1}. {item.concept}
                  </h3>
                  <span className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[10.5px] font-medium text-[#475569]">
                    {item.appliedTo}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3.5 text-[11px] text-[#64748B]">
          Tip: Toggle between <strong className="text-[#0F172A]">Annual</strong>{' '}
          and <strong className="text-[#0F172A]">2026 Monthly Pulse</strong>{' '}
          while presenting to demonstrate consistent zero-baseline scaling.
        </div>
      </aside>
    </div>
  );
}
