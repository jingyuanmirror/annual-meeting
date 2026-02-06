import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import firstAvatar from '../../assets/first-avatar.png';
import chimo from '../../assets/chimo.jpg';
import pianhong from '../../assets/pianhong.jpg';

interface PromotionPageProps {
  onNext: () => void;
  onPrev: () => void;
  onHome: () => void;
}

const promotions = [
  { name: '赤墨', avatar: pianhong, position: 'P14 → P15' },
  { name: '翩鸿', avatar: chimo, position: 'P14 → P15' },
  { name: '宵杨', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', position: 'P11 → P12' }
];

export default function PromotionPage({ onNext, onPrev, onHome }: PromotionPageProps) {
  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1768508951262-42931f7ad924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBzdWNjZXNzJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzcwMzc5NjY3fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl md:text-6xl font-light text-white mb-2">晋升荣耀榜</h1>
          <p className="text-white/80 text-lg">Career Advancement</p>
        </motion.div>

        {/* Promotions Grid */}
        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl w-full mx-auto justify-center">
            {promotions.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 flex flex-col items-center w-full max-w-xs mx-auto"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mb-3 border-2 border-white/30">
                  <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-white font-medium mb-2">{person.name}</h3>
                <div className="text-white/70 text-sm">{person.position}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-6 mt-12"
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
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg flex items-center gap-2 border border-white/20 transition-all"
          >
            <Home size={20} />
          </button>
          <button
            onClick={onNext}
            className="bg-white/90 hover:bg-white text-gray-900 px-6 py-3 rounded-lg flex items-center gap-2 transition-all"
          >
            <span>下一页</span>
            <ChevronRight size={20} />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
