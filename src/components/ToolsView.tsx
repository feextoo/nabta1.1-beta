import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';

type ToolId =
  | 'seeds'
  | 'mixing'
  | 'fish'
  | 'poultry'
  | 'irrigation'
  | 'livestock';

const TOOLS: { id: ToolId; label: string }[] = [
  { id: 'seeds', label: 'التقاوي والشتلات' },
  { id: 'mixing', label: 'المحاليل والمبيدات' },
  { id: 'fish', label: 'الاستزراع السمكي' },
  { id: 'poultry', label: 'الدواجن (FCR)' },
  { id: 'irrigation', label: 'الري والمياه' },
  { id: 'livestock', label: 'تغذية المواشي' },
];

export function ToolsView() {
  const [tool, setTool] = useState<ToolId>('seeds');

  // 1. Seeds & Seedlings
  const [plotAreaM2, setPlotAreaM2] = useState(4200);
  const [rowSpacingCm, setRowSpacingCm] = useState(100);
  const [plantSpacingCm, setPlantSpacingCm] = useState(40);
  const [extraPercent, setExtraPercent] = useState(10);

  // 2. Nutrient / Pesticide Mixing
  const [tankLiters, setTankLiters] = useState(200);
  const [dosePer100L, setDosePer100L] = useState(150);
  const [doseUnit, setDoseUnit] = useState<'ml' | 'g'>('ml');
  const [numTanks, setNumTanks] = useState(2);

  // 3. Aquaculture
  const [pondArea, setPondArea] = useState(200);
  const [pondDepth, setPondDepth] = useState(1.5);
  const [fishSystem, setFishSystem] = useState<'earth' | 'concrete' | 'biofloc' | 'ras'>('biofloc');
  const [fishGrams, setFishGrams] = useState(250);

  // 4. Poultry
  const [birdsStart, setBirdsStart] = useState(5000);
  const [birdsMortality, setBirdsMortality] = useState(140);
  const [avgWeight, setAvgWeight] = useState(2.25);
  const [totalFeed, setTotalFeed] = useState(17750);
  const [cycleDays, setCycleDays] = useState(36);

  // 5. Irrigation
  const [irrArea, setIrrArea] = useState(5);
  const [irrCrop, setIrrCrop] = useState<'veg' | 'fruit' | 'wheat' | 'alfalfa'>('veg');
  const [irrSeason, setIrrSeason] = useState<'summer' | 'winter' | 'spring'>('summer');

  // 6. Livestock
  const [herdCount, setHerdCount] = useState(25);
  const [cowWeight, setCowWeight] = useState(580);
  const [herdPurpose, setHerdPurpose] = useState<'dairy' | 'beef'>('dairy');

  const seedsRes = useMemo(() => {
    const areaPerPlant = Math.max(0.01, (rowSpacingCm / 100) * (plantSpacingCm / 100));
    const basePlants = plotAreaM2 / areaPerPlant;
    const totalPlants = Math.ceil(basePlants * (1 + extraPercent / 100));
    const trays104 = Math.ceil(totalPlants / 104);
    return {
      basePlants: Math.round(basePlants),
      totalPlants,
      trays104,
      densityM2: (1 / areaPerPlant).toFixed(1),
    };
  }, [plotAreaM2, rowSpacingCm, plantSpacingCm, extraPercent]);

  const mixingRes = useMemo(() => {
    const perTank = (tankLiters / 100) * dosePer100L;
    const total = perTank * numTanks;
    const totalWater = tankLiters * numTanks;
    return {
      perTank: Math.round(perTank * 10) / 10,
      total: Math.round(total * 10) / 10,
      totalLitersOrKg: (total / 1000).toFixed(2),
      totalWater,
      unitLabel: doseUnit === 'ml' ? 'مل' : 'جم',
      bigUnitLabel: doseUnit === 'ml' ? 'لتر' : 'كجم',
    };
  }, [tankLiters, dosePer100L, doseUnit, numTanks]);

  const fishRes = useMemo(() => {
    const vol = Math.max(1, pondArea * pondDepth);
    const density = { earth: 4, concrete: 15, biofloc: 40, ras: 70 }[fishSystem];
    const count = Math.round(vol * density);
    const biomass = (count * fishGrams) / 1000;
    const dailyFeed = biomass * 0.03;
    return {
      vol: Math.round(vol),
      count,
      biomass: Math.round(biomass),
      dailyFeed: dailyFeed.toFixed(1),
      hp: Math.max(0.5, Number((vol / 85).toFixed(1))),
    };
  }, [pondArea, pondDepth, fishSystem, fishGrams]);

  const poultryRes = useMemo(() => {
    const alive = Math.max(1, birdsStart - birdsMortality);
    const biomass = alive * avgWeight;
    const fcr = biomass > 0 ? totalFeed / biomass : 0;
    const livability = birdsStart > 0 ? (alive / birdsStart) * 100 : 0;
    const epef =
      fcr > 0 && cycleDays > 0 ? (livability * avgWeight * 100) / (fcr * cycleDays) : 0;
    const feedPerBird = totalFeed / alive;
    return {
      alive,
      fcr: fcr.toFixed(2),
      livability: livability.toFixed(1),
      epef: Math.round(epef),
      feedPerBird: feedPerBird.toFixed(2),
      grade: fcr <= 1.62 ? 'ممتاز' : fcr <= 1.72 ? 'جيد جداً' : fcr <= 1.85 ? 'مقبول' : 'يحتاج مراجعة',
    };
  }, [birdsStart, birdsMortality, avgWeight, totalFeed, cycleDays]);

  const irrRes = useMemo(() => {
    const ha = irrArea * 0.42;
    const base = { veg: 5.5, fruit: 4.8, wheat: 3.4, alfalfa: 6.2 }[irrCrop];
    const factor = { summer: 1.25, spring: 1.0, winter: 0.65 }[irrSeason];
    const m3Ha = base * factor * 10;
    const drip = (m3Ha * ha) / 0.9;
    const flood = m3Ha * ha * 1.48;
    const saved = Math.max(0, flood - drip);
    return {
      drip: Math.round(drip * 10) / 10,
      flood: Math.round(flood * 10) / 10,
      saved: Math.round(saved * 10) / 10,
      pct: flood > 0 ? Math.round((saved / flood) * 100) : 0,
    };
  }, [irrArea, irrCrop, irrSeason]);

  const liveRes = useMemo(() => {
    const dmiHead = cowWeight * (herdPurpose === 'dairy' ? 0.032 : 0.025);
    const total = dmiHead * herdCount;
    const rRatio = herdPurpose === 'dairy' ? 0.55 : 0.35;
    return {
      dmiHead: dmiHead.toFixed(1),
      total: Math.round(total),
      roughage: Math.round(total * rRatio),
      conc: Math.round(total * (1 - rRatio)),
      waterM3: ((cowWeight * (herdPurpose === 'dairy' ? 0.14 : 0.08) * herdCount) / 1000).toFixed(1),
    };
  }, [herdCount, cowWeight, herdPurpose]);

  return (
    <section className="animate-fade-up min-h-[70vh] bg-[#F8F7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="border-b border-[#DED9CE] pb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#14532D]">
            <Calculator className="h-3.5 w-3.5" />
            <span>قيمة مضافة يومية</span>
          </div>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#161B17] lg:text-4xl">
            أدوات وحاسبات زراعية
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#4C584F]">
            ست حاسبات ميدانية لحساب كمية التقاوي والشتلات، خلط المحاليل والمبيدات،
            كثافة الاستزراع السمكي، علف الدواجن، الري، وتغذية المواشي.
          </p>

          <div
            role="tablist"
            aria-label="اختيار الأداة الحسابية"
            className="mt-7 inline-flex flex-wrap items-center gap-1 rounded-sm bg-[#EFECE4] p-1"
          >
            {TOOLS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tool === t.id}
                onClick={() => setTool(t.id)}
                className={`rounded-sm px-4 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                  tool === t.id
                    ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                    : 'text-[#4C584F] hover:text-[#161B17]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={tool}
          className="animate-fade-up mt-9 grid grid-cols-1 gap-8 border border-[#DED9CE] bg-[#FFFFFF] p-6 lg:grid-cols-12 lg:p-8"
        >
          {/* Inputs */}
          <div className="space-y-5 lg:col-span-7">
            {tool === 'seeds' && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">المساحة المزروعة (م²)</span>
                  <input type="number" min={10} value={plotAreaM2} onChange={(e) => setPlotAreaM2(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">المسافة بين الخطوط (سم)</span>
                  <input type="number" min={10} value={rowSpacingCm} onChange={(e) => setRowSpacingCm(Math.max(5, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">المسافة بين النباتات (سم)</span>
                  <input type="number" min={5} value={plantSpacingCm} onChange={(e) => setPlantSpacingCm(Math.max(5, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">نسبة احتياطي للترقيع (%)</span>
                  <input type="number" min={0} max={40} value={extraPercent} onChange={(e) => setExtraPercent(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
              </div>
            )}

            {tool === 'mixing' && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">سعة الخزان / الرشاشة (لتر)</span>
                  <input type="number" min={10} value={tankLiters} onChange={(e) => setTankLiters(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">الجرعة الموصى بها لكل ١٠٠ لتر</span>
                  <input type="number" min={1} value={dosePer100L} onChange={(e) => setDosePer100L(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">وحدة القياس</span>
                  <select value={doseUnit} onChange={(e) => setDoseUnit(e.target.value as 'ml' | 'g')} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 focus:border-[#14532D] focus:outline-none">
                    <option value="ml">سائل (مل / لتر)</option>
                    <option value="g">مسحوق / حبيبات (جم / كجم)</option>
                  </select>
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">عدد الخزانات المطلوبة</span>
                  <input type="number" min={1} value={numTanks} onChange={(e) => setNumTanks(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
              </div>
            )}

            {tool === 'fish' && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">مساحة الحوض (م²)</span>
                  <input type="number" min={10} value={pondArea} onChange={(e) => setPondArea(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">عمق المياه (متر)</span>
                  <input type="number" min={0.5} step={0.1} value={pondDepth} onChange={(e) => setPondDepth(Math.max(0.5, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">نظام الاستزراع</span>
                  <select value={fishSystem} onChange={(e) => setFishSystem(e.target.value as typeof fishSystem)} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 focus:border-[#14532D] focus:outline-none">
                    <option value="earth">أحواض ترابية</option>
                    <option value="concrete">أحواض خرسانية</option>
                    <option value="biofloc">بايوفلوك (Biofloc)</option>
                    <option value="ras">تدوير مغلق (RAS)</option>
                  </select>
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">متوسط وزن السمكة (جم)</span>
                  <input type="number" min={5} step={10} value={fishGrams} onChange={(e) => setFishGrams(Math.max(5, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
              </div>
            )}

            {tool === 'poultry' && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">عدد الكتاكيت عند البدء</span>
                  <input type="number" min={1} value={birdsStart} onChange={(e) => setBirdsStart(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">عدد النفوق</span>
                  <input type="number" min={0} value={birdsMortality} onChange={(e) => setBirdsMortality(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">متوسط الوزن الحي (كجم)</span>
                  <input type="number" min={0.1} step={0.05} value={avgWeight} onChange={(e) => setAvgWeight(Math.max(0.1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">إجمالي العلف (كجم)</span>
                  <input type="number" min={1} value={totalFeed} onChange={(e) => setTotalFeed(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm sm:col-span-2">
                  <span className="font-medium text-[#2A352C]">عمر الدورة (أيام)</span>
                  <input type="number" min={20} value={cycleDays} onChange={(e) => setCycleDays(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
              </div>
            )}

            {tool === 'irrigation' && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">المساحة (فدان)</span>
                  <input type="number" min={0.5} step={0.5} value={irrArea} onChange={(e) => setIrrArea(Math.max(0.1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">المحصول</span>
                  <select value={irrCrop} onChange={(e) => setIrrCrop(e.target.value as typeof irrCrop)} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 focus:border-[#14532D] focus:outline-none">
                    <option value="veg">خضروات</option>
                    <option value="fruit">أشجار مثمرة</option>
                    <option value="wheat">قمح وشعير</option>
                    <option value="alfalfa">أعلاف خضراء وبرسيم</option>
                  </select>
                </label>
                <label className="block space-y-1.5 text-sm sm:col-span-2">
                  <span className="font-medium text-[#2A352C]">الموسم</span>
                  <select value={irrSeason} onChange={(e) => setIrrSeason(e.target.value as typeof irrSeason)} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 focus:border-[#14532D] focus:outline-none">
                    <option value="summer">صيف</option>
                    <option value="spring">ربيع / خريف</option>
                    <option value="winter">شتاء</option>
                  </select>
                </label>
              </div>
            )}

            {tool === 'livestock' && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">عدد رؤوس القطيع</span>
                  <input type="number" min={1} value={herdCount} onChange={(e) => setHerdCount(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">متوسط وزن الرأس (كجم)</span>
                  <input type="number" min={100} value={cowWeight} onChange={(e) => setCowWeight(Math.max(50, Number(e.target.value) || 0))} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 tabular-nums focus:border-[#14532D] focus:outline-none" />
                </label>
                <label className="block space-y-1.5 text-sm sm:col-span-2">
                  <span className="font-medium text-[#2A352C]">الغرض الإنتاجي</span>
                  <select value={herdPurpose} onChange={(e) => setHerdPurpose(e.target.value as 'dairy' | 'beef')} className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 focus:border-[#14532D] focus:outline-none">
                    <option value="dairy">أبقار حليب</option>
                    <option value="beef">عجول تسمين</option>
                  </select>
                </label>
              </div>
            )}

            <p className="border-t border-[#EFECE4] pt-4 text-xs text-[#5E6A60]">
              تقديرات إرشادية سريعة. راجع دائماً بطاقة المبيد الأصلية أو أخصائي
              التغذية والتربة قبل التطبيق الميداني الواسع.
            </p>
          </div>

          {/* Result Panel */}
          <div className="flex flex-col justify-between bg-[#F8F7F2] p-6 lg:col-span-5 lg:border-r lg:border-[#DED9CE]">
            {tool === 'seeds' && (
              <div className="space-y-5">
                <p className="text-xs font-semibold text-[#14532D]">الكمية المطلوبة للزراعة</p>
                <p className="font-mono text-4xl font-semibold text-[#161B17] tabular-nums">
                  {seedsRes.totalPlants.toLocaleString()}{' '}
                  <span className="font-sans text-base font-normal text-[#525E54]">شتلة</span>
                </p>
                <dl className="divide-y divide-[#DED9CE] border-t border-[#DED9CE] text-sm">
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">العدد الأساسي قبل الاحتياطي</dt><dd className="tabular-nums font-medium">{seedsRes.basePlants.toLocaleString()}</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">الكثافة في المتر المربع</dt><dd className="tabular-nums font-medium">{seedsRes.densityM2} نبات/م²</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">عدد صواني التشتيل (١٠٤ عين)</dt><dd className="tabular-nums font-semibold text-[#14532D]">{seedsRes.trays104} صينية</dd></div>
                </dl>
              </div>
            )}

            {tool === 'mixing' && (
              <div className="space-y-5">
                <p className="text-xs font-semibold text-[#14532D]">كمية الخلط المطلوبة</p>
                <p className="font-mono text-4xl font-semibold text-[#161B17] tabular-nums">
                  {mixingRes.perTank}{' '}
                  <span className="font-sans text-base font-normal text-[#525E54]">{mixingRes.unitLabel} / خزان</span>
                </p>
                <dl className="divide-y divide-[#DED9CE] border-t border-[#DED9CE] text-sm">
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">الإجمالي لكل الخزانات</dt><dd className="tabular-nums font-semibold text-[#14532D]">{mixingRes.total} {mixingRes.unitLabel} ({mixingRes.totalLitersOrKg} {mixingRes.bigUnitLabel})</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">إجمالي حجم المياه</dt><dd className="tabular-nums font-medium">{mixingRes.totalWater} لتر</dd></div>
                </dl>
              </div>
            )}

            {tool === 'fish' && (
              <div className="space-y-5">
                <p className="text-xs font-semibold text-[#14532D]">كثافة الاستزراع والعلف اليومي</p>
                <p className="font-mono text-4xl font-semibold text-[#161B17] tabular-nums">
                  {fishRes.count.toLocaleString()}{' '}
                  <span className="font-sans text-base font-normal text-[#525E54]">سمكة</span>
                </p>
                <dl className="divide-y divide-[#DED9CE] border-t border-[#DED9CE] text-sm">
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">حجم المياه</dt><dd className="tabular-nums font-medium">{fishRes.vol} م³</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">الكتلة الحيوية</dt><dd className="tabular-nums font-medium">{fishRes.biomass.toLocaleString()} كجم</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">العلف اليومي (٣٪)</dt><dd className="tabular-nums font-semibold text-[#14532D]">{fishRes.dailyFeed} كجم/يوم</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">قدرة التهوية الإرشادية</dt><dd className="tabular-nums font-medium">{fishRes.hp} حصان</dd></div>
                </dl>
              </div>
            )}

            {tool === 'poultry' && (
              <div className="space-y-5">
                <p className="text-xs font-semibold text-[#14532D]">معامل التحويل وكفاءة الدورة</p>
                <div>
                  <p className="font-mono text-4xl font-semibold text-[#161B17] tabular-nums">{poultryRes.fcr}</p>
                  <p className="mt-1 text-sm font-medium text-[#14532D]">التقييم: {poultryRes.grade}</p>
                </div>
                <dl className="divide-y divide-[#DED9CE] border-t border-[#DED9CE] text-sm">
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">استهلاك العلف للطائر</dt><dd className="tabular-nums font-medium">{poultryRes.feedPerBird} كجم</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">نسبة الحيوية</dt><dd className="tabular-nums font-medium">{poultryRes.livability}%</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">مؤشر EPEF</dt><dd className="tabular-nums font-semibold text-[#14532D]">{poultryRes.epef}</dd></div>
                </dl>
              </div>
            )}

            {tool === 'irrigation' && (
              <div className="space-y-5">
                <p className="text-xs font-semibold text-[#14532D]">الاحتياج المائي اليومي</p>
                <p className="font-mono text-4xl font-semibold text-[#161B17] tabular-nums">
                  {irrRes.drip}{' '}
                  <span className="font-sans text-base font-normal text-[#525E54]">م³/يوم بالتنقيط</span>
                </p>
                <dl className="divide-y divide-[#DED9CE] border-t border-[#DED9CE] text-sm">
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">مكافئ الري بالغمر</dt><dd className="tabular-nums font-medium">{irrRes.flood} م³/يوم</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">الوفر اليومي</dt><dd className="tabular-nums font-semibold text-[#14532D]">{irrRes.saved} م³ ({irrRes.pct}%)</dd></div>
                </dl>
              </div>
            )}

            {tool === 'livestock' && (
              <div className="space-y-5">
                <p className="text-xs font-semibold text-[#14532D]">احتياج المادة الجافة للقطيع</p>
                <p className="font-mono text-4xl font-semibold text-[#161B17] tabular-nums">
                  {liveRes.total.toLocaleString()}{' '}
                  <span className="font-sans text-base font-normal text-[#525E54]">كجم/يوم</span>
                </p>
                <dl className="divide-y divide-[#DED9CE] border-t border-[#DED9CE] text-sm">
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">للرأس الواحد</dt><dd className="tabular-nums font-medium">{liveRes.dmiHead} كجم</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">أعلاف خشنة وسيلاج</dt><dd className="tabular-nums font-medium">{liveRes.roughage.toLocaleString()} كجم</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">مركزات علفية</dt><dd className="tabular-nums font-medium">{liveRes.conc.toLocaleString()} كجم</dd></div>
                  <div className="flex justify-between py-2.5"><dt className="text-[#525E54]">مياه الشرب</dt><dd className="tabular-nums font-semibold text-[#14532D]">{liveRes.waterM3} م³/يوم</dd></div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
