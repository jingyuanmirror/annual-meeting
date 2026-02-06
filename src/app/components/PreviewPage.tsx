import { motion } from 'motion/react';
import EndingPage from './EndingPage';
import HomePage from './HomePage';
import AwardsPage from './AwardsPage';
import PromotionPage from './PromotionPage';
import TenYearPage from './TenYearPage';
import { X } from 'lucide-react';

interface PreviewPageProps {
  onClose: () => void;
  componentName?: string | null;
}

export default function PreviewPage({ onClose, componentName }: PreviewPageProps) {
  // Minimal handlers so pages render without changing app state
  const noop = () => {};

  const renderComponent = () => {
    switch ((componentName || 'ending').toLowerCase()) {
      case 'home':
        return <HomePage onNext={noop} />;
      case 'awards':
        return <AwardsPage onNext={noop} onPrev={noop} onHome={onClose} currentPage={1} totalPages={5} />;
      case 'promotion':
        return <PromotionPage onNext={noop} onPrev={noop} onHome={onClose} currentPage={2} totalPages={5} />;
      case 'tenyear':
        return <TenYearPage onNext={noop} onPrev={noop} onHome={onClose} currentPage={3} totalPages={5} />;
      case 'ending':
      default:
        return <EndingPage onPrev={noop} onHome={onClose} />;
    }
  };

  return (
    <div className="h-full w-full flex items-center justify-center">
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="relative h-full w-full rounded-xl overflow-hidden drop-shadow-2xl"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/10 hover:bg-white/20 text-white p-2 rounded-md border border-white/10"
          aria-label="Close preview"
        >
          <X size={18} />
        </button>

        {/* Render selected component */}
        <div className="h-full w-full bg-black/0">{renderComponent()}</div>
      </motion.div>
    </div>
  );
}
