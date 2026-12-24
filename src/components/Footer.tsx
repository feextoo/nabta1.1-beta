import { MainSection } from '../data/knowledge';

interface FooterProps {
  onNavigate: (section: MainSection, sub?: string) => void;
  onOpenSubscribe: () => void;
}

export function Footer({ onNavigate, onOpenSubscribe }: FooterProps) {
  const go = (section: MainSection, sub?: string) => {
    onNavigate(section, sub);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#DED9CE] bg-[#EFECE4] text-[#2A342C]">
      <div className="mx-auto max-w-[1240px] px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => go('home')}
              className="font-serif text-3xl font-bold text-[#14532D]"
            >
              نبتة
            </button>
            <p className="mt-4 max-w-sm text-sm leading-[1.8] text-[#4B564D]">
              منصة معرفية عربية شاملة للتقنيات الزراعية الحديثة، وقاية النبات،
              الإنتاج الحيواني والداجني والسمكي، الاستشارات الميدانية، والحاسبات
              اليومية.
            </p>
          </div>

          <div className="md:col-span-5">
            <h3 className="text-sm font-semibold text-[#161B17]">أقسام نبتة</h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-[#4B564D]">
              <li>
                <button type="button" onClick={() => go('home')} className="hover:text-[#14532D]">
                  الرئيسية
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('agritech')} className="hover:text-[#14532D]">
                  التقنيات الزراعية
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('protection')} className="hover:text-[#14532D]">
                  وقاية النبات
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('livestock')} className="hover:text-[#14532D]">
                  الإنتاج الحيواني والسمكي
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('consultations', 'request')} className="hover:text-[#14532D]">
                  اطلب استشارة
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('calculators')} className="hover:text-[#14532D]">
                  الحاسبات الزراعية
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#161B17]">النشرة الشهرية</h3>
            <p className="mt-4 text-sm leading-[1.7] text-[#4B564D]">
              توصيات موسمية وأحدث تقارير الزراعة والإنتاج الحيواني.
            </p>
            <button
              type="button"
              onClick={onOpenSubscribe}
              className="mt-4 rounded-sm border border-[#14532D] px-4 py-2 text-sm font-medium text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-[#F8F7F2]"
            >
              اشترك الآن
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6D0C4] pt-6 text-xs text-[#5A655C]">
          <p>© ٢٠٢٦ نبتة. جميع الحقوق محفوظة.</p>
          <p>محتوى إرشادي وميداني متخصص في الزراعة المستدامة.</p>
        </div>
      </div>
    </footer>
  );
}
