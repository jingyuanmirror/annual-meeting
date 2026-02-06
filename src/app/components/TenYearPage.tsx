import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

interface TenYearPageProps {
  onNext: () => void;
  onPrev: () => void;
  onHome: () => void;
}

const tenYearMembers = [
  { name: '王志华', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', years: '2015-2025' },
  { name: '李秀英', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', years: '2015-2025' },
  { name: '张国强', avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400', years: '2015-2025' },
  { name: '刘雅文', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400', years: '2015-2025' }
];

export default function TenYearPage({ onNext, onPrev, onHome }: TenYearPageProps) {
  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1729798997904-d50ef609ac00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbm5pdmVyc2FyeSUyMG1pbGVzdG9uZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzcwMzc5NjY3fDA&ixlib=rb-4.1.0&q=80&w=1080"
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
          <h1 className="text-5xl md:text-6xl font-light text-white mb-2">十年馨</h1>
          <p className="text-white/80 text-lg">Ten Years of Dedication</p>
          <p className="text-white/70 text-base mt-2">感恩相伴 · 致敬十年</p>
        </motion.div>

        {/* Ten Year Members */}
        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl w-full">
            {tenYearMembers.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 flex flex-col items-center"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-3 border-white/30">
                  <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-medium text-white mb-2">{person.name}</h3>
                <div className="text-white/70 text-sm mb-2">{person.years}</div>
                <div className="text-3xl font-bold text-white/90">10</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-white/80 text-lg italic">
            "十年风雨同舟，十年携手并肩，感恩有你，未来可期"
          </p>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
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
