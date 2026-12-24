import { useMemo, useState } from 'react';
import { ArrowLeft, Bookmark } from 'lucide-react';
import { GuideItem } from '../data/knowledge';
import { EditorialImage } from './EditorialImage';

interface SectionGuidesViewProps {
  kicker: string;
  title: string;
  description: string;
  subTabs: { id: string; label: string }[];
  guides: GuideItem[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenGuide: (guide: GuideItem) => void;
  onOpenConsultation: () => void;
}

export function SectionGuidesView({
  kicker,
  title,
  description,
  subTabs,
  guides,
  savedIds,
  onToggleSave,
  onOpenGuide,
  onOpenConsultation,
}: SectionGuidesViewProps) {
  const [activeSub, setActiveSub] = useState('all');
  const [onlySaved, setOnlySaved] = useState(false);

  const visibleGuides = useMemo(() => {
    return guides.filter((g) => {
      if (activeSub !== 'all' && g.subCategory !== activeSub) return false;
      if (onlySaved && !savedIds.includes(g.id)) return false;
      return true;
    });
  }, [guides, activeSub, onlySaved, savedIds]);

  return (
    <section className="animate-fade-up min-h-[70vh] bg-[#F8F7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-6">
        {/* Header */}
        <div className="flex flex-col gap-5 border-b border-[#DED9CE] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#14532D]">{kicker}</p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-[#161B17] lg:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#4C584F]">
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 rounded-sm border border-[#14532D] px-4 py-2 text-xs font-medium text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-[#F8F7F2] whitespace-nowrap shrink-0"
          >
            اطلب استشارة في هذا القسم
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Sub-category navigation + Saved toggle */}
        <div className="mt-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label={`تصنيفات ${title}`}
            className="flex flex-wrap items-center gap-1 rounded-sm bg-[#EFECE4] p-1"
          >
            {subTabs.map((tab) => {
              const isActive = activeSub === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSub(tab.id)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                      : 'text-[#4C584F] hover:text-[#161B17]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOnlySaved((p) => !p)}
            aria-pressed={onlySaved}
            className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              onlySaved
                ? 'border-[#14532D] bg-[#14532D] text-[#F8F7F2]'
                : 'border-[#DED9CE] bg-[#FFFFFF] text-[#3B463E] hover:border-[#14532D]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            المحفوظات فقط
          </button>
        </div>

        {/* Guide Cards Grid */}
        {visibleGuides.length === 0 ? (
          <div className="mt-12 border border-[#DED9CE] bg-[#FFFFFF] p-12 text-center">
            <p className="font-serif text-2xl font-bold text-[#161B17]">
              لا توجد مواد محفوظة في هذا التصنيف حالياً
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveSub('all');
                setOnlySaved(false);
              }}
              className="mt-4 rounded-sm bg-[#14532D] px-5 py-2 text-sm font-medium text-[#F8F7F2]"
            >
              إعادة عرض جميع الأدلة
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleGuides.map((guide, index) => {
              const saved = savedIds.includes(guide.id);
              return (
                <article
                  key={guide.id}
                  className={`animate-fade-up stagger-${Math.min(index + 1, 6)} group flex flex-col border border-[#DED9CE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#14532D]/50 hover:shadow-md`}
                >
                  {guide.image && (
                    <button
                      type="button"
                      onClick={() => onOpenGuide(guide)}
                      className="w-full text-right"
                    >
                      <EditorialImage
                        src={guide.image}
                        alt={guide.title}
                        aspectClass="aspect-[16/9]"
                        className="w-full border-b border-[#EFECE4]"
                      />
                    </button>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#525E54]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-[#14532D]">
                          {guide.subLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.readTime}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSave(guide.id)}
                        aria-label={saved ? 'إزالة من المحفوظات' : 'حفظ الدليل'}
                        aria-pressed={saved}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-sm transition-colors ${
                          saved
                            ? 'text-[#14532D]'
                            : 'text-[#737F75] hover:bg-[#EFECE4] hover:text-[#161B17]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={saved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-bold leading-[1.35] text-[#161B17]">
                      <button
                        type="button"
                        onClick={() => onOpenGuide(guide)}
                        className="text-right transition-colors group-hover:text-[#14532D]"
                      >
                        {guide.title}
                      </button>
                    </h2>

                    <p className="mt-3 flex-1 text-sm leading-[1.8] text-[#4C584F]">
                      {guide.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#EFECE4] pt-4 text-xs sm:grid-cols-3">
                      {guide.specs.slice(0, 3).map((spec) => (
                        <div key={spec.label}>
                          <p className="text-[#6B776D]">{spec.label}</p>
                          <p className="mt-0.5 font-semibold text-[#161B17] tabular-nums">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#EFECE4] pt-4 text-xs">
                      <span className="text-[#525E54]">{guide.author}</span>
                      <button
                        type="button"
                        onClick={() => onOpenGuide(guide)}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#14532D] hover:underline"
                      >
                        اقرأ الدليل الكامل
                        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
