import { useEffect, useState } from 'react';
import {
  AGRITECH_SUBS,
  GUIDE_ITEMS,
  GuideItem,
  INITIAL_QA,
  MainSection,
  PROTECTION_SUBS,
  QAItem,
} from './data/knowledge';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SectionGuidesView } from './components/SectionGuidesView';
import { LivestockView } from './components/LivestockView';
import { ConsultationsView } from './components/ConsultationsView';
import { ToolsView } from './components/ToolsView';
import { Footer } from './components/Footer';
import { GuideModal } from './components/GuideModal';
import { SubscribeModal } from './components/SubscribeModal';

const SAVED_KEY = 'nabta_saved_guides';
const QA_KEY = 'nabta_qa_items';

function loadSaved(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function loadQA(): QAItem[] {
  try {
    const raw = localStorage.getItem(QA_KEY);
    if (!raw) return INITIAL_QA;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_QA;
  } catch {
    return INITIAL_QA;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<MainSection>('home');
  const [consultSub, setConsultSub] = useState<string | undefined>('request');
  const [savedIds, setSavedIds] = useState<string[]>(loadSaved);
  const [qaList, setQaList] = useState<QAItem[]>(loadQA);
  const [activeGuide, setActiveGuide] = useState<GuideItem | null>(null);
  const [subscribeOpen, setSubscribeOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(QA_KEY, JSON.stringify(qaList));
    } catch {
      // Ignore storage errors
    }
  }, [qaList]);

  const handleNavigate = (section: MainSection, sub?: string) => {
    setActiveSection(section);
    if (section === 'consultations' && sub) {
      setConsultSub(sub);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddQA = (input: Omit<QAItem, 'id' | 'date' | 'helpful'>) => {
    const item: QAItem = {
      ...input,
      id: `qa-${Date.now()}`,
      date: new Date().toLocaleDateString('ar-EG'),
      helpful: 0,
    };
    setQaList((prev) => [item, ...prev]);
  };

  const handleHelpfulQA = (id: string) => {
    setQaList((prev) =>
      prev.map((q) => (q.id === id ? { ...q, helpful: q.helpful + 1 } : q))
    );
  };

  const agritechGuides = GUIDE_ITEMS.filter((g) => g.section === 'agritech');
  const protectionGuides = GUIDE_ITEMS.filter((g) => g.section === 'protection');
  const livestockGuides = GUIDE_ITEMS.filter((g) => g.section === 'livestock');

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#161B17]">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main key={activeSection}>
        {activeSection === 'home' && (
          <HomeView
            qaList={qaList}
            onNavigate={handleNavigate}
            onOpenGuide={setActiveGuide}
          />
        )}

        {activeSection === 'agritech' && (
          <SectionGuidesView
            kicker="المستقبل والزراعة الذكية"
            title="التقنيات الزراعية الحديثة (AgriTech)"
            description="أدلة متخصصة في الزراعة بدون تربة، الحساسات والدرونز، البيوت المحمية، وتكنولوجيا الري الذكي والتسميد الورقي والمحفزات الحيوية."
            subTabs={AGRITECH_SUBS}
            guides={agritechGuides}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onOpenGuide={setActiveGuide}
            onOpenConsultation={() => handleNavigate('consultations', 'request')}
          />
        )}

        {activeSection === 'protection' && (
          <SectionGuidesView
            kicker="تشخيص وحماية المحصول"
            title="وقاية النبات ومكافحة الآفات"
            description="مرجع ميداني يومي للتمييز بين الأمراض الفطرية والبكتيرية والفيروسية، دورات حياة الحشرات، المكافحة الحيوية المتكاملة (IPM)، وفترات الأمان PHI."
            subTabs={PROTECTION_SUBS}
            guides={protectionGuides}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onOpenGuide={setActiveGuide}
            onOpenConsultation={() => handleNavigate('consultations', 'request')}
          />
        )}

        {activeSection === 'livestock' && (
          <LivestockView
            guides={livestockGuides}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onOpenGuide={setActiveGuide}
            onOpenCalculators={() => handleNavigate('calculators')}
          />
        )}

        {activeSection === 'consultations' && (
          <ConsultationsView
            initialTab={consultSub}
            qaList={qaList}
            onAddQA={handleAddQA}
            onHelpfulQA={handleHelpfulQA}
          />
        )}

        {activeSection === 'calculators' && <ToolsView />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenSubscribe={() => setSubscribeOpen(true)}
      />

      <GuideModal
        guide={activeGuide}
        isSaved={activeGuide ? savedIds.includes(activeGuide.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setActiveGuide(null)}
      />

      <SubscribeModal
        open={subscribeOpen}
        onClose={() => setSubscribeOpen(false)}
      />
    </div>
  );
}
