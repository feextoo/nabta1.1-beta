import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface SubscribeModalProps {
  open: boolean;
  onClose: () => void;
}

const TOPICS = [
  'الزراعة الحديثة والري الذكي',
  'الزراعة المستدامة والتربة',
  'الإنتاج الحيواني والألبان',
  'الإنتاج الداجني والأمن الحيوي',
  'الإنتاج السمكي والبايوفلوك',
];

export function SubscribeModal({ open, onClose }: SubscribeModalProps) {
  const [email, setEmail] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([TOPICS[0], TOPICS[1]]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }
    setError('');
    try {
      localStorage.setItem(
        'nabta_newsletter_subscription',
        JSON.stringify({ email: cleaned, topics: selectedTopics, subscribedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage errors gracefully
    }
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161B17]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md rounded-sm border border-[#DED9CE] bg-[#F8F7F2] p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#14532D]">نشرة نبتة الشهرية</p>
            <h2
              id="subscribe-title"
              className="mt-1 font-serif text-2xl font-bold text-[#161B17]"
            >
              احصل على أحدث التقارير الزراعية
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="إغلاق"
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#525E54] hover:bg-[#EFECE4] hover:text-[#161B17]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-4 border-t border-[#DED9CE] pt-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#14532D] text-[#F8F7F2]">
              <Check className="h-5 w-5" />
            </div>
            <p className="text-base font-semibold text-[#161B17]">
              تم حفظ اشتراكك بنجاح
            </p>
            <p className="text-sm leading-[1.7] text-[#4C584F]">
              تم تسجيل بريدك ({email}) مع القطاعات التي اخترتها على هذا المتصفح.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full rounded-sm bg-[#14532D] px-4 py-2.5 text-sm font-medium text-[#F8F7F2] hover:bg-[#104224]"
            >
              العودة إلى نبتة
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <label className="block space-y-1.5 text-sm">
              <span className="font-medium text-[#2A352C]">البريد الإلكتروني</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                dir="ltr"
                className="w-full rounded-sm border border-[#D4CEC2] bg-[#FFFFFF] px-3 py-2.5 text-left text-sm text-[#161B17] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
              />
              {error && <span className="block text-xs text-[#991B1B]">{error}</span>}
            </label>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-[#2A352C]">
                القطاعات التي تهمك
              </legend>
              <div className="space-y-1.5">
                {TOPICS.map((topic) => (
                  <label
                    key={topic}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3B463E]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTopics.includes(topic)}
                      onChange={() => toggleTopic(topic)}
                      className="h-4 w-4 accent-[#14532D]"
                    />
                    <span>{topic}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <button
              type="submit"
              className="w-full rounded-sm bg-[#14532D] px-5 py-2.5 text-sm font-medium text-[#F8F7F2] transition-colors hover:bg-[#104224]"
            >
              تأكيد الاشتراك
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
