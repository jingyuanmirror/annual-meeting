import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

interface AwardsPageProps {
  onNext: () => void;
  onPrev: () => void;
  onHome: () => void;
}

const awards = [
  {
    name: '聚力领航奖',
    subtitle: 'LEADERSHIP EXCELLENCE',
    description: '善于分享，促进共同学习',
    winners: [
      { name: '曦征', avatar: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?w=400' },
      { name: '瑞图', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400' }
    ]
  },
  {
    name: '协作先锋奖',
    subtitle: 'COLLABORATION PIONEER',
    description: '跨界协同，高效推动项目落地',
    winners: [
      { name: '翩鸿', avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400' },
      { name: '赤墨', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400' }
    ]
  },
  {
    name: '微光创新奖',
    subtitle: 'INNOVATION SPARK',
    description: '以细微的创意点亮未来，以创新驱动发展',
    winners: [
      { name: '宵杨', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' },
      { name: '宵杨', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400' }
    ]
  },
  {
    name: '破土新竹奖',
    subtitle: 'RISING STAR',
    description: '勇于担当、勇于前进；积极学习，未来可期',
    winners: [
      { name: '孙磊', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400' },
      { name: '周欣', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' }
    ]
  }
];

export default function AwardsPage({ onNext, onPrev, onHome }: AwardsPageProps) {
  const [currentAward, setCurrentAward] = useState(0);
  const [flipped, setFlipped] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(awards.map((_, i) => [i, false]))
  );

  const toggleFlip = (index: number) => {
    setFlipped((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const nextAward = () => {
    setCurrentAward((prev) => (prev + 1) % awards.length);
  };

  const prevAward = () => {
    setCurrentAward((prev) => (prev - 1 + awards.length) % awards.length);
  };

  const getCardStyle = (index: number) => {
    // Normalize index difference so we get the shortest distance around the circular list
    let raw = index - currentAward;
    const half = Math.floor(awards.length / 2);
    while (raw > half) raw -= awards.length;
    while (raw < -half) raw += awards.length;

    // Positioning for nearby cards. For small lists (like 4 items) this will show
    // center, left, right and the far side card so users see all items.
    if (raw === 0) {
      return { transform: 'translateX(0%) scale(1)', opacity: 1, zIndex: 30 };
    }

    if (raw === 1) {
      return { transform: 'translateX(55%) scale(0.92)', opacity: 0.85, zIndex: 25 };
    }

    if (raw === -1) {
      return { transform: 'translateX(-55%) scale(0.92)', opacity: 0.85, zIndex: 25 };
    }

    // For lists with 4+ items, provide a visible "far" card on each side
    if (raw === 2) {
      return { transform: 'translateX(110%) scale(0.75)', opacity: 0.35, zIndex: 20 };
    }

    if (raw === -2) {
      return { transform: 'translateX(-110%) scale(0.75)', opacity: 0.35, zIndex: 20 };
    }

    // Anything further away is hidden
    return { transform: 'translateX(0%) scale(0.7)', opacity: 0, zIndex: 10 };
  };

  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1659277319138-bc5ea0b3377f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhd2FyZCUyMGNlcmVtb255JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzAzNzk2NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h1 className="text-5xl md:text-6xl font-light text-white mb-2">荣誉时刻</h1>
          <p className="text-white/80 text-lg">Excellence Recognition</p>
        </motion.div>

        {/* Award Carousel */}
        <div className="flex-1 flex items-center justify-center relative min-h-0">
          {/* Left Arrow */}
          <button
            onClick={prevAward}
            className="absolute left-8 z-40 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-4 rounded-full border border-white/20 transition-all"
          >
            <ChevronLeft size={32} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextAward}
            className="absolute right-8 z-40 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-4 rounded-full border border-white/20 transition-all"
          >
            <ChevronRight size={32} />
          </button>

          {/* Cards Container */}
          <div className="relative w-full max-w-2xl h-[450px]">
            {awards.map((award, index) => {
              const style = getCardStyle(index);
              const isActive = index === currentAward;
              const isFlipped = !!flipped[index];

              const flipContainerStyle: React.CSSProperties = {
                perspective: '1000px',
                width: '100%',
                height: '100%'
              };

              const flipInnerStyle: React.CSSProperties = {
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
                transition: 'transform 0.6s ease',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
              };

              const sideStyle: React.CSSProperties = {
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              };

              const backSideStyle: React.CSSProperties = {
                ...sideStyle,
                transform: 'rotateY(180deg)'
              };

              return (
                <motion.div
                  key={index}
                  animate={style}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full"
                  style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                >
                  <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl h-full flex flex-col justify-center">
                    {/* Award Title */}
                    <div className="text-center mb-6">
                      <p className="text-white/60 text-sm uppercase tracking-widest mb-2">
                        {award.subtitle}
                      </p>
                      <h2 className="text-4xl font-light text-white mb-3">{award.name}</h2>
                      <p className="text-white/80 text-base">{award.description}</p>
                    </div>

                    {/* Flippable Winners Area */}
                    <div style={flipContainerStyle} className="flex items-center justify-center">
                      <div style={flipInnerStyle}>
                        {/* Front (背面) - 隐藏头像和名字，显示翻转按钮 */}
                        <div style={sideStyle} className="px-8">
                          <button
                            onClick={() => toggleFlip(index)}
                            disabled={!isActive}
                            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg transition-all border border-white/20"
                          >
                            翻转查看
                          </button>
                        </div>

                        {/* Back (正面) - 显示头像和名字 */}
                        <div style={backSideStyle} className={`px-4 ${!isActive ? 'opacity-50' : 'opacity-100'}`}>
                          <div className={`flex justify-center gap-12 ${!isActive ? 'blur-md' : ''}`}>
                            {award.winners.map((winner) => (
                              <div key={winner.name} className="flex flex-col items-center">
                                <div className="w-28 h-28 rounded-full overflow-hidden mb-3 border-4 border-white/30 shadow-xl">
                                  <img src={winner.avatar} alt={winner.name} className="w-full h-full object-cover" />
                                </div>
                                <p className="text-white text-lg font-medium">{winner.name}</p>
                              </div>
                            ))}
                          </div>
                          {/* 翻回去按钮 */}
                          <div className="mt-6 flex justify-center">
                            <button
                              onClick={() => toggleFlip(index)}
                              disabled={!isActive}
                              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-lg transition-all border border-white/20"
                            >
                              收起
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 my-4">
          {awards.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentAward(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentAward ? 'bg-white w-8' : 'bg-white/40 w-2'
              }`}
            />
          ))}
        </div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4 pb-2"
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