import { AlertTriangle, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import heroClearWater from '../assets/images/hero_clear_water_1798637182226.jpg';
import { NavSection, WaterObservation, WaterReport } from '../types/water';
import { formatRelativeDate } from '../utils/waterGuidelines';
import { SafeImage } from './SafeImage';

interface OverviewSectionProps {
  reports: WaterReport[];
  observations: WaterObservation[];
  onNavigate: (section: NavSection) => void;
  onOpenReportModal: () => void;
}

export function OverviewSection({
  reports,
  observations,
  onNavigate,
  onOpenReportModal,
}: OverviewSectionProps) {
  const openCount = reports.filter((r) => r.status === 'Open').length;
  const reviewCount = reports.filter((r) => r.status === 'Under Review').length;
  const resolvedCount = reports.filter((r) => r.status === 'Resolved').length;
  const safePhCount = observations.filter((o) => o.ph >= 6.5 && o.ph <= 8.5).length;

  const recentReports = reports.slice(0, 3);
  const urgentReports = reports.filter((r) => r.severity === 'Urgent' && r.status !== 'Resolved');

  return (
    <section id="overview" className="pb-16 pt-10 lg:pb-20 lg:pt-14">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Hero Split — aligned heights for balanced desktop presence */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#0E5A6F]">
              Neighborhood Drinking Water Ledger
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#102029]">
              Safer water begins with shared community vigilance
            </h1>
            <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.65] text-[#4C5F6A]">
              Report local tap discoloration, odors, leaks, or pressure drops. Record simple home
              strip observations and consult practical safe-water guidance built for every household.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenReportModal}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0E5A6F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A4354] whitespace-nowrap"
              >
                Report a Water Issue
              </button>
              <button
                type="button"
                onClick={() => onNavigate('observations')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#DCE3E8] bg-white px-5 py-2.5 text-sm font-medium text-[#102029] transition-colors hover:bg-[#EEF3F6] whitespace-nowrap"
              >
                Log Observation
                <ArrowRight className="h-4 w-4 text-[#4C5F6A]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col overflow-hidden rounded-lg border border-[#DCE3E8] bg-white">
              <div className="relative flex-1 min-h-[260px] lg:min-h-[380px]">
                <SafeImage
                  src={heroClearWater}
                  alt="Clear drinking water pouring from a stainless steel kitchen tap into a glass pitcher in natural daylight"
                  fallbackTitle="Safe Community Drinking Water"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[#EEF3F6] px-4 py-3 text-xs text-[#647782]">
                Fig. 1 — Routine cold-tap flushing and clear-glass inspection remain the simplest first check for households.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column hairline KPI strip derived directly from stored records */}
        <div className="mt-12 grid grid-cols-2 border-y border-[#DCE3E8] bg-white lg:grid-cols-4">
          <div className="border-b border-r border-[#EEF3F6] p-6 lg:border-b-0">
            <p className="text-xs font-medium text-[#4C5F6A]">Open reports</p>
            <p className="mt-2 font-mono text-3xl font-medium tracking-tight text-[#102029] tabular-nums">
              {openCount}
            </p>
            <p className="mt-1 text-xs text-[#647782] tabular-nums">{reviewCount} under review</p>
          </div>

          <div className="border-b border-[#EEF3F6] p-6 lg:border-b-0 lg:border-r">
            <p className="text-xs font-medium text-[#4C5F6A]">Resolved issues</p>
            <p className="mt-2 font-mono text-3xl font-medium tracking-tight text-[#166534] tabular-nums">
              {resolvedCount}
            </p>
            <p className="mt-1 text-xs text-[#647782]">Marked complete in ledger</p>
          </div>

          <div className="border-r border-[#EEF3F6] p-6">
            <p className="text-xs font-medium text-[#4C5F6A]">Observations logged</p>
            <p className="mt-2 font-mono text-3xl font-medium tracking-tight text-[#102029] tabular-nums">
              {observations.length}
            </p>
            <p className="mt-1 text-xs text-[#647782]">Community strip & clarity checks</p>
          </div>

          <div className="p-6">
            <p className="text-xs font-medium text-[#4C5F6A]">Within safe pH (6.5–8.5)</p>
            <p className="mt-2 font-mono text-3xl font-medium tracking-tight text-[#0E5A6F] tabular-nums">
              {safePhCount}/{observations.length}
            </p>
            <p className="mt-1 text-xs text-[#647782]">Logged field samples</p>
          </div>
        </div>

        {/* Active advisory callout only when an urgent unresolved report exists */}
        {urgentReports.length > 0 && (
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-lg border border-[#F3C6C6] bg-[#FEF2F2] p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#991B1B]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#7F1D1D]">
                  Urgent report active: {urgentReports[0].title}
                </p>
                <p className="mt-0.5 text-sm text-[#991B1B]">
                  {urgentReports[0].ward} · {urgentReports[0].location} · Reported{' '}
                  {formatRelativeDate(urgentReports[0].reportedAt)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-md border border-[#E6B3B3] bg-white px-4 py-2 text-xs font-medium text-[#991B1B] transition-colors hover:bg-[#FEE2E2] whitespace-nowrap"
            >
              Review Report
            </button>
          </div>
        )}

        {/* Secondary editorial summary split */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-[#DCE3E8] pb-3">
              <h2 className="font-display text-2xl font-semibold text-[#102029]">
                Recent citizen reports
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('reports')}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#0E5A6F] hover:text-[#0A4354] whitespace-nowrap"
              >
                View all ({reports.length})
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-[#EEF3F6]">
              {recentReports.map((report) => {
                const StatusIcon =
                  report.status === 'Resolved'
                    ? CheckCircle2
                    : report.status === 'Under Review'
                      ? Clock
                      : AlertTriangle;
                const statusColor =
                  report.status === 'Resolved'
                    ? 'text-[#166534]'
                    : report.status === 'Under Review'
                      ? 'text-[#92400E]'
                      : report.severity === 'Urgent'
                        ? 'text-[#991B1B]'
                        : 'text-[#0E5A6F]';

                return (
                  <article key={report.id} className="py-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#647782]">
                      <span className="font-mono font-medium text-[#4C5F6A] tabular-nums">
                        {report.referenceCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{report.ward.split(' — ')[0]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{report.source}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatRelativeDate(report.reportedAt)}</span>
                    </div>
                    <h3 className="mt-1.5 font-sans text-base font-semibold text-[#102029]">
                      {report.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#4C5F6A]">
                      {report.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium">
                      <span className={`inline-flex items-center gap-1.5 ${statusColor}`}>
                        <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {report.status}
                      </span>
                      <span className="text-[#647782] tabular-nums">
                        {report.confirmations} neighbor{report.confirmations === 1 ? '' : 's'} confirmed
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-[#DCE3E8] bg-white p-6">
              <h2 className="font-display text-2xl font-semibold text-[#102029]">
                At-a-glance safe water checks
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4C5F6A]">
                Everyday screening benchmarks adapted from WHO and EPA drinking water guidelines.
              </p>

              <dl className="mt-5 divide-y divide-[#EEF3F6] text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#4C5F6A]">pH level</dt>
                  <dd className="font-mono font-medium text-[#102029] tabular-nums">6.5 – 8.5</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#4C5F6A]">Free chlorine</dt>
                  <dd className="font-mono font-medium text-[#102029] tabular-nums">0.2 – 2.0 mg/L</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#4C5F6A]">Visual clarity</dt>
                  <dd className="font-medium text-[#102029]">Clear, no settling grit</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#4C5F6A]">Rolling boil time</dt>
                  <dd className="font-mono font-medium text-[#102029] tabular-nums">1 min (3 min high alt.)</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#4C5F6A]">Emergency reserve</dt>
                  <dd className="font-mono font-medium text-[#102029] tabular-nums">4 L / person / day</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onNavigate('awareness')}
                className="mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-md border border-[#DCE3E8] bg-[#F7F9FA] px-4 py-2 text-sm font-medium text-[#102029] transition-colors hover:bg-[#EEF3F6]"
              >
                Explore Safe Water Guides
                <ArrowRight className="h-4 w-4 text-[#4C5F6A]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
