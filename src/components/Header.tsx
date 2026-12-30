import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NavSection } from '../types/water';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenReportModal: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'reports', label: 'Reports' },
  { id: 'observations', label: 'Observations' },
  { id: 'awareness', label: 'Awareness' },
];

export function Header({ activeSection, onNavigate, onOpenReportModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE3E8] bg-[#F7F9FA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
          className="font-display text-xl font-semibold tracking-tight text-[#102029] whitespace-nowrap shrink-0"
        >
          ClearWell
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#0E5A6F]' : 'text-[#4C5F6A] hover:text-[#102029]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[18px] h-[2px] bg-[#0E5A6F]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReportModal}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0E5A6F] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0A4354] whitespace-nowrap shrink-0"
          >
            Report Issue
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE3E8] text-[#102029] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#DCE3E8] bg-white px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium whitespace-nowrap ${
                    isActive ? 'bg-[#E6F0F3] text-[#0E5A6F]' : 'text-[#4C5F6A] hover:bg-[#F7F9FA] hover:text-[#102029]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReportModal();
              }}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0E5A6F] px-4 py-2 text-sm font-medium text-white hover:bg-[#0A4354]"
            >
              Report Issue
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
