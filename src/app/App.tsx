import { useState } from 'react';
import HomePage from './components/HomePage';
import AwardsPage from './components/AwardsPage';
import PromotionPage from './components/PromotionPage';
import TenYearPage from './components/TenYearPage';
import EndingPage from './components/EndingPage';
import PreviewPage from './components/PreviewPage';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [previewName, setPreviewName] = useState<string | null>(null);

  const pages = [
    { component: HomePage, name: 'home' },
    { component: AwardsPage, name: 'awards' },
    { component: PromotionPage, name: 'promotion' },
    { component: TenYearPage, name: 'tenyear' },
    { component: EndingPage, name: 'ending' }
  ];

  const CurrentPageComponent = pages[currentPage].component;

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = params.get('preview');
      if (p) {
        // allow preview names like 'home','awards','promotion','tenyear','ending'
        setPreviewName(p);
        setShowPreview(true);
      }
    } catch (e) {
      // ignore in environments without window
    }
  }, []);

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goHome = () => {
    setCurrentPage(0);
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-900">
      {/* preview button removed */}

      {showPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowPreview(false)} />
          <div className="relative z-10 w-full max-w-4xl h-[90vh] bg-transparent">
            <PreviewPage onClose={() => setShowPreview(false)} componentName={previewName ?? 'ending'} />
          </div>
        </div>
      )}

      {/* If URL contains ?preview=<name>, open preview on mount */}
      <script />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="h-screen"
        >
          <CurrentPageComponent
            onNext={nextPage}
            onPrev={prevPage}
            onHome={goHome}
            currentPage={currentPage}
            totalPages={pages.length}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
