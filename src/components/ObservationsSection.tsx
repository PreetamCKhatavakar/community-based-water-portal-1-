import { AlertTriangle, CheckCircle2, Download, Eye, Search, Trash2 } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { WARDS, WATER_SOURCES } from '../data/seedData';
import { NewObservationInput } from '../hooks/useWaterStore';
import { ClarityLevel, GuidelineLevel, OdorLevel, WaterObservation, WaterSource } from '../types/water';
import {
  computeOverallAssessment,
  exportObservationsCsv,
  formatRelativeDate,
} from '../utils/waterGuidelines';

interface ObservationsSectionProps {
  observations: WaterObservation[];
  onAddObservation: (input: NewObservationInput) => void;
  onDeleteObservation: (id: string) => void;
}

const CLARITY_OPTIONS: ClarityLevel[] = ['Clear', 'Slightly Cloudy', 'Turbid / Murky'];
const ODOR_OPTIONS: OdorLevel[] = [
  'None',
  'Slight Chlorine',
  'Earthy / Musty',
  'Metallic / Chemical',
  'Rotten Egg',
];

function AssessmentBadgeText({ level }: { level: GuidelineLevel }) {
  const Icon = level === 'Safe Range' ? CheckCircle2 : level === 'Watch Closely' ? Eye : AlertTriangle;
  const colorClass =
    level === 'Safe Range'
      ? 'text-[#166534]'
      : level === 'Watch Closely'
        ? 'text-[#92400E]'
        : 'text-[#991B1B]';

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${colorClass} whitespace-nowrap`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {level}
    </span>
  );
}

export function ObservationsSection({
  observations,
  onAddObservation,
  onDeleteObservation,
}: ObservationsSectionProps) {
  const [ward, setWard] = useState(WARDS[0]);
  const [location, setLocation] = useState('');
  const [source, setSource] = useState<WaterSource>('Municipal Tap');
  const [ph, setPh] = useState(7.2);
  const [chlorine, setChlorine] = useState(0.8);
  const [temperature, setTemperature] = useState(17);
  const [clarity, setClarity] = useState<ClarityLevel>('Clear');
  const [odor, setOdor] = useState<OdorLevel>('None');
  const [notes, setNotes] = useState('');
  const [observerName, setObserverName] = useState('');
  const [formError, setFormError] = useState('');

  const [wardFilter, setWardFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const liveGuidance = useMemo(
    () => computeOverallAssessment({ ph, chlorine, clarity, odor, temperature }),
    [ph, chlorine, clarity, odor, temperature]
  );

  const filteredObservations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return observations
      .filter((o) => (wardFilter === 'All' ? true : o.ward === wardFilter))
      .filter((o) => {
        if (!q) return true;
        return (
          o.location.toLowerCase().includes(q) ||
          o.referenceCode.toLowerCase().includes(q) ||
          o.notes.toLowerCase().includes(q) ||
          o.assessment.toLowerCase().includes(q) ||
          o.source.toLowerCase().includes(q)
        );
      });
  }, [observations, wardFilter, searchQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (location.trim().length < 3) {
      setFormError('Please enter a tap, building, or street location for this observation.');
      return;
    }

    onAddObservation({
      ward,
      location,
      source,
      ph,
      chlorine,
      temperature,
      clarity,
      odor,
      notes,
      observerName,
    });

    setLocation('');
    setNotes('');
    setObserverName('');
    setFormError('');
  };

  // Percentage positions for horizontal guideline bars
  const phPercent = ((ph - 4) / (10 - 4)) * 100;
  const chlorinePercent = (chlorine / 5) * 100;

  const summaryPanelStyles =
    liveGuidance.overall === 'Safe Range'
      ? 'border-[#C5E8D1] bg-[#ECFDF3]'
      : liveGuidance.overall === 'Watch Closely'
        ? 'border-[#F3DFB1] bg-[#FFFBEB]'
        : 'border-[#F3C6C6] bg-[#FEF2F2]';

  return (
    <section id="observations" className="pb-20 pt-10 lg:pt-14">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="border-b border-[#DCE3E8] pb-6">
          <p className="text-xs font-medium tracking-wide text-[#0E5A6F]">Citizen Water Screening</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#102029] sm:text-4xl">
            Water quality observations
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4C5F6A]">
            Record simple home test-strip values, visual clarity, and odor checks. Readings are
            compared live against WHO and EPA household drinking water benchmarks.
          </p>
        </div>

        {/* Two-zone interactive workbench */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Entry Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-lg border border-[#DCE3E8] bg-white p-6 lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-[#EEF3F6] pb-3">
              <h2 className="font-display text-xl font-semibold text-[#102029]">
                Log a new observation
              </h2>
              <button
                type="button"
                onClick={() => {
                  setPh(7.2);
                  setChlorine(0.8);
                  setTemperature(17);
                  setClarity('Clear');
                  setOdor('None');
                  setFormError('');
                }}
                className="text-xs font-medium text-[#0E5A6F] hover:text-[#0A4354]"
              >
                Reset readings
              </button>
            </div>

            {formError && (
              <div role="alert" className="rounded-md border border-[#F3C6C6] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]">
                {formError}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="obs-ward" className="block text-sm font-medium text-[#102029]">
                  Neighborhood ward
                </label>
                <select
                  id="obs-ward"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029]"
                >
                  {WARDS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="obs-source" className="block text-sm font-medium text-[#102029]">
                  Water source
                </label>
                <select
                  id="obs-source"
                  value={source}
                  onChange={(e) => setSource(e.target.value as WaterSource)}
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029]"
                >
                  {WATER_SOURCES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="obs-location" className="block text-sm font-medium text-[#102029]">
                  Sampling location
                </label>
                <input
                  id="obs-location"
                  type="text"
                  required
                  maxLength={120}
                  placeholder="e.g., Library cold fountain or kitchen tap"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (formError) setFormError('');
                  }}
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029] placeholder:text-[#8A9AA3]"
                />
              </div>
              <div>
                <label htmlFor="obs-name" className="block text-sm font-medium text-[#102029]">
                  Observer name (optional)
                </label>
                <input
                  id="obs-name"
                  type="text"
                  maxLength={80}
                  placeholder="Community Volunteer"
                  value={observerName}
                  onChange={(e) => setObserverName(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029] placeholder:text-[#8A9AA3]"
                />
              </div>
            </div>

            {/* Interactive measurement sliders */}
            <div className="space-y-5 border-t border-[#EEF3F6] pt-5">
              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="obs-ph" className="text-sm font-medium text-[#102029]">
                    pH strip reading
                  </label>
                  <span className="font-mono text-sm font-medium text-[#0E5A6F] tabular-nums">
                    {ph.toFixed(1)} pH
                  </span>
                </div>
                <input
                  id="obs-ph"
                  type="range"
                  min="4.0"
                  max="10.0"
                  step="0.1"
                  value={ph}
                  onChange={(e) => setPh(parseFloat(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DCE3E8] accent-[#0E5A6F]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#647782] tabular-nums">
                  <span>4.0 (Acidic)</span>
                  <span>6.5–8.5 Target</span>
                  <span>10.0 (Alkaline)</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="obs-chlorine" className="text-sm font-medium text-[#102029]">
                    Free chlorine residual
                  </label>
                  <span className="font-mono text-sm font-medium text-[#0E5A6F] tabular-nums">
                    {chlorine.toFixed(1)} mg/L
                  </span>
                </div>
                <input
                  id="obs-chlorine"
                  type="range"
                  min="0.0"
                  max="5.0"
                  step="0.1"
                  value={chlorine}
                  onChange={(e) => setChlorine(parseFloat(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DCE3E8] accent-[#0E5A6F]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#647782] tabular-nums">
                  <span>0.0 mg/L</span>
                  <span>0.2–2.0 Typical</span>
                  <span>5.0 mg/L</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="obs-temp" className="text-sm font-medium text-[#102029]">
                    Water temperature
                  </label>
                  <span className="font-mono text-sm font-medium text-[#0E5A6F] tabular-nums">
                    {temperature} °C
                  </span>
                </div>
                <input
                  id="obs-temp"
                  type="range"
                  min="4"
                  max="35"
                  step="1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseInt(e.target.value, 10))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DCE3E8] accent-[#0E5A6F]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#647782] tabular-nums">
                  <span>4 °C</span>
                  <span>8–22 °C Cool</span>
                  <span>35 °C</span>
                </div>
              </div>
            </div>

            {/* Visual Clarity */}
            <div className="space-y-4 border-t border-[#EEF3F6] pt-5">
              <div>
                <span className="block text-sm font-medium text-[#102029]">Visual clarity</span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {CLARITY_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setClarity(option)}
                      className={`min-h-[40px] rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        clarity === option
                          ? 'border-[#0E5A6F] bg-[#E6F0F3] text-[#0E5A6F]'
                          : 'border-[#DCE3E8] bg-white text-[#4C5F6A] hover:bg-[#F7F9FA]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="obs-odor" className="block text-sm font-medium text-[#102029]">
                  Odor check
                </label>
                <select
                  id="obs-odor"
                  value={odor}
                  onChange={(e) => setOdor(e.target.value as OdorLevel)}
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029]"
                >
                  {ODOR_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="obs-notes" className="block text-sm font-medium text-[#102029]">
                  Field notes (optional)
                </label>
                <textarea
                  id="obs-notes"
                  rows={2}
                  maxLength={350}
                  placeholder="Did you flush the cold line first? Any visible particles after 2 minutes?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#DCE3E8] bg-white px-3 py-2 text-sm text-[#102029] placeholder:text-[#8A9AA3]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0E5A6F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A4354]"
            >
              Save Observation to Log
            </button>
          </form>

          {/* Right: Live plain-language guideline comparison */}
          <aside className="space-y-6 lg:col-span-5">
            <div className={`rounded-lg border p-6 ${summaryPanelStyles}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#4C5F6A]">Live Screening Check</span>
                <AssessmentBadgeText level={liveGuidance.overall} />
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#102029]">
                {liveGuidance.overall === 'Safe Range'
                  ? 'Looks within standard limits'
                  : liveGuidance.overall === 'Watch Closely'
                    ? 'Worth a repeat check soon'
                    : 'Precaution recommended'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#2F3E46]">{liveGuidance.summary}</p>
            </div>

            {/* Visual horizontal reference gauges */}
            <div className="rounded-lg border border-[#DCE3E8] bg-white p-6">
              <h3 className="font-sans text-sm font-semibold text-[#102029]">
                Guideline comparison ranges
              </h3>

              <div className="mt-4 space-y-5">
                <div>
                  <div className="flex justify-between text-xs text-[#4C5F6A]">
                    <span>pH Scale</span>
                    <span className="font-mono font-medium text-[#102029] tabular-nums">{ph.toFixed(1)}</span>
                  </div>
                  <div className="relative mt-2 h-2.5 w-full rounded-full bg-[#EEF3F6]">
                    {/* Safe band 6.5 - 8.5 out of 4..10 => 41.7% to 75% */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 rounded-full bg-[#BBE5CB]"
                      style={{ left: '41.67%', width: '33.33%' }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute top-1/2 h-4 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-[#102029]"
                      style={{ left: `${Math.min(100, Math.max(0, phPercent))}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#647782]">
                    Shaded band shows standard 6.5 – 8.5 pH drinking water range.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-[#4C5F6A]">
                    <span>Free Chlorine (mg/L)</span>
                    <span className="font-mono font-medium text-[#102029] tabular-nums">
                      {chlorine.toFixed(1)} mg/L
                    </span>
                  </div>
                  <div className="relative mt-2 h-2.5 w-full rounded-full bg-[#EEF3F6]">
                    {/* Typical band 0.2 - 2.0 out of 0..5 => 4% to 40% */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 rounded-full bg-[#BBE5CB]"
                      style={{ left: '4%', width: '36%' }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute top-1/2 h-4 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-[#102029]"
                      style={{ left: `${Math.min(100, Math.max(0, chlorinePercent))}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#647782]">
                    Shaded band shows typical 0.2 – 2.0 mg/L residual (4.0 mg/L max).
                  </p>
                </div>
              </div>

              <dl className="mt-6 divide-y divide-[#EEF3F6] border-t border-[#EEF3F6] text-xs">
                {liveGuidance.evaluations.map((item) => (
                  <div key={item.label} className="py-3">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="font-medium text-[#102029]">{item.label}</dt>
                      <AssessmentBadgeText level={item.level} />
                    </div>
                    <dd className="mt-1 leading-relaxed text-[#4C5F6A]">{item.guidance}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {/* Logged Observations Table */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#102029]">
                Recorded observations ({filteredObservations.length})
              </h2>
              <p className="mt-1 text-sm text-[#4C5F6A]">
                Historical community readings stored in this browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-52 sm:flex-none">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647782]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search observations"
                  placeholder="Search location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="min-h-[38px] w-full rounded-md border border-[#DCE3E8] bg-white pl-9 pr-3 text-sm text-[#102029] placeholder:text-[#8A9AA3]"
                />
              </div>
              <select
                aria-label="Filter observations by ward"
                value={wardFilter}
                onChange={(e) => setWardFilter(e.target.value)}
                className="min-h-[38px] rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029]"
              >
                <option value="All">All wards</option>
                {WARDS.map((w) => (
                  <option key={w} value={w}>
                    {w.split(' — ')[0]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => exportObservationsCsv(filteredObservations)}
                disabled={filteredObservations.length === 0}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#DCE3E8] bg-white px-3.5 text-sm font-medium text-[#102029] hover:bg-[#EEF3F6] disabled:opacity-50 whitespace-nowrap"
              >
                <Download className="h-4 w-4 text-[#4C5F6A]" aria-hidden="true" />
                Export CSV
              </button>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-lg border border-[#DCE3E8] bg-white">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-[#DCE3E8] bg-[#F7F9FA] text-xs font-medium text-[#4C5F6A]">
                <tr>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3 text-right">pH</th>
                  <th className="px-4 py-3 text-right">Chlorine</th>
                  <th className="px-4 py-3 text-right">Temp</th>
                  <th className="px-4 py-3">Clarity / Odor</th>
                  <th className="px-4 py-3">Assessment</th>
                  <th className="px-4 py-3 text-right">Logged</th>
                  <th className="px-4 py-3 text-right sr-only">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF3F6]">
                {filteredObservations.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-12 text-center text-sm text-[#4C5F6A]">
                      No observations match your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredObservations.map((obs) => (
                    <tr key={obs.id} className="hover:bg-[#F7F9FA]/70">
                      <td className="px-4 py-3.5 align-top">
                        <p className="font-medium text-[#102029]">{obs.location}</p>
                        <p className="mt-0.5 text-xs text-[#647782]">
                          <span className="font-mono tabular-nums">{obs.referenceCode}</span> ·{' '}
                          {obs.ward.split(' — ')[0]}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 align-top text-xs text-[#4C5F6A] whitespace-nowrap">
                        {obs.source}
                      </td>
                      <td className="px-4 py-3.5 text-right align-top font-mono text-xs font-medium text-[#102029] tabular-nums whitespace-nowrap">
                        {obs.ph.toFixed(1)}
                      </td>
                      <td className="px-4 py-3.5 text-right align-top font-mono text-xs text-[#102029] tabular-nums whitespace-nowrap">
                        {obs.chlorine.toFixed(1)} mg/L
                      </td>
                      <td className="px-4 py-3.5 text-right align-top font-mono text-xs text-[#102029] tabular-nums whitespace-nowrap">
                        {obs.temperature} °C
                      </td>
                      <td className="px-4 py-3.5 align-top text-xs text-[#4C5F6A]">
                        <p>{obs.clarity}</p>
                        <p className="text-[#647782]">{obs.odor}</p>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <AssessmentBadgeText level={obs.assessment} />
                      </td>
                      <td className="px-4 py-3.5 text-right align-top text-xs text-[#647782] whitespace-nowrap">
                        {formatRelativeDate(obs.observedAt)}
                      </td>
                      <td className="px-4 py-3.5 text-right align-top">
                        {obs.isUserCreated ? (
                          <button
                            type="button"
                            aria-label={`Delete observation ${obs.referenceCode}`}
                            onClick={() => onDeleteObservation(obs.id)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#647782] hover:bg-[#FEF2F2] hover:text-[#991B1B]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        ) : (
                          <span className="inline-block h-8 w-8" aria-hidden="true" />
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
