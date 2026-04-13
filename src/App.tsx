import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LEVELS, Level } from './constants';
import Game from './components/Game';
import { Play, Star, Lock, Keyboard as KeyboardIcon, Trophy } from 'lucide-react';

export default function App() {
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);

  const handleLevelComplete = () => {
    if (selectedLevel) {
      setCompletedLevels(prev => [...new Set([...prev, selectedLevel.id])]);
    }
  };

  if (selectedLevel) {
    return (
      <Game 
        level={selectedLevel} 
        onBack={() => setSelectedLevel(null)}
        onComplete={handleLevelComplete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col items-center p-8 md:p-16 overflow-y-auto">
      {/* Hero Section */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-3 bg-white px-6 py-2 rounded-full shadow-sm mb-6 border-2 border-yellow-200">
          <KeyboardIcon className="text-orange-500" size={24} />
          <span className="font-black text-orange-600 uppercase tracking-widest text-sm">打字大冒险</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-slate-800 tracking-tight mb-4">
          小手打字 <span className="text-orange-500">大冒险</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 font-bold max-w-2xl mx-auto">
          准备好成为打字高手了吗？从最基础的按键开始，在趣味游戏中掌握键盘！
        </p>
      </motion.div>

      {/* Level Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {LEVELS.map((level, index) => {
          const isLocked = index > 0 && !completedLevels.includes(LEVELS[index - 1].id);
          const isCompleted = completedLevels.includes(level.id);

          return (
            <motion.div
              key={level.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={!isLocked ? { y: -10, scale: 1.02 } : {}}
              className={`
                relative group cursor-pointer
                bg-white rounded-[2.5rem] p-8 shadow-xl border-4
                ${isLocked ? 'border-slate-100 opacity-75 grayscale' : 'border-white hover:border-orange-200'}
                transition-all duration-300
              `}
              onClick={() => !isLocked && setSelectedLevel(level)}
            >
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className={`
                    w-16 h-16 rounded-3xl flex items-center justify-center text-2xl font-black
                    ${isLocked ? 'bg-slate-100 text-slate-400' : 'bg-orange-100 text-orange-600'}
                  `}>
                    {level.id}
                  </div>
                  {isCompleted && (
                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                      <Trophy size={24} />
                    </div>
                  )}
                  {isLocked && (
                    <div className="bg-slate-100 p-2 rounded-full text-slate-400">
                      <Lock size={24} />
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-2xl font-black text-slate-800 mb-1">{level.name}</h3>
                  <p className="text-slate-500 font-bold">{level.description}</p>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  {[1, 2, 3].map(s => (
                    <Star 
                      key={s} 
                      size={20} 
                      className={isCompleted ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'} 
                    />
                  ))}
                </div>

                {!isLocked && (
                  <div className="mt-4 flex items-center gap-2 text-orange-500 font-black group-hover:gap-4 transition-all">
                    立即开始 <Play size={20} fill="currentColor" />
                  </div>
                )}
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur-xl" />
            </motion.div>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="mt-24 text-slate-400 font-bold text-center">
        <p>© 2024 小手打字大冒险 - 让学习变得更有趣</p>
      </footer>
    </div>
  );
}
