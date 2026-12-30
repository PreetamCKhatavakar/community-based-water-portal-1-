import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AwarenessSection } from './components/AwarenessSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ObservationsSection } from './components/ObservationsSection';
import { OverviewSection } from './components/OverviewSection';
import { ReportModal } from './components/ReportModal';
import { ReportsSection } from './components/ReportsSection';
import { NewObservationInput, NewReportInput, useWaterStore } from './hooks/useWaterStore';
import { NavSection } from './types/water';

export default function App() {
  const {
    reports,
    observations,
    confirmedIds,
    completedChecklistIds,
    addReport,
    toggleConfirmReport,
    updateReportStatus,
    deleteReport,
    addObservation,
    deleteObservation,
    toggleChecklistItem,
    resetChecklist,
    resetSampleData,
  } = useWaterStore();

  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateReport = (input: NewReportInput) => {
    const created = addReport(input);
    setActiveSection('reports');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setNotice(`Report ${created.referenceCode} saved to the community ledger.`);
  };

  const handleCreateObservation = (input: NewObservationInput) => {
    const created = addObservation(input);
    setNotice(`Observation ${created.referenceCode} logged (${created.assessment}).`);
  };

  const handleResetSample = () => {
    resetSampleData();
    setNotice('Sample community records restored.');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FA] text-[#102029]">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenReportModal={() => setReportModalOpen(true)}
      />

      <main className="flex-1">
        {activeSection === 'overview' && (
          <OverviewSection
            reports={reports}
            observations={observations}
            onNavigate={handleNavigate}
            onOpenReportModal={() => setReportModalOpen(true)}
          />
        )}

        {activeSection === 'reports' && (
          <ReportsSection
            reports={reports}
            confirmedIds={confirmedIds}
            onToggleConfirm={toggleConfirmReport}
            onUpdateStatus={updateReportStatus}
            onDeleteReport={deleteReport}
            onOpenReportModal={() => setReportModalOpen(true)}
          />
        )}

        {activeSection === 'observations' && (
          <ObservationsSection
            observations={observations}
            onAddObservation={handleCreateObservation}
            onDeleteObservation={deleteObservation}
          />
        )}

        {activeSection === 'awareness' && (
          <AwarenessSection
            completedChecklistIds={completedChecklistIds}
            onToggleChecklistItem={toggleChecklistItem}
            onResetChecklist={resetChecklist}
            onOpenReportModal={() => setReportModalOpen(true)}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onResetSampleData={handleResetSample} />

      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        onSubmit={handleCreateReport}
      />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-[#C5E8D1] bg-white px-4 py-3 text-sm text-[#102029] shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
          <span className="flex-1">{notice}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotice(null)}
            className="inline-flex h-7 w-7 items-center justify-center rounded text-[#647782] hover:bg-[#EEF3F6] hover:text-[#102029]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
