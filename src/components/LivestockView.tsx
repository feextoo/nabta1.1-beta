import { useState } from 'react';
import { ArrowLeft, Bookmark } from 'lucide-react';
import { AnimalSub, GuideItem, MEDIA_ASSETS } from '../data/knowledge';
import { EditorialImage } from './EditorialImage';

interface LivestockViewProps {
  guides: GuideItem[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenGuide: (guide: GuideItem) => void;
  onOpenCalculators: () => void;
}

const ANIMAL_TABS: {
  id: AnimalSub;
  label: string;
  headline: string;
  summary: string;
  image: string;
  tableTitle: string;
  rows: { label: string; value: string; note: string }[];
}[] = [
  {
    id: 'ruminants',
    label: 'الإنتاج الحيواني (المجترات)',
    headline: 'الأبقار والأغنام والماعز: السلالات، تركيب العلائق، والرعاية التناسلية',
    summary:
      'برامج تغذية متوازنة مبنية على السيلاج والمادة الجافة، مع خارطة واضحة للتحصينات الدورية ورفع كفاءة الإدرار والتسمين.',
    image: MEDIA_ASSETS.cattle,
    tableTitle: 'مرجع سريع للقطيع والألبان',
    rows: [
      { label: 'أبقار الهولشتاين', value: 'إدرار عالٍ (٢٨–٣٥ لتر/يوم)', note: 'تتطلب تظليلاً وتبريداً جيداً صيفاً.' },
      { label: 'أبقار السيمنتال', value: 'ثنائية الغرض (حليب ولحم)', note: 'أكثر تحملاً للتباين المناخي والعليقة الخشنة.' },
      { label: 'التحصينات الأساسية', value: 'القلاعية · الجدري · التسمم المعوي', note: 'وفق جدول الهيئة البيطرية المحلية.' },
      { label: 'مؤشر الإجهاد (THI)', value: 'عتبة التنبيه فوق ٧٢', note: 'شغّل المراوح ورذاذ التبريد المتقطع.' },
    ],
  },
  {
    id: 'poultry',
    label: 'الإنتاج الداجني (تسمين وبياض)',
    headline: 'إدارة عنابر التسمين والبياض: التهوية، التحصين، وأهم السلالات',
    summary:
      'مقارنة بين اللوجورن والرود آيلاند والسلالات الهجينة التجارية، مع جداول التغذية العمرية ومعايير الأمن الحيوي الصارمة.',
    image: MEDIA_ASSETS.poultry,
    tableTitle: 'السلالات وجدول التحصين الإرشادي',
    rows: [
      { label: 'سلالة اللوجورن', value: 'إنتاج بيض أبيض قياسي', note: 'كفاءة عالية في تحويل العلف إلى بيض.' },
      { label: 'سلالة الرود آيلاند', value: 'ثنائي الغرض / بيض بني', note: 'قوة تحمل ومناعة ممتازة بالتربية الأرضية.' },
      { label: 'الهجن التجارية (تسمين)', value: '٢.٢ كجم خلال ٣٥–٣٨ يوماً', note: 'معامل التحويل المستهدف ١.٥٨ – ١.٦٥.' },
      { label: 'التحصينات الرئيسية', value: 'نيوكاسل · جمبورو · التهاب شعبي', note: 'عبر مياه الشرب أو التقطير أو الرش.' },
    ],
  },
  {
    id: 'aquaculture',
    label: 'الاستزراع السمكي',
    headline: 'أنواع الأحواض وجودة المياه وتغذية البلطي والبوري والقراميط',
    summary:
      'دليل عملي للمقارنة بين الأحواض الترابية والخرسانية والأقفاص وأنظمة التدوير المغلق (RAS)، وضبط الأكسجين والأمونيا وpH.',
    image: MEDIA_ASSETS.aquaculture,
    tableTitle: 'مؤشرات المياه الحرجة والأنواع',
    rows: [
      { label: 'البلطي النيلي', value: '٢٦ – ٢٩ °م · DO > ٥ ملجم/لتر', note: 'أكثر الأنواع انتشاراً وملاءمة للأنظمة المكثفة.' },
      { label: 'البوري والطوبار', value: 'يتحمل ملوحة متوسطة وعالية', note: 'ممتاز للاستزراع متعدد الأنواع بالأحواض.' },
      { label: 'القرموط الإفريقي', value: 'يتحمل أكسجين منخفض نسبياً', note: 'نمو سريع لكنه يحتاج فرز أحجام دوري.' },
      { label: 'الأمونيا السامة (NH3)', value: 'أقل من ٠.٠٥ ملجم/لتر', note: 'تزداد خطورتها مع ارتفاع الحرارة وpH.' },
    ],
  },
];

export function LivestockView({
  guides,
  savedIds,
  onToggleSave,
  onOpenGuide,
  onOpenCalculators,
}: LivestockViewProps) {
  const [activeTab, setActiveTab] = useState<AnimalSub>('ruminants');
  const current = ANIMAL_TABS.find((t) => t.id === activeTab) ?? ANIMAL_TABS[0];
  const tabGuides = guides.filter((g) => g.subCategory === activeTab);

  return (
    <section className="animate-fade-up min-h-[70vh] bg-[#F8F7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="border-b border-[#DED9CE] pb-8">
          <p className="text-xs font-semibold text-[#14532D]">
            الثروة الحيوانية والغذائية
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#161B17] lg:text-4xl">
            الإنتاج الحيواني والداجني والسمكي
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#4C584F]">
            ثلاثة قطاعات إنتاجية كبرى منظمة في تبويبات واضحة لتسهيل الوصول إلى
            برامج التغذية والسلالات والتحصينات وإدارة جودة المياه.
          </p>

          {/* 3 Main Clear Tabs */}
          <div
            role="tablist"
            aria-label="قطاعات الإنتاج الحيواني"
            className="mt-7 inline-flex flex-wrap items-center gap-1 rounded-sm bg-[#EFECE4] p-1"
          >
            {ANIMAL_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-sm px-5 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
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
        </div>

        {/* Active Tab Content */}
        <div key={activeTab} className="animate-fade-up mt-10 space-y-10">
          {/* Split showcase */}
          <div className="grid grid-cols-1 items-stretch gap-8 border border-[#DED9CE] bg-[#FFFFFF] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <EditorialImage
                src={current.image}
                alt={current.headline}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="h-full w-full"
              />
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-8">
              <div>
                <h2 className="font-serif text-2xl font-bold leading-[1.35] text-[#161B17] lg:text-3xl">
                  {current.headline}
                </h2>
                <p className="mt-3 text-sm leading-[1.8] text-[#4C584F]">
                  {current.summary}
                </p>

                <h3 className="mt-6 border-b border-[#DED9CE] pb-2 text-xs font-semibold text-[#14532D]">
                  {current.tableTitle}
                </h3>
                <div className="divide-y divide-[#EFECE4] text-sm">
                  {current.rows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-3"
                    >
                      <span className="font-semibold text-[#161B17] sm:col-span-4">
                        {row.label}
                      </span>
                      <span className="font-medium text-[#14532D] tabular-nums sm:col-span-4">
                        {row.value}
                      </span>
                      <span className="text-xs text-[#5E6A60] sm:col-span-4">
                        {row.note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#EFECE4] pt-5">
                <button
                  type="button"
                  onClick={onOpenCalculators}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#14532D] px-5 py-2.5 text-sm font-medium text-[#F8F7F2] transition-colors hover:bg-[#104224]"
                >
                  افتح حاسبات العلف والكثافة
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Sector Guides */}
          <div>
            <h3 className="border-b border-[#161B17] pb-3 font-serif text-2xl font-bold text-[#161B17]">
              الأدلة التطبيقية في {current.label}
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {tabGuides.map((guide) => {
                const saved = savedIds.includes(guide.id);
                return (
                  <article
                    key={guide.id}
                    className="group flex flex-col justify-between border border-[#DED9CE] bg-[#FFFFFF] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#14532D]/50 hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#525E54]">
                        <span>
                          {guide.date} · {guide.readTime}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleSave(guide.id)}
                          aria-label={saved ? 'إزالة من المحفوظات' : 'حفظ الدليل'}
                          className={saved ? 'text-[#14532D]' : 'text-[#737F75] hover:text-[#161B17]'}
                        >
                          <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      <h4 className="mt-2.5 font-serif text-xl font-bold text-[#161B17] group-hover:text-[#14532D]">
                        <button
                          type="button"
                          onClick={() => onOpenGuide(guide)}
                          className="text-right"
                        >
                          {guide.title}
                        </button>
                      </h4>
                      <p className="mt-2.5 text-sm leading-[1.75] text-[#4C584F]">
                        {guide.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#EFECE4] pt-4 text-xs">
                      <span className="text-[#525E54]">{guide.author}</span>
                      <button
                        type="button"
                        onClick={() => onOpenGuide(guide)}
                        className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline"
                      >
                        اقرأ الدليل
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
