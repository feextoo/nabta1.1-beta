import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Check, ThumbsUp, Upload, X } from 'lucide-react';
import {
  ConsultationRequest,
  FEASIBILITY_STUDIES,
  QAItem,
} from '../data/knowledge';
import { EditorialImage } from './EditorialImage';

type ConsultTab = 'request' | 'qa' | 'feasibility';

interface ConsultationsViewProps {
  initialTab?: string;
  qaList: QAItem[];
  onAddQA: (q: Omit<QAItem, 'id' | 'date' | 'helpful'>) => void;
  onHelpfulQA: (id: string) => void;
}

const REQUESTS_STORAGE_KEY = 'nabta_consultation_requests';

function loadRequests(): ConsultationRequest[] {
  try {
    const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ConsultationsView({
  initialTab,
  qaList,
  onAddQA,
  onHelpfulQA,
}: ConsultationsViewProps) {
  const [tab, setTab] = useState<ConsultTab>(
    initialTab === 'qa' || initialTab === 'feasibility' ? initialTab : 'request'
  );

  useEffect(() => {
    if (initialTab === 'request' || initialTab === 'qa' || initialTab === 'feasibility') {
      setTab(initialTab);
    }
  }, [initialTab]);

  // Consultation Form State
  const [requests, setRequests] = useState<ConsultationRequest[]>(loadRequests);
  const [category, setCategory] = useState<ConsultationRequest['category']>('محصول زراعي');
  const [subject, setSubject] = useState('');
  const [ageOrStage, setAgeOrStage] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>();
  const [imageName, setImageName] = useState<string | undefined>();
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Q&A Form State
  const [qaFilter, setQaFilter] = useState<'الكل' | QAItem['category']>('الكل');
  const [newQuestion, setNewQuestion] = useState('');
  const [newCategory, setNewCategory] = useState<QAItem['category']>('محاصيل');
  const [askerName, setAskerName] = useState('');
  const [qaSubmitted, setQaSubmitted] = useState(false);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setFormError('الحد الأقصى لحجم الصورة هو ٤ ميجابايت.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImageDataUrl(String(reader.result));
      setImageName(file.name);
      setFormError('');
    };
    reader.readAsDataURL(file);
  };

  const handleConsultSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !symptoms.trim() || !whatsapp.trim()) {
      setFormError('يرجى إدخال نوع المحصول أو الحيوان، وصف الأعراض، ورقم واتساب.');
      return;
    }
    setFormError('');
    const newReq: ConsultationRequest = {
      id: `CON-${Date.now().toString().slice(-5)}`,
      category,
      subject: subject.trim(),
      ageOrStage: ageOrStage.trim() || 'غير محدد',
      symptoms: symptoms.trim(),
      whatsapp: whatsapp.trim(),
      imageDataUrl,
      imageName,
      createdAt: new Date().toLocaleDateString('ar-EG'),
      status: 'تم استلام الطلب محلياً',
    };
    const next = [newReq, ...requests];
    setRequests(next);
    try {
      localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota exceeded if image is large
    }
    setSubject('');
    setAgeOrStage('');
    setSymptoms('');
    setWhatsapp('');
    setImageDataUrl(undefined);
    setImageName(undefined);
    setFormSuccess(true);
    window.setTimeout(() => setFormSuccess(false), 4500);
  };

  const handleQASubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    onAddQA({
      category: newCategory,
      question: newQuestion.trim(),
      answer:
        'تمت إضافة سؤالك إلى قائمة المراجعة لدى مهندسي نبتة، وسيتم توثيق الإجابة التفصيلية ضمن القاعدة المعرفية قريباً.',
      author: askerName.trim() || 'زائر منصة نبتة',
      engineer: 'قيد المراجعة الفنية',
    });
    setNewQuestion('');
    setAskerName('');
    setQaSubmitted(true);
    window.setTimeout(() => setQaSubmitted(false), 3500);
  };

  const filteredQA = qaList.filter(
    (item) => qaFilter === 'الكل' || item.category === qaFilter
  );

  return (
    <section className="animate-fade-up min-h-[70vh] bg-[#F8F7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="border-b border-[#DED9CE] pb-8">
          <p className="text-xs font-semibold text-[#14532D]">الخدمة الميدانية</p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#161B17] lg:text-4xl">
            الاستشارات والخدمات الفنية
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#4C584F]">
            ارفع صور الإصابة وتفاصيل الحالة للحصول على توجيه فني، تصفح قاعدة أسئلة
            المهندسين المجانية، أو راجع أدلة دراسات الجدوى المبسطة للمشاريع.
          </p>

          <div
            role="tablist"
            aria-label="أقسام الاستشارات"
            className="mt-7 inline-flex flex-wrap items-center gap-1 rounded-sm bg-[#EFECE4] p-1"
          >
            {[
              { id: 'request' as const, label: 'اطلب استشارة' },
              { id: 'qa' as const, label: 'اسأل مهندس (Q&A)' },
              { id: 'feasibility' as const, label: 'أدلة ودراسات جدوى' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`rounded-sm px-5 py-2.5 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                  tab === item.id
                    ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                    : 'text-[#4C584F] hover:text-[#161B17]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: Request Consultation Form */}
        {tab === 'request' && (
          <div className="animate-fade-up mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <form
              onSubmit={handleConsultSubmit}
              className="space-y-5 border border-[#DED9CE] bg-[#FFFFFF] p-6 lg:col-span-7 lg:p-8"
            >
              <h2 className="font-serif text-2xl font-bold text-[#161B17]">
                نموذج طلب استشارة فنية
              </h2>
              <p className="text-xs text-[#5E6A60]">
                يُحفظ الطلب مباشرة في سجل طلباتك على هذا المتصفح لتتبع تفاصيل الحالة.
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">القطاع</span>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ConsultationRequest['category'])
                    }
                    className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 focus:border-[#14532D] focus:outline-none"
                  >
                    <option value="محصول زراعي">محصول زراعي</option>
                    <option value="وقاية وآفات">وقاية وآفات</option>
                    <option value="إنتاج حيواني">إنتاج حيواني</option>
                    <option value="دواجن">دواجن</option>
                    <option value="استزراع سمكي">استزراع سمكي</option>
                  </select>
                </label>

                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">
                    نوع المحصول / الحيوان *
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="مثال: طماطم محمية / دجاج تسمين / بلطي"
                    className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 focus:border-[#14532D] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">العمر / المرحلة</span>
                  <input
                    type="text"
                    value={ageOrStage}
                    onChange={(e) => setAgeOrStage(e.target.value)}
                    placeholder="مثال: ٤٥ يوم / مرحلة الإزهار"
                    className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 focus:border-[#14532D] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5 text-sm">
                  <span className="font-medium text-[#2A352C]">رقم واتساب *</span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+20 100 000 0000"
                    className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 text-left tabular-nums focus:border-[#14532D] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1.5 text-sm">
                <span className="font-medium text-[#2A352C]">
                  وصف الأعراض وتفاصيل المشكلة *
                </span>
                <textarea
                  rows={4}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="اذكر متى بدأت الأعراض، نسبة الإصابة، آخر معاملات ري أو تسميد أو تحصين..."
                  className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2.5 leading-[1.7] focus:border-[#14532D] focus:outline-none"
                />
              </label>

              {/* Image Upload */}
              <div className="space-y-2 text-sm">
                <span className="font-medium text-[#2A352C]">
                  إرفاق صورة الإصابة (اختياري)
                </span>
                {imageDataUrl ? (
                  <div className="flex items-center gap-4 border border-[#DED9CE] bg-[#F8F7F2] p-3">
                    <img
                      src={imageDataUrl}
                      alt="معاينة صورة الإصابة"
                      className="h-16 w-16 rounded-sm object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-xs font-medium text-[#161B17]">
                        {imageName}
                      </p>
                      <p className="text-xs text-[#5E6A60]">جاهزة للإرفاق بالطلب</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setImageDataUrl(undefined);
                        setImageName(undefined);
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#525E54] hover:bg-[#EFECE4]"
                      aria-label="إزالة الصورة"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-[#B8C0B9] bg-[#F8F7F2] px-4 py-6 text-center transition-colors hover:border-[#14532D]">
                    <Upload className="h-5 w-5 text-[#14532D]" />
                    <span className="text-xs font-medium text-[#2A352C]">
                      اضغط لرفع صورة واضحة للإصابة أو الأوراق أو الحوض
                    </span>
                    <span className="text-[11px] text-[#6B776D]">
                      PNG أو JPG بحد أقصى ٤ ميجابايت
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#991B1B]">{formError}</p>
              )}

              {formSuccess && (
                <div className="animate-fade-in flex items-center gap-2 border border-[#14532D]/30 bg-[#14532D]/8 px-4 py-3 text-sm font-medium text-[#14532D]">
                  <Check className="h-4 w-4 shrink-0" />
                  تم تسجيل طلب الاستشارة بنجاح وإضافته لسجل الطلبات المجاور.
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-sm bg-[#14532D] px-6 py-3 text-sm font-medium text-[#F8F7F2] transition-colors hover:bg-[#104224]"
              >
                إرسال طلب الاستشارة
              </button>
            </form>

            {/* Saved Requests Sidebar */}
            <aside className="lg:col-span-5">
              <div className="border-b border-[#161B17] pb-3">
                <h3 className="font-serif text-2xl font-bold text-[#161B17]">
                  طلباتك المسجلة ({requests.length})
                </h3>
              </div>

              {requests.length === 0 ? (
                <div className="mt-5 border border-[#DED9CE] bg-[#FFFFFF] p-6 text-sm leading-[1.8] text-[#525E54]">
                  لم تسجل أي طلب استشارة بعد. بمجرد إرسال النموذج ستظهر هنا بطاقة
                  الطلب متضمنة رقم المتابعة وتفاصيل الحالة والصورة المرفقة.
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  {requests.map((req) => (
                    <div
                      key={req.id}
                      className="border border-[#DED9CE] bg-[#FFFFFF] p-5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[#525E54]">
                        <span className="font-mono font-semibold text-[#14532D]">
                          {req.id}
                        </span>
                        <span>{req.createdAt}</span>
                      </div>
                      <h4 className="mt-1.5 text-base font-bold text-[#161B17]">
                        {req.subject}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#5E6A60]">
                        {req.category} · {req.ageOrStage} · {req.whatsapp}
                      </p>
                      <p className="mt-2 text-xs leading-[1.7] text-[#3B463E]">
                        {req.symptoms}
                      </p>
                      {req.imageDataUrl && (
                        <img
                          src={req.imageDataUrl}
                          alt={req.subject}
                          className="mt-3 h-28 w-full rounded-sm object-cover border border-[#EFECE4]"
                        />
                      )}
                      <p className="mt-3 border-t border-[#EFECE4] pt-2.5 text-xs font-medium text-[#14532D]">
                        الحالة: {req.status}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </aside>
          </div>
        )}

        {/* TAB 2: Ask an Engineer Q&A */}
        {tab === 'qa' && (
          <div className="animate-fade-up mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-1 rounded-sm bg-[#EFECE4] p-1">
                {(['الكل', 'محاصيل', 'وقاية النبات', 'حيواني', 'دواجن', 'أسماك'] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setQaFilter(cat)}
                      className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                        qaFilter === cat
                          ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                          : 'text-[#4C584F] hover:text-[#161B17]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <div className="space-y-4">
                {filteredQA.map((item) => (
                  <article
                    key={item.id}
                    className="border border-[#DED9CE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#9CA89E]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525E54]">
                      <span>
                        <strong className="text-[#14532D]">{item.category}</strong> ·{' '}
                        {item.date}
                      </span>
                      <span>السائل: {item.author}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-bold leading-[1.4] text-[#161B17]">
                      {item.question}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.85] text-[#3B463E]">
                      {item.answer}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#EFECE4] pt-3 text-xs">
                      <span className="text-[#525E54]">الإجابة: {item.engineer}</span>
                      <button
                        type="button"
                        onClick={() => onHelpfulQA(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#DED9CE] px-3 py-1 text-[#2A352C] transition-colors hover:border-[#14532D] hover:text-[#14532D]"
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        <span className="tabular-nums">مفيد ({item.helpful})</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Post new question */}
            <aside className="lg:col-span-4">
              <form
                onSubmit={handleQASubmit}
                className="sticky top-24 space-y-4 border border-[#DED9CE] bg-[#FFFFFF] p-6"
              >
                <h3 className="font-serif text-2xl font-bold text-[#161B17]">
                  أضف سؤالك للمهندسين
                </h3>
                <p className="text-xs leading-[1.7] text-[#525E54]">
                  تتحول الأسئلة المتكررة إلى قاعدة معرفية مفتوحة يستفيد منها جميع
                  الزوار والمزارعين.
                </p>

                <label className="block space-y-1 text-sm">
                  <span className="font-medium text-[#2A352C]">القسم</span>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as QAItem['category'])}
                    className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2 text-sm focus:border-[#14532D] focus:outline-none"
                  >
                    <option value="محاصيل">محاصيل</option>
                    <option value="وقاية النبات">وقاية النبات</option>
                    <option value="حيواني">حيواني</option>
                    <option value="دواجن">دواجن</option>
                    <option value="أسماك">أسماك</option>
                  </select>
                </label>

                <label className="block space-y-1 text-sm">
                  <span className="font-medium text-[#2A352C]">اسمك (اختياري)</span>
                  <input
                    type="text"
                    value={askerName}
                    onChange={(e) => setAskerName(e.target.value)}
                    placeholder="مثال: مزارع من الشرقية"
                    className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2 text-sm focus:border-[#14532D] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1 text-sm">
                  <span className="font-medium text-[#2A352C]">نص السؤال *</span>
                  <textarea
                    rows={4}
                    required
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    placeholder="اكتب سؤالك بوضوح..."
                    className="w-full rounded-sm border border-[#D4CEC2] bg-[#F8F7F2] px-3 py-2 text-sm focus:border-[#14532D] focus:outline-none"
                  />
                </label>

                {qaSubmitted && (
                  <p className="text-xs font-medium text-[#14532D]">
                    تم نشر سؤالك في القائمة بنجاح.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-sm bg-[#14532D] px-5 py-2.5 text-sm font-medium text-[#F8F7F2] transition-colors hover:bg-[#104224]"
                >
                  نشر السؤال
                </button>
              </form>
            </aside>
          </div>
        )}

        {/* TAB 3: Feasibility Guides */}
        {tab === 'feasibility' && (
          <div className="animate-fade-up mt-10 space-y-8">
            {FEASIBILITY_STUDIES.map((study) => (
              <article
                key={study.id}
                className="grid grid-cols-1 border border-[#DED9CE] bg-[#FFFFFF] lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <EditorialImage
                    src={study.image}
                    alt={study.title}
                    aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                    className="h-full w-full"
                  />
                </div>
                <div className="p-6 lg:col-span-8 lg:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525E54]">
                    <span className="font-semibold text-[#14532D]">
                      {study.sector}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{study.areaOrScale}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.cycleDuration}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#161B17]">
                    {study.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.8] text-[#4C584F]">
                    {study.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div>
                      <h4 className="mb-3 text-xs font-semibold text-[#161B17]">
                        التوزيع النسبي التقديري للتكلفة
                      </h4>
                      <div className="space-y-3">
                        {study.costBreakdown.map((row) => (
                          <div key={row.label} className="space-y-1 text-xs">
                            <div className="flex justify-between gap-2">
                              <span className="text-[#3B463E]">{row.label}</span>
                              <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                                {row.percent}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EFECE4]">
                              <div
                                className="h-full bg-[#14532D] transition-all duration-500"
                                style={{ width: `${row.percent}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-3 text-xs font-semibold text-[#161B17]">
                        قائمة الفحص قبل البدء
                      </h4>
                      <ul className="space-y-2.5 text-xs leading-[1.7] text-[#3B463E]">
                        {study.checklist.map((item, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                              0{idx + 1}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 border-t border-[#EFECE4] pt-3 text-xs font-medium text-[#14532D]">
                        {study.expectedNote}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
