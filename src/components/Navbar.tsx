import React, { useState } from 'react';
import { Home, FileText, Cpu, Award, Clock, Mail, ArrowUpRight, Menu, X } from 'lucide-react';
import { LimelightNav } from './ui/limelight-nav';

interface NavbarProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: <Home className="w-4 h-4" /> },
  { id: 'vrl-logistics', label: 'Research', icon: <FileText className="w-4 h-4" /> },
  { id: 'projects', label: 'AI', icon: <Cpu className="w-4 h-4" /> },
  { id: 'credentials', label: 'Credentials', icon: <Award className="w-4 h-4" /> },
  { id: 'education', label: 'Timeline', icon: <Clock className="w-4 h-4" /> },
  { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeSection)
  );

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 md:px-8 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden lg:block pointer-events-auto">
          <LimelightNav
            items={NAV_ITEMS.map((item) => ({
              id: item.id,
              icon: item.icon,
              label: item.label,
              onClick: () => scrollTo(item.id),
            }))}
            activeId={activeSection}
            className="bg-[#0B0C0E]/75 backdrop-blur-xl border border-white/15 shadow-lg"
          />
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="lg:hidden pointer-events-auto p-2.5 rounded-xl bg-[#0B0C0E]/80 backdrop-blur-xl border border-white/15 text-[#F5F2EB]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <a
          href="/assets/docs/Kartik_Mathur_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B0C0E]/80 backdrop-blur-xl border border-white/15 text-[#F5F2EB] text-sm font-medium whitespace-nowrap hover:border-white/35 transition-colors"
        >
          <span>Resume</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>

      {open && (
        <div className="lg:hidden pointer-events-auto mt-2 rounded-xl bg-[#0B0C0E]/95 backdrop-blur-xl border border-white/15 p-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#C8C3B8] hover:text-[#F5F2EB] hover:bg-white/5"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
