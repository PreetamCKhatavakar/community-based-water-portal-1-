import { X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { ISSUE_CATEGORIES, WARDS, WATER_SOURCES } from '../data/seedData';
import { NewReportInput } from '../hooks/useWaterStore';
import { IssueCategory, IssueSeverity, WaterSource } from '../types/water';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (input: NewReportInput) => void;
}

export function ReportModal({ isOpen, onClose, onSubmit }: ReportModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<IssueCategory>('Discoloration');
  const [severity, setSeverity] = useState<IssueSeverity>('Moderate');
  const [source, setSource] = useState<WaterSource>('Municipal Tap');
  const [ward, setWard] = useState(WARDS[0]);
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5) {
      setError('Please enter a short descriptive headline (at least 5 characters).');
      return;
    }
    if (location.trim().length < 3) {
      setError('Please provide a street, landmark, or building location.');
      return;
    }
    if (description.trim().length < 10) {
      setError('Please describe what you observed in a sentence or two.');
      return;
    }

    onSubmit({
      title,
      category,
      severity,
      source,
      ward,
      location,
      description,
      reporterName,
      isAnonymous,
    });

    setTitle('');
    setLocation('');
    setDescription('');
    setReporterName('');
    setIsAnonymous(false);
    setSeverity('Moderate');
    setCategory('Discoloration');
    setSource('Municipal Tap');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102029]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#DCE3E8] bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-[#EEF3F6] bg-white px-6 py-4">
          <div>
            <h2 id="report-modal-title" className="font-display text-2xl font-semibold text-[#102029]">
              Report a Drinking Water Issue
            </h2>
            <p className="mt-0.5 text-xs text-[#647782]">
              Saved to the community ledger on this browser so neighbors can track and confirm it.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close report form"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#4C5F6A] hover:bg-[#EEF3F6] hover:text-[#102029]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div role="alert" className="rounded-md border border-[#F3C6C6] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="report-title" className="block text-sm font-medium text-[#102029]">
              Issue headline
            </label>
            <input
              id="report-title"
              type="text"
              required
              maxLength={120}
              placeholder="e.g., Brownish tap water on 3rd Avenue after morning shutoff"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              className="mt-1.5 w-full rounded-md border border-[#DCE3E8] bg-white px-3.5 py-2.5 text-sm text-[#102029] placeholder:text-[#8A9AA3] focus:border-[#0E5A6F]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="report-category" className="block text-sm font-medium text-[#102029]">
                Category
              </label>
              <select
                id="report-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as IssueCategory)}
                className="mt-1.5 w-full rounded-md border border-[#DCE3E8] bg-white px-3.5 py-2.5 text-sm text-[#102029] focus:border-[#0E5A6F]"
              >
                {ISSUE_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="report-source" className="block text-sm font-medium text-[#102029]">
                Water source
              </label>
              <select
                id="report-source"
                value={source}
                onChange={(e) => setSource(e.target.value as WaterSource)}
                className="mt-1.5 w-full rounded-md border border-[#DCE3E8] bg-white px-3.5 py-2.5 text-sm text-[#102029] focus:border-[#0E5A6F]"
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
              <label htmlFor="report-ward" className="block text-sm font-medium text-[#102029]">
                Neighborhood ward
              </label>
              <select
                id="report-ward"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#DCE3E8] bg-white px-3.5 py-2.5 text-sm text-[#102029] focus:border-[#0E5A6F]"
              >
                {WARDS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="report-location" className="block text-sm font-medium text-[#102029]">
                Street or landmark
              </label>
              <input
                id="report-location"
                type="text"
                required
                maxLength={120}
                placeholder="e.g., Near Cedar Park fountain"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (error) setError('');
                }}
                className="mt-1.5 w-full rounded-md border border-[#DCE3E8] bg-white px-3.5 py-2.5 text-sm text-[#102029] placeholder:text-[#8A9AA3] focus:border-[#0E5A6F]"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-[#102029]">Severity level</span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {(['Low', 'Moderate', 'Urgent'] as IssueSeverity[]).map((level) => {
                const isActive = severity === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSeverity(level)}
                    className={`min-h-[42px] rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? level === 'Urgent'
                          ? 'border-[#991B1B] bg-[#FEF2F2] text-[#991B1B]'
                          : level === 'Moderate'
                            ? 'border-[#92400E] bg-[#FFFBEB] text-[#92400E]'
                            : 'border-[#0E5A6F] bg-[#E6F0F3] text-[#0E5A6F]'
                        : 'border-[#DCE3E8] bg-white text-[#4C5F6A] hover:bg-[#F7F9FA]'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="report-description" className="block text-sm font-medium text-[#102029]">
              What did you observe?
            </label>
            <textarea
              id="report-description"
              rows={3}
              required
              maxLength={600}
              placeholder="Include when you first noticed it, whether neighbors are affected, and if boiling or flushing helped."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (error) setError('');
              }}
              className="mt-1.5 w-full rounded-md border border-[#DCE3E8] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#102029] placeholder:text-[#8A9AA3] focus:border-[#0E5A6F]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <div>
              <label htmlFor="report-name" className="block text-sm font-medium text-[#102029]">
                Your name (optional)
              </label>
              <input
                id="report-name"
                type="text"
                maxLength={80}
                disabled={isAnonymous}
                placeholder={isAnonymous ? 'Submitted anonymously' : 'Community member'}
                value={isAnonymous ? '' : reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#DCE3E8] bg-white px-3.5 py-2.5 text-sm text-[#102029] placeholder:text-[#8A9AA3] disabled:bg-[#EEF3F6] disabled:text-[#647782]"
              />
            </div>

            <label className="flex min-h-[42px] cursor-pointer items-center gap-2.5 text-sm text-[#4C5F6A]">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="h-4 w-4 rounded border-[#DCE3E8] accent-[#0E5A6F]"
              />
              Submit anonymously
            </label>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-[#EEF3F6] pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#DCE3E8] bg-white px-5 py-2 text-sm font-medium text-[#4C5F6A] hover:bg-[#F7F9FA] hover:text-[#102029]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#0E5A6F] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0A4354]"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
