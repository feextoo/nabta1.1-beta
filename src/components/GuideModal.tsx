import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, Copy, Minus, Plus, X } from 'lucide-react';
import { GuideItem } from '../data/knowledge';
import { EditorialImage } from './EditorialImage';

interface GuideModalProps {
  guide: GuideItem | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function GuideModal({
  guide,
  isSaved,
  onToggleSave,
  onClose,
}: GuideModalProps) {
  const [fontScale, setFontScale] = useState<'normal' | 'large'>('normal');
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!guide) return;
    setProgress(0);
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [guide, onClose]);

  if (!guide) return null;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    setProgress(maxScroll <= 0 ? 100 : Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#${guide.id}`);
    } catch {
      // Fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#161B17]/60 p-0 backdrop-blur-[2px] md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-scale-in relative flex h-full w-full max-w-[1000px] flex-col overflow-hidden bg-[#F8F7F2] shadow-2xl md:h-[90vh] md:rounded-sm md:border md:border-[#DED9CE]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[3px] w-full bg-[#E5E0D5]">
          <div
            className="h-full bg-[#14532D] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-[#DED9CE] bg-[#F8F7F2] px-5 py-3 md:px-8">
          <div className="flex items-center gap-2 text-xs text-[#525E54] min-w-0">
            <span className="font-semibold text-[#14532D] shrink-0">
              {guide.subLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{guide.badgeText}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setFontScale((prev) => (prev === 'normal' ? 'large' : 'normal'))
              }
              className="inline-flex h-9 items-center gap-1 rounded-sm border border-[#DED9CE] bg-[#FFFFFF] px-2.5 text-xs font-medium text-[#2A352C] hover:border-[#14532D]"
            >
              {fontScale === 'normal' ? (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>تكبير</span>
                </>
              ) : (
                <>
                  <Minus className="h-3.5 w-3.5" />
                  <span>قياسي</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(guide.id)}
              aria-pressed={isSaved}
              className={`inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 text-xs font-medium transition-colors ${
                isSaved
                  ? 'border-[#14532D] bg-[#14532D] text-[#F8F7F2]'
                  : 'border-[#DED9CE] bg-[#FFFFFF] text-[#2A352C] hover:border-[#14532D]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span className="hidden sm:inline">{isSaved ? 'محفوظ' : 'حفظ'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#DED9CE] bg-[#FFFFFF] px-3 text-xs font-medium text-[#2A352C] hover:border-[#14532D]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#14532D]" /> : <Copy className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{copied ? 'تم النسخ' : 'نسخ'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق الدليل"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#DED9CE] bg-[#FFFFFF] text-[#161B17] hover:bg-[#EFECE4]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-5 py-8 md:px-10 md:py-10"
        >
          <div className="mx-auto max-w-[880px]">
            <header className="border-b border-[#DED9CE] pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525E54]">
                <span className="font-semibold text-[#14532D]">{guide.subLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{guide.date}</span>
                <span aria-hidden="true">·</span>
                <span>وقت القراءة: {guide.readTime}</span>
              </div>

              <h2
                id="guide-modal-title"
                className="mt-3 font-serif text-3xl font-bold leading-[1.28] text-[#161B17] md:text-4xl"
              >
                {guide.title}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#445046]">
                {guide.summary}
              </p>

              <p className="mt-4 text-xs text-[#525E54]">
                <span className="font-semibold text-[#161B17]">{guide.author}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{guide.authorRole}</span>
              </p>
            </header>

            {guide.image && (
              <div className="mt-8">
                <EditorialImage
                  src={guide.image}
                  alt={guide.title}
                  aspectClass="aspect-[16/9]"
                  className="w-full border border-[#DED9CE]"
                />
              </div>
            )}

            <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                {guide.body.map((paragraph, i) => (
                  <p
                    key={i}
                    className={`leading-[1.95] text-[#2B352D] ${
                      fontScale === 'large' ? 'text-lg' : 'text-[16px]'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
                <p className="border-t border-[#DED9CE] pt-5 text-xs text-[#5A665C]">
                  <span className="font-semibold text-[#161B17]">المرجع: </span>
                  {guide.source}
                </p>
              </div>

              <aside className="space-y-7 lg:col-span-4 lg:border-r lg:border-[#DED9CE] lg:pr-7">
                <div>
                  <h3 className="border-b border-[#DED9CE] pb-2 text-sm font-semibold text-[#161B17]">
                    النقاط التطبيقية
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-[1.7] text-[#3B463E]">
                    {guide.keyPoints.map((pt, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="pt-0.5 font-mono text-xs font-semibold text-[#14532D] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="border-b border-[#DED9CE] pb-2 text-sm font-semibold text-[#161B17]">
                    المعايير القياسية
                  </h3>
                  <dl className="mt-3 divide-y divide-[#E4DFD4]">
                    {guide.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-3 py-2.5 text-sm"
                      >
                        <dt className="text-[#525E54]">{spec.label}</dt>
                        <dd className="text-left font-medium text-[#161B17] tabular-nums">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
