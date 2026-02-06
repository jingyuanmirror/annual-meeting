import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface HomePageProps {
  onNext: () => void;
}

export default function HomePage({ onNext }: HomePageProps) {
  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=1600&q=80"
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-center max-w-5xl"
        >
          {/* Main Title */}
          <h1 className="text-7xl md:text-8xl font-light text-white mb-6 tracking-tight">
            25年产品中心月会
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            拥抱AI转型，驱动创新未来
            <br />
            Crafting innovation through AI transformation
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="bg-white/90 hover:bg-white text-gray-900 px-10 py-4 rounded-lg text-lg font-medium transition-all shadow-xl flex items-center gap-2 mx-auto"
          >
            <span>开始</span>
            <ChevronRight size={24} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
