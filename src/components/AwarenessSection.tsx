import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AWARENESS_GUIDES, SAFETY_CHECKLIST } from '../data/seedData';
import { AwarenessGuide } from '../types/water';
import { SafeImage } from './SafeImage';

interface AwarenessSectionProps {
  completedChecklistIds: string[];
  onToggleChecklistItem: (id: string) => void;
  onResetChecklist: () => void;
  onOpenReportModal: () => void;
}

export function AwarenessSection({
  completedChecklistIds,
  onToggleChecklistItem,
  onResetChecklist,
  onOpenReportModal,
}: AwarenessSectionProps) {
  const [activeGuide, setActiveGuide] = useState<AwarenessGuide | null>(null);

  const featuredGuides = AWARENESS_GUIDES.slice(0, 3);
  const referenceGuides = AWARENESS_GUIDES.slice(3);

  const completedCount = SAFETY_CHECKLIST.filter((item) => completedChecklistIds.includes(item.id)).length;
  const progressPercent = Math.round((completedCount / SAFETY_CHECKLIST.length) * 100);

  useEffect(() => {
    if (!activeGuide) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGuide(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeGuide]);

  return (
    <section id="awareness" className="pb-20 pt-10 lg:pt-14">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="border-b border-[#DCE3E8] pb-6">
          <p className="text-xs font-medium tracking-wide text-[#0E5A6F]">Educational Resources</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#102029] sm:text-4xl">
            Safe water practices & guidance
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4C5F6A]">
            Plain-language household guides for disinfecting, testing, storing, and protecting
            drinking water—plus an interactive safety checklist you can track at home.
          </p>
        </div>

        {/* 3 Visual Editorial Guides */}
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {featuredGuides.map((guide) => (
            <article
              key={guide.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#DCE3E8] bg-white transition-colors hover:border-[#B6C7D1]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF3F6]">
                <SafeImage
                  src={guide.imageUrl}
                  alt={guide.imageAlt || guide.title}
                  fallbackTitle={guide.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#647782]">
                  {guide.indexLabel}. {guide.category} · {guide.readTime}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-[#102029]">
                  {guide.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4C5F6A]">{guide.summary}</p>
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#0E5A6F] hover:text-[#0A4354]"
                >
                  Read guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* 3 Clean Typographic Reference Guides */}
        <div className="mt-10 grid gap-6 border-y border-[#DCE3E8] py-8 md:grid-cols-3">
          {referenceGuides.map((guide) => (
            <article key={guide.id} className="flex flex-col">
              <p className="font-mono text-xs text-[#647782]">
                {guide.indexLabel}. {guide.category} · {guide.readTime}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#102029]">
                {guide.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#4C5F6A]">{guide.summary}</p>
              <button
                type="button"
                onClick={() => setActiveGuide(guide)}
                className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#0E5A6F] hover:text-[#0A4354]"
              >
                Open reference
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Interactive Checklist + Quick Guideline Table */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="rounded-lg border border-[#DCE3E8] bg-white p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EEF3F6] pb-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#102029]">
                  Household safe water checklist
                </h2>
                <p className="mt-1 text-sm text-[#4C5F6A]">
                  Simple preventive routines saved in your browser.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-medium text-[#0E5A6F] tabular-nums">
                  {completedCount} of {SAFETY_CHECKLIST.length}
                </span>
                <button
                  type="button"
                  onClick={onResetChecklist}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#DCE3E8] px-2.5 text-xs font-medium text-[#4C5F6A] hover:bg-[#F7F9FA] hover:text-[#102029]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>

            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#EEF3F6]" aria-hidden="true">
              <div
                className="h-full rounded-full bg-[#0E5A6F] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <ul className="mt-4 divide-y divide-[#EEF3F6]">
              {SAFETY_CHECKLIST.map((item) => {
                const checked = completedChecklistIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onToggleChecklistItem(item.id)}
                      className="flex w-full items-start gap-3 py-3.5 text-left transition-colors hover:bg-[#F7F9FA]/70"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'border-[#0E5A6F] bg-[#0E5A6F] text-white'
                            : 'border-[#B6C7D1] bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block text-sm font-medium ${
                            checked ? 'text-[#647782] line-through' : 'text-[#102029]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#647782]">
                          {item.category} · {item.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-[#DCE3E8] bg-white p-6">
              <h2 className="font-display text-2xl font-semibold text-[#102029]">
                Quick guideline table
              </h2>
              <p className="mt-1.5 text-sm text-[#4C5F6A]">
                Key reference thresholds for community awareness and basic screening.
              </p>

              <dl className="mt-5 divide-y divide-[#EEF3F6] text-sm">
                <div className="py-3">
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-[#102029]">pH Balance</dt>
                    <dd className="font-mono text-[#0E5A6F] tabular-nums">6.5 – 8.5</dd>
                  </div>
                  <dd className="mt-0.5 text-xs text-[#647782]">
                    Outside range may cause pipe corrosion or mineral scaling.
                  </dd>
                </div>
                <div className="py-3">
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-[#102029]">Free Chlorine</dt>
                    <dd className="font-mono text-[#0E5A6F] tabular-nums">0.2 – 2.0 mg/L</dd>
                  </div>
                  <dd className="mt-0.5 text-xs text-[#647782]">
                    Protects treated water in pipes; recommended max is 4.0 mg/L.
                  </dd>
                </div>
                <div className="py-3">
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-[#102029]">Turbidity / Clarity</dt>
                    <dd className="font-medium text-[#102029]">Clear glass</dd>
                  </div>
                  <dd className="mt-0.5 text-xs text-[#647782]">
                    Persistent haze or grit warrants filtration and boiling before use.
                  </dd>
                </div>
                <div className="py-3">
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-[#102029]">Boiling Duration</dt>
                    <dd className="font-mono text-[#0E5A6F] tabular-nums">1 min rolling</dd>
                  </div>
                  <dd className="mt-0.5 text-xs text-[#647782]">
                    Boil for 3 minutes when living above 2,000 m (6,500 ft).
                  </dd>
                </div>
                <div className="py-3">
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-[#102029]">Backup Storage</dt>
                    <dd className="font-mono text-[#0E5A6F] tabular-nums">Rotate / 6 mo</dd>
                  </div>
                  <dd className="mt-0.5 text-xs text-[#647782]">
                    Store 4 L per person per day in clean sealed food-grade jugs.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-lg border border-[#DCE3E8] bg-[#EEF3F6] p-6">
              <h3 className="font-display text-lg font-semibold text-[#102029]">
                Spotted an unusual change?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4C5F6A]">
                Share odor, discoloration, or low-pressure observations early so neighbors know to
                flush lines or boil drinking water.
              </p>
              <button
                type="button"
                onClick={onOpenReportModal}
                className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#0E5A6F] px-4 py-2 text-sm font-medium text-white hover:bg-[#0A4354]"
              >
                Submit a Report
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Guide Reader Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102029]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveGuide(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#DCE3E8] bg-white shadow-xl">
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-[#EEF3F6] bg-white px-6 py-4">
              <div>
                <p className="text-xs text-[#647782]">
                  {activeGuide.indexLabel}. {activeGuide.category} · {activeGuide.readTime}
                </p>
                <h2 id="guide-modal-title" className="mt-1 font-display text-2xl font-semibold text-[#102029]">
                  {activeGuide.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close guide"
                onClick={() => setActiveGuide(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#4C5F6A] hover:bg-[#EEF3F6] hover:text-[#102029]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeGuide.imageUrl && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EEF3F6]">
                <SafeImage
                  src={activeGuide.imageUrl}
                  alt={activeGuide.imageAlt || activeGuide.title}
                  fallbackTitle={activeGuide.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="space-y-6 p-6">
              {activeGuide.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-display text-lg font-semibold text-[#102029]">
                    {section.heading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.7] text-[#4C5F6A]">{section.body}</p>
                  {section.steps && (
                    <ol className="mt-3 space-y-2 pl-5 text-sm leading-relaxed text-[#2F3E46] list-decimal">
                      {section.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  )}
                </div>
              ))}

              <div className="rounded-md border border-[#DCE3E8] bg-[#F7F9FA] p-4">
                <p className="text-xs font-semibold text-[#102029]">When to escalate to your water utility</p>
                <p className="mt-1 text-sm text-[#4C5F6A]">{activeGuide.callUtilityWhen}</p>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#EEF3F6] pt-4 text-xs text-[#647782] sm:flex-row sm:items-center sm:justify-between">
                <p>{activeGuide.sourceNote}</p>
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-md border border-[#DCE3E8] bg-white px-4 text-xs font-medium text-[#102029] hover:bg-[#EEF3F6]"
                >
                  Close guide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
