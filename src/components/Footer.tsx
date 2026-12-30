import { NavSection } from '../types/water';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onResetSampleData: () => void;
}

export function Footer({ onNavigate, onResetSampleData }: FooterProps) {
  return (
    <footer className="border-t border-[#DCE3E8] bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <p className="font-display text-lg font-semibold text-[#102029]">ClearWell</p>
            <p className="mt-2 text-sm leading-relaxed text-[#4C5F6A]">
              Community Water Quality Reporting and Awareness Portal. Reports, observations, and
              checklist progress entered here are saved locally in your browser. For life-safety or
              urgent utility emergencies, contact your municipal water authority directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#4C5F6A]">
            <button type="button" onClick={() => onNavigate('overview')} className="hover:text-[#102029] whitespace-nowrap">
              Overview
            </button>
            <button type="button" onClick={() => onNavigate('reports')} className="hover:text-[#102029] whitespace-nowrap">
              Reports
            </button>
            <button type="button" onClick={() => onNavigate('observations')} className="hover:text-[#102029] whitespace-nowrap">
              Observations
            </button>
            <button type="button" onClick={() => onNavigate('awareness')} className="hover:text-[#102029] whitespace-nowrap">
              Awareness
            </button>
            <button
              type="button"
              onClick={onResetSampleData}
              className="text-[#647782] underline decoration-[#DCE3E8] underline-offset-4 hover:text-[#102029] whitespace-nowrap"
            >
              Reset sample records
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#EEF3F6] pt-6 text-xs text-[#647782] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ClearWell Civic Water Initiative</p>
          <p>Reference standards summarized from WHO & EPA public drinking water guidelines</p>
        </div>
      </div>
    </footer>
  );
}
