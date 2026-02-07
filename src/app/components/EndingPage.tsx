import { motion } from 'motion/react';
import { ChevronLeft, Home } from 'lucide-react';
import team from '../../assets/team.png';

interface EndingPageProps {
  onPrev: () => void;
  onHome: () => void;
}

export default function EndingPage({ onPrev, onHome }: EndingPageProps) {
  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: `url(${team})` }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.5) 20%, rgba(0,0,0,0.28) 40%, rgba(0,0,0,0.12) 65%, rgba(0,0,0,0) 100%)',
          }}
        />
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
            一起举杯
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-4xl text-white/90 mb-12 font-light"
          >
            为26年加油
          </motion.p>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl text-white/80 space-y-3 mb-16"
          >
            <p>回望25年，我们砥砺前行</p>
            <p>展望26年，我们继续奋进</p>
            <p className="text-2xl mt-6">让我们一起创造更辉煌的未来</p>
          </motion.div>

          {/* Cheers */}
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-4xl text-white/90 mb-16"
          >
            🥂 Cheers
          </motion.p>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="flex justify-center gap-4"
          >
            <button
              onClick={onPrev}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg flex items-center gap-2 border border-white/20 transition-all"
            >
              <ChevronLeft size={20} />
              <span>上一页</span>
            </button>
            <button
              onClick={onHome}
              className="bg-white/90 hover:bg-white text-gray-900 px-6 py-3 rounded-lg flex items-center gap-2 transition-all"
            >
              <Home size={20} />
              <span>回到首页</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}