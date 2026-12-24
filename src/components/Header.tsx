import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MainSection } from '../data/knowledge';

interface HeaderProps {
  activeSection: MainSection;
  onNavigate: (section: MainSection) => void;
}

const NAV_ITEMS: { id: MainSection; label: string }[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'agritech', label: 'التقنيات الزراعية' },
  { id: 'protection', label: 'وقاية النبات' },
  { id: 'livestock', label: 'الإنتاج الحيواني' },
  { id: 'consultations', label: 'الاستشارات' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (id: MainSection) => {
    onNavigate(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DED9CE] bg-[#F8F7F2]/92 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-3xl font-bold leading-none text-[#14532D] transition-opacity hover:opacity-85 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F2]"
        >
          نبتة
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-6 text-sm font-medium lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-2 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                  isActive
                    ? 'font-semibold text-[#14532D]'
                    : 'text-[#475349] hover:text-[#161B17]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#14532D] transition-transform duration-200 ease-out origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('calculators')}
            className={`hidden rounded-sm px-5 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 lg:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 ${
              activeSection === 'calculators'
                ? 'bg-[#0F3F22] text-[#F8F7F2]'
                : 'bg-[#14532D] text-[#F8F7F2] hover:-translate-y-0.5 hover:bg-[#104224]'
            }`}
          >
            الحاسبات الزراعية
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DED9CE] text-[#161B17] transition-colors hover:bg-[#EFECE4] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile drawer */}
      {menuOpen && (
        <div className="animate-slide-down border-t border-[#DED9CE] bg-[#F8F7F2] px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="تنقل الجوال">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`border-b border-[#E7E2D8] py-3 text-right text-base transition-colors ${
                    isActive
                      ? 'font-semibold text-[#14532D]'
                      : 'font-medium text-[#161B17]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('calculators')}
              className="mt-3 w-full rounded-sm bg-[#14532D] px-5 py-3 text-sm font-medium text-[#F8F7F2]"
            >
              الحاسبات الزراعية
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
