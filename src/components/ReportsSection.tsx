import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Plus,
  Search,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ISSUE_CATEGORIES, WARDS } from '../data/seedData';
import { IssueStatus, WaterReport } from '../types/water';
import { exportReportsCsv, formatRelativeDate } from '../utils/waterGuidelines';

interface ReportsSectionProps {
  reports: WaterReport[];
  confirmedIds: string[];
  onToggleConfirm: (id: string) => void;
  onUpdateStatus: (id: string, status: IssueStatus) => void;
  onDeleteReport: (id: string) => void;
  onOpenReportModal: () => void;
}

const STATUS_TABS: ('All' | IssueStatus)[] = ['All', 'Open', 'Under Review', 'Resolved'];

export function ReportsSection({
  reports,
  confirmedIds,
  onToggleConfirm,
  onUpdateStatus,
  onDeleteReport,
  onOpenReportModal,
}: ReportsSectionProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | IssueStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [wardFilter, setWardFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'confirmations' | 'severity'>('newest');

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const severityRank = { Urgent: 3, Moderate: 2, Low: 1 };

    return reports
      .filter((r) => (statusFilter === 'All' ? true : r.status === statusFilter))
      .filter((r) => (categoryFilter === 'All' ? true : r.category === categoryFilter))
      .filter((r) => (wardFilter === 'All' ? true : r.ward === wardFilter))
      .filter((r) => {
        if (!q) return true;
        return (
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q) ||
          r.referenceCode.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'confirmations') return b.confirmations - a.confirmations;
        if (sortBy === 'severity') return severityRank[b.severity] - severityRank[a.severity];
        return new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime();
      });
  }, [reports, statusFilter, categoryFilter, wardFilter, searchQuery, sortBy]);

  const counts = useMemo(
    () => ({
      All: reports.length,
      Open: reports.filter((r) => r.status === 'Open').length,
      'Under Review': reports.filter((r) => r.status === 'Under Review').length,
      Resolved: reports.filter((r) => r.status === 'Resolved').length,
    }),
    [reports]
  );

  const hasActiveFilters =
    statusFilter !== 'All' || categoryFilter !== 'All' || wardFilter !== 'All' || searchQuery.trim() !== '';

  return (
    <section id="reports" className="pb-20 pt-10 lg:pt-14">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3E8] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#0E5A6F]">Community Issue Ledger</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#102029] sm:text-4xl">
              Drinking water reports
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4C5F6A]">
              Track reported water discoloration, odors, pressure drops, and leaks. Confirm issues
              you have noticed nearby or update statuses as local crews follow up.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => exportReportsCsv(filteredReports)}
              disabled={filteredReports.length === 0}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-[#DCE3E8] bg-white px-4 py-2 text-sm font-medium text-[#102029] transition-colors hover:bg-[#EEF3F6] disabled:opacity-50 whitespace-nowrap"
            >
              <Download className="h-4 w-4 text-[#4C5F6A]" aria-hidden="true" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={onOpenReportModal}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#0E5A6F] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0A4354] whitespace-nowrap"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              New Report
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter reports by status"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EEF3F6] p-1"
          >
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                    active ? 'bg-white text-[#102029] shadow-xs' : 'text-[#4C5F6A] hover:text-[#102029]'
                  }`}
                >
                  {tab} ({counts[tab]})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647782]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search reports"
                placeholder="Search street, code, issue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="min-h-[40px] w-full rounded-md border border-[#DCE3E8] bg-white pl-9 pr-3 text-sm text-[#102029] placeholder:text-[#8A9AA3] focus:border-[#0E5A6F]"
              />
            </div>

            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="min-h-[40px] rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029] focus:border-[#0E5A6F]"
            >
              <option value="All">All categories</option>
              {ISSUE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by ward"
              value={wardFilter}
              onChange={(e) => setWardFilter(e.target.value)}
              className="min-h-[40px] rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029] focus:border-[#0E5A6F]"
            >
              <option value="All">All wards</option>
              {WARDS.map((ward) => (
                <option key={ward} value={ward}>
                  {ward.split(' — ')[0]}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort reports"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'confirmations' | 'severity')}
              className="min-h-[40px] rounded-md border border-[#DCE3E8] bg-white px-3 text-sm text-[#102029] focus:border-[#0E5A6F]"
            >
              <option value="newest">Sort: Newest</option>
              <option value="confirmations">Sort: Most confirmed</option>
              <option value="severity">Sort: Highest severity</option>
            </select>
          </div>
        </div>

        {/* Reports list */}
        <div className="mt-6 rounded-lg border border-[#DCE3E8] bg-white">
          {filteredReports.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="font-display text-xl font-semibold text-[#102029]">No matching reports</p>
              <p className="mt-2 text-sm text-[#4C5F6A]">
                Try clearing a filter or submit a new observation for your neighborhood.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('All');
                    setCategoryFilter('All');
                    setWardFilter('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-[#DCE3E8] bg-[#F7F9FA] px-4 py-2 text-sm font-medium text-[#102029] hover:bg-[#EEF3F6]"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-[#EEF3F6]">
              {filteredReports.map((report) => {
                const isConfirmed = confirmedIds.includes(report.id);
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
                      : 'text-[#0E5A6F]';
                const severityColor =
                  report.severity === 'Urgent'
                    ? 'text-[#991B1B]'
                    : report.severity === 'Moderate'
                      ? 'text-[#92400E]'
                      : 'text-[#4C5F6A]';

                return (
                  <article key={report.id} className="p-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0 flex-1">
                        {/* Unboxed metadata line */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#647782]">
                          <span className="font-mono font-medium text-[#4C5F6A] tabular-nums">
                            {report.referenceCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{report.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className={`font-medium ${severityColor}`}>{report.severity} priority</span>
                          <span aria-hidden="true">·</span>
                          <span>{formatRelativeDate(report.reportedAt)}</span>
                        </div>

                        <h2 className="mt-1.5 font-sans text-lg font-semibold text-[#102029]">
                          {report.title}
                        </h2>
                        <p className="mt-1 text-xs font-medium text-[#4C5F6A]">
                          {report.ward} — {report.location} · {report.source}
                        </p>
                        <p className="mt-2.5 max-w-[70ch] text-sm leading-relaxed text-[#4C5F6A]">
                          {report.description}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#647782]">
                          <span className={`inline-flex items-center gap-1.5 font-medium ${statusColor}`}>
                            <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            {report.status}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Reported by {report.isAnonymous ? 'Anonymous' : report.reporterName}</span>
                        </div>
                      </div>

                      {/* Functional actions */}
                      <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:flex-col lg:items-end">
                        <button
                          type="button"
                          onClick={() => onToggleConfirm(report.id)}
                          className={`inline-flex min-h-[38px] items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                            isConfirmed
                              ? 'border-[#0E5A6F] bg-[#E6F0F3] text-[#0E5A6F]'
                              : 'border-[#DCE3E8] bg-white text-[#102029] hover:bg-[#F7F9FA]'
                          }`}
                        >
                          <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                          {isConfirmed ? 'Confirmed' : 'I noticed this'} ({report.confirmations})
                        </button>

                        <div className="flex items-center gap-2">
                          <label className="sr-only" htmlFor={`status-${report.id}`}>
                            Update status for {report.referenceCode}
                          </label>
                          <select
                            id={`status-${report.id}`}
                            value={report.status}
                            onChange={(e) => onUpdateStatus(report.id, e.target.value as IssueStatus)}
                            className="min-h-[36px] rounded-md border border-[#DCE3E8] bg-[#F7F9FA] px-2.5 text-xs font-medium text-[#102029] focus:border-[#0E5A6F]"
                          >
                            <option value="Open">Open</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Resolved">Resolved</option>
                          </select>

                          {report.isUserCreated && (
                            <button
                              type="button"
                              aria-label={`Delete report ${report.referenceCode}`}
                              onClick={() => onDeleteReport(report.id)}
                              className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-md border border-[#DCE3E8] text-[#647782] hover:border-[#E6B3B3] hover:bg-[#FEF2F2] hover:text-[#991B1B]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
