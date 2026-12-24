import { useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import {
  GUIDE_ITEMS,
  GuideItem,
  MainSection,
  MEDIA_ASSETS,
  QAItem,
  SEASONAL_TIPS,
} from '../data/knowledge';
import { EditorialImage } from './EditorialImage';

interface HomeViewProps {
  qaList: QAItem[];
  onNavigate: (section: MainSection, sub?: string) => void;
  onOpenGuide: (guide: GuideItem) => void;
}

export function HomeView({ qaList, onNavigate, onOpenGuide }: HomeViewProps) {
  const [query, setQuery] = useState('');
  const [season, setSeason] = useState<keyof typeof SEASONAL_TIPS>('winter');

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { guides: [], qa: [] };
    return {
      guides: GUIDE_ITEMS.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q) ||
          g.subLabel.toLowerCase().includes(q)
      ).slice(0, 5),
      qa: qaList
        .filter(
          (item) =>
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        )
        .slice(0, 3),
    };
  }, [query, qaList]);

  const hasQuery = query.trim().length > 0;
  const totalResults = searchResults.guides.length + searchResults.qa.length;

  const todayGuides = [
    GUIDE_ITEMS.find((g) => g.id === 'at-drone-iot-sensors'),
    GUIDE_ITEMS.find((g) => g.id === 'pp-fungal-bacterial-viral'),
    GUIDE_ITEMS.find((g) => g.id === 'an-aqua-ponds-water'),
  ].filter((g): g is GuideItem => Boolean(g));

  const currentSeasonTip = SEASONAL_TIPS[season];

  const sectionCards: {
    id: MainSection;
    num: string;
    title: string;
    desc: string;
    action: string;
    image: string;
  }[] = [
    {
      id: 'agritech',
      num: '01',
      title: 'التقنيات الزراعية الحديثة',
      desc: 'الهيدروبونيك والأكوابونيك، الحساسات والدرونز، الصوب الذكية، وتكنولوجيا الري والتسميد.',
      action: 'استكشف التقنيات',
      image: MEDIA_ASSETS.hydroponics,
    },
    {
      id: 'protection',
      num: '02',
      title: 'وقاية النبات ومكافحة الآفات',
      desc: 'دليل الأمراض الفطرية والبكتيرية والفيروسية، الآفات الحشرية، المكافحة المتكاملة، وفترات الأمان PHI.',
      action: 'دليل التشخيص',
      image: MEDIA_ASSETS.inspection,
    },
    {
      id: 'livestock',
      num: '03',
      title: 'الإنتاج الحيواني والداجني والسمكي',
      desc: 'السلالات والتغذية والتحصينات للمجترات، عنابر الدواجن، وأحواض الاستزراع السمكي وجودة المياه.',
      action: 'تصفح القطاعات',
      image: MEDIA_ASSETS.cattle,
    },
  ];

  return (
    <div className="animate-fade-up">
      {/* Hero with Smart Search Bar */}
      <section className="border-b border-[#DED9CE] bg-[#F8F7F2] pb-14 pt-10 lg:pb-20 lg:pt-14">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Right column in RTL: Headline + Smart Search */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#525E54]">
                <span className="font-semibold text-[#14532D]">نبتة</span>
                <span aria-hidden="true">·</span>
                <span>موسوعة الزراعة المستدامة والإنتاج الغذائي</span>
              </div>

              <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.2] text-[#161B17]">
                معرفة زراعية تطبيقية لحقلك، عنابرك، وأحواضك
              </h1>

              <p className="mt-4 max-w-xl text-base leading-[1.85] text-[#424E45]">
                مرجع موثوق يجمع التقنيات الحديثة ووقاية النبات والإنتاج الحيواني
                والداجني والسمكي مع استشارات ميدانية وحاسبات يومية دقيقة.
              </p>

              {/* Smart Search Bar */}
              <div className="relative mt-8 max-w-xl">
                <div className="relative flex items-center">
                  <Search
                    className="pointer-events-none absolute right-4 h-5 w-5 text-[#14532D]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="ابحث عن محصول، آفة، مرض حيواني، أو تقنية..."
                    aria-label="بحث ذكي في موقع نبتة"
                    className="w-full rounded-sm border border-[#C9C2B4] bg-[#FFFFFF] py-3.5 pl-10 pr-12 text-sm text-[#161B17] shadow-xs transition-all duration-200 placeholder:text-[#737F75] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#14532D]/10"
                  />
                  {hasQuery && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="مسح البحث"
                      className="absolute left-3.5 text-[#647066] hover:text-[#161B17]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Live Search Dropdown */}
                {hasQuery && (
                  <div className="animate-slide-down absolute inset-x-0 top-full z-30 mt-2 max-h-[380px] overflow-y-auto rounded-sm border border-[#DED9CE] bg-[#FFFFFF] p-4 shadow-xl">
                    {totalResults === 0 ? (
                      <p className="py-4 text-center text-sm text-[#525E54]">
                        لا توجد نتائج مطابقة لعبارة «{query}». جرّب كلمات مثل: هيدروبونيك،
                        بلطي، تحصين، أمونيا.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {searchResults.guides.length > 0 && (
                          <div>
                            <p className="mb-2 text-xs font-semibold text-[#14532D]">
                              الأدلة والمقالات
                            </p>
                            <ul className="divide-y divide-[#EFECE4]">
                              {searchResults.guides.map((g) => (
                                <li key={g.id}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setQuery('');
                                      onOpenGuide(g);
                                    }}
                                    className="flex w-full items-start justify-between gap-3 py-2.5 text-right transition-colors hover:text-[#14532D]"
                                  >
                                    <div>
                                      <p className="text-sm font-semibold text-[#161B17]">
                                        {g.title}
                                      </p>
                                      <p className="mt-0.5 text-xs text-[#647066]">
                                        {g.subLabel}
                                      </p>
                                    </div>
                                    <ArrowLeft className="mt-1 h-4 w-4 shrink-0 text-[#14532D]" />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {searchResults.qa.length > 0 && (
                          <div>
                            <p className="mb-2 text-xs font-semibold text-[#14532D]">
                              من أسئلة المهندسين
                            </p>
                            <ul className="divide-y divide-[#EFECE4]">
                              {searchResults.qa.map((item) => (
                                <li key={item.id}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setQuery('');
                                      onNavigate('consultations', 'qa');
                                    }}
                                    className="block w-full py-2.5 text-right transition-colors hover:text-[#14532D]"
                                  >
                                    <p className="text-sm font-medium text-[#161B17]">
                                      {item.question}
                                    </p>
                                    <p className="mt-0.5 text-xs text-[#647066]">
                                      {item.category} · أجاب عليها {item.engineer}
                                    </p>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Quick search shortcuts */}
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#5E6A60]">
                  <span>بحث سريع:</span>
                  {['هيدروبونيك', 'البياض', 'بلطي', 'تحصين'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="border-b border-transparent transition-colors hover:border-[#14532D] hover:text-[#14532D]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direct Consultation & Calculator CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('consultations', 'request')}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#14532D] px-6 py-2.5 text-sm font-medium text-[#F8F7F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#104224] whitespace-nowrap shrink-0"
                >
                  اطلب استشارة الآن
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('calculators')}
                  className="border-b border-[#8F9A91] py-1 text-sm font-medium text-[#1E2620] transition-colors hover:border-[#14532D] hover:text-[#14532D] whitespace-nowrap shrink-0"
                >
                  افتح الحاسبات الزراعية
                </button>
              </div>
            </div>

            {/* Left column in RTL: Framed editorial image */}
            <div className="lg:col-span-5">
              <div className="group h-full overflow-hidden border border-[#DED9CE] bg-[#EFECE4]">
                <EditorialImage
                  src={MEDIA_ASSETS.complex}
                  alt="مجمع زراعي مستدام يجمع الصوب الحديثة وأحواض الاستزراع السمكي"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 3 Knowledge Pillars Grid */}
      <section className="border-b border-[#DED9CE] bg-[#F8F7F2] py-16">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-[#14532D]">خريطة الموقع</p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#161B17]">
                تصفح القطاعات الرئيسية
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('consultations', 'feasibility')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:underline"
            >
              تصفح دراسات الجدوى المبسطة
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {sectionCards.map((card, i) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className={`animate-fade-up stagger-${i + 1} group flex flex-col overflow-hidden border border-[#DED9CE] bg-[#FFFFFF] text-right transition-all duration-300 hover:-translate-y-1 hover:border-[#14532D]/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]`}
              >
                <EditorialImage
                  src={card.image}
                  alt={card.title}
                  aspectClass="aspect-[4/3]"
                  className="w-full border-b border-[#EFECE4]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                    {card.num}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#161B17] transition-colors group-hover:text-[#14532D]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-[1.75] text-[#4C584F]">
                    {card.desc}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#14532D]">
                    {card.action}
                    <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Summary: Today's Top Guides + Popular Q&A + Seasonal Tool */}
      <section className="bg-[#EFECE4]/55 py-16">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Today's Top Articles */}
            <div className="lg:col-span-5">
              <div className="border-b border-[#161B17] pb-3">
                <h2 className="font-serif text-2xl font-bold text-[#161B17]">
                  أهم مقالات اليوم
                </h2>
              </div>
              <div className="divide-y divide-[#D7D1C5]">
                {todayGuides.map((g, i) => (
                  <article key={g.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => onOpenGuide(g)}
                      className="group block w-full text-right"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#525E54]">
                        <span className="font-mono font-medium text-[#14532D]">
                          0{i + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{g.subLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{g.readTime}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl font-bold leading-[1.35] text-[#161B17] transition-colors group-hover:text-[#14532D]">
                        {g.title}
                      </h3>
                    </button>
                  </article>
                ))}
              </div>
            </div>

            {/* Popular Q&A Preview */}
            <div className="lg:col-span-4">
              <div className="flex items-baseline justify-between border-b border-[#161B17] pb-3">
                <h2 className="font-serif text-2xl font-bold text-[#161B17]">
                  سؤال وجواب شائع
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('consultations', 'qa')}
                  className="text-xs font-medium text-[#14532D] hover:underline"
                >
                  كل الأسئلة
                </button>
              </div>
              <div className="mt-5 space-y-5">
                {qaList.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    className="border border-[#DED9CE] bg-[#FFFFFF] p-5 transition-colors hover:border-[#9CA89E]"
                  >
                    <p className="text-xs font-medium text-[#14532D]">
                      {item.category} · أجاب عليها {item.engineer}
                    </p>
                    <h3 className="mt-2 text-sm font-semibold leading-[1.6] text-[#161B17]">
                      {item.question}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-[1.75] text-[#4C584F]">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Seasonal Advisor Widget */}
            <div className="lg:col-span-3">
              <div className="flex flex-col border border-[#DED9CE] bg-[#FFFFFF] p-5">
                <p className="text-xs font-semibold text-[#14532D]">
                  النصيحة الموسمية
                </p>
                <div className="mt-3 grid grid-cols-4 gap-1 rounded-sm bg-[#EFECE4] p-1">
                  {(['winter', 'spring', 'summer', 'autumn'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeason(s)}
                      className={`rounded-sm py-1.5 text-[11px] font-medium transition-colors ${
                        season === s
                          ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                          : 'text-[#525E54] hover:text-[#161B17]'
                      }`}
                    >
                      {SEASONAL_TIPS[s].label}
                    </button>
                  ))}
                </div>

                <div className="mt-5 space-y-4 text-xs leading-[1.75] text-[#3B463E]">
                  <div>
                    <p className="font-semibold text-[#161B17]">
                      الري والتسميد ({currentSeasonTip.months})
                    </p>
                    <p className="mt-1">{currentSeasonTip.irrigation}</p>
                  </div>
                  <div className="border-t border-[#EFECE4] pt-3">
                    <p className="font-semibold text-[#161B17]">توصيات المحاصيل</p>
                    <p className="mt-1">{currentSeasonTip.crops}</p>
                  </div>
                  <div className="border-t border-[#EFECE4] pt-3">
                    <p className="font-semibold text-[#161B17]">
                      المواشي والدواجن والأسماك
                    </p>
                    <p className="mt-1">{currentSeasonTip.health}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
