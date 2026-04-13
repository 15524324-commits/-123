import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Level } from '../constants';
import Keyboard from './Keyboard';
import { sounds } from '../lib/sounds';
import confetti from 'canvas-confetti';
import { Trophy, ArrowLeft, Zap } from 'lucide-react';

interface GameProps {
  level: Level;
  onBack: () => void;
  onComplete: () => void;
}

export default function Game({ level, onBack, onComplete }: GameProps) {
  const [currentDataItemIndex, setCurrentDataItemIndex] = useState(0);
  const [currentIndexInPinyin, setCurrentIndexInPinyin] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentData = useMemo(() => level.data[currentDataItemIndex], [level, currentDataItemIndex]);
  const targetKey = useMemo(() => currentData.pinyin[currentIndexInPinyin] || ' ', [currentData, currentIndexInPinyin]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (isFinished) return;

    const key = e.key.toLowerCase();
    setActiveKey(key);
    setTimeout(() => setActiveKey(null), 100);

    if (!startTime) setStartTime(Date.now());

    if (key === targetKey) {
      sounds.playClick();
      const nextIndex = currentIndexInPinyin + 1;
      
      if (nextIndex >= currentData.pinyin.length) {
        // Word/Sentence item completed
        if (currentDataItemIndex + 1 >= level.data.length) {
          // Level completed
          setIsFinished(true);
          onComplete();
          sounds.playWin();
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#fbbf24', '#60a5fa', '#34d399', '#f87171']
          });
        } else {
          // Next item
          setCurrentDataItemIndex(prev => prev + 1);
          setCurrentIndexInPinyin(0);
          sounds.playGood();
        }
      } else {
        // Next character in pinyin
        setCurrentIndexInPinyin(nextIndex);
      }
    } else if (key.length === 1 || key === ' ') {
      // Wrong key
      sounds.playError();
      setMistakes(prev => prev + 1);
    }
  }, [currentIndexInPinyin, currentData, currentDataItemIndex, level, targetKey, isFinished, startTime, mistakes, onComplete]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const wpm = useMemo(() => {
    if (!startTime || !isFinished) return 0;
    const timeInMinutes = (Date.now() - startTime) / 60000;
    const totalChars = level.data.reduce((acc, item) => acc + item.pinyin.length, 0);
    return Math.round((totalChars / 5) / timeInMinutes);
  }, [startTime, isFinished, level]);

  const accuracy = useMemo(() => {
    const totalChars = level.data.reduce((acc, item) => acc + item.pinyin.length, 0);
    if (totalChars === 0) return 100;
    return Math.max(0, Math.round(((totalChars - mistakes) / totalChars) * 100));
  }, [mistakes, level]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-white">
      <div className="w-full max-w-5xl flex flex-col gap-12">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors font-bold text-slate-600"
          >
            <ArrowLeft size={20} /> 退出练习
          </button>
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-black text-slate-800">{level.name}</h2>
          </div>
          <div className="flex gap-4 min-w-[120px] justify-end">
            <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
              <Zap className="text-yellow-500" size={18} />
              <span className="font-bold text-slate-600">{mistakes}</span>
            </div>
          </div>
        </div>

        {/* Display Area - Pinyin and Chinese */}
        <div className="flex flex-col items-center gap-12 min-h-[240px] justify-center">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div 
                key={currentDataItemIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex flex-col items-center gap-6"
              >
                {/* Pinyin Row */}
                <div className="flex gap-4 text-5xl font-mono tracking-[0.2em] text-slate-700">
                  {currentData.pinyin.split('').map((char, i) => {
                    let color = 'text-slate-300';
                    if (i < currentIndexInPinyin) color = 'text-green-500';
                    if (i === currentIndexInPinyin) color = 'text-blue-500';
                    
                    return (
                      <motion.span 
                        key={i} 
                        className={`${color} relative inline-block min-w-[0.6em] text-center`}
                        animate={i === currentIndexInPinyin ? { y: [0, -5, 0] } : {}}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                        {i === currentIndexInPinyin && (
                          <motion.div 
                            layoutId="cursor"
                            className="absolute -bottom-2 left-0 right-0 h-1.5 bg-blue-400 rounded-full"
                          />
                        )}
                      </motion.span>
                    );
                  })}
                </div>

                {/* Chinese Character Row */}
                <div className="text-7xl font-serif text-slate-400 tracking-[0.5em] mt-4">
                  {currentData.text}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-6 text-center"
              >
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg mb-4">
                  <Trophy size={40} className="text-white" />
                </div>
                <h3 className="text-4xl font-black text-slate-800">练习完成！</h3>
                
                <div className="flex gap-12 mt-4">
                  <div className="text-center">
                    <div className="text-slate-400 font-bold text-sm uppercase mb-1">速度</div>
                    <div className="text-3xl font-black text-blue-600">{wpm} 字/分</div>
                  </div>
                  <div className="text-center">
                    <div className="text-slate-400 font-bold text-sm uppercase mb-1">准确率</div>
                    <div className="text-3xl font-black text-green-600">{accuracy}%</div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <button 
                    onClick={() => window.location.reload()}
                    className="px-8 py-3 bg-slate-100 rounded-full font-bold text-slate-600 hover:bg-slate-200 transition-all"
                  >
                    再练一次
                  </button>
                  <button 
                    onClick={onBack}
                    className="px-8 py-3 bg-blue-500 rounded-full font-bold text-white hover:bg-blue-600 shadow-lg shadow-blue-200 transition-all"
                  >
                    完成
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Keyboard with Hand Overlay */}
        {!isFinished && (
          <div className="mt-auto">
            <Keyboard activeKey={activeKey} targetKey={targetKey} />
          </div>
        )}
      </div>
    </div>
  );
}
