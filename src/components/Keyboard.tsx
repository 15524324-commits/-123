import { motion, AnimatePresence } from 'motion/react';
import { KEYBOARD_LAYOUT, FINGER_MAP } from '../constants';
import { useRef, useEffect, useState } from 'react';

interface KeyboardProps {
  activeKey: string | null;
  targetKey: string | null;
}

export default function Keyboard({ activeKey, targetKey }: KeyboardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [keyPositions, setKeyPositions] = useState<Record<string, { x: number, y: number }>>({});

  useEffect(() => {
    if (containerRef.current) {
      const positions: Record<string, { x: number, y: number }> = {};
      const keys = containerRef.current.querySelectorAll('[data-key]');
      keys.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const containerRect = containerRef.current!.getBoundingClientRect();
        const key = el.getAttribute('data-key')!;
        positions[key] = {
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2
        };
      });
      setKeyPositions(positions);
    }
  }, []);

  const targetFingerInfo = targetKey ? FINGER_MAP[targetKey.toLowerCase()] : null;

  // Render a hand SVG with more realistic finger segments
  const HandOverlay = ({ side }: { side: 'left' | 'right' }) => {
    const isLeft = side === 'left';
    const fingers = isLeft ? ['pinky', 'ring', 'middle', 'index', 'thumb'] : ['thumb', 'index', 'middle', 'ring', 'pinky'];
    
    const restPositions: Record<string, string> = isLeft 
      ? { pinky: 'a', ring: 's', middle: 'd', index: 'f', thumb: 'space' }
      : { thumb: 'space', index: 'j', middle: 'k', ring: 'l', pinky: ';' };

    const wristX = isLeft ? 150 : 650;
    const wristY = 550;

    // Map Tailwind classes to Hex for SVG
    const colorMap: Record<string, string> = {
      'bg-pink-400': '#f472b6',
      'bg-orange-400': '#fb923c',
      'bg-yellow-400': '#facc15',
      'bg-green-400': '#4ade80',
      'bg-blue-400': '#60a5fa',
      'bg-indigo-400': '#818cf8',
      'bg-purple-400': '#a78bfa',
      'bg-rose-400': '#fb7185',
      'bg-slate-400': '#94a3b8'
    };

    const activeFingerInfo = activeKey ? FINGER_MAP[activeKey.toLowerCase()] : null;

    return (
      <svg className="absolute inset-0 pointer-events-none overflow-visible" style={{ zIndex: 50 }}>
        {/* Palm Area */}
        <motion.path
          d={isLeft 
            ? `M ${wristX-40} ${wristY} Q ${wristX} ${wristY-80} ${wristX+100} ${wristY-20} L ${wristX+80} ${wristY+40} Z`
            : `M ${wristX+40} ${wristY} Q ${wristX} ${wristY-80} ${wristX-100} ${wristY-20} L ${wristX-80} ${wristY+40} Z`
          }
          fill="#fef3c7"
          stroke="#f59e0b"
          strokeWidth="2"
          opacity="0.2"
        />

        {fingers.map((finger) => {
          const isTargetFinger = targetFingerInfo?.hand === side && targetFingerInfo?.finger === finger;
          const isActiveFinger = activeFingerInfo?.hand === side && activeFingerInfo?.finger === finger;
          
          // Use target key position if it's the target finger, otherwise use rest position
          // UNLESS it's currently being pressed (activeKey)
          const currentKeyForFinger = isActiveFinger && activeKey 
            ? activeKey.toLowerCase() 
            : isTargetFinger && targetKey 
              ? targetKey.toLowerCase() 
              : restPositions[finger];
          
          const targetPos = keyPositions[currentKeyForFinger];
          if (!targetPos) return null;

          const fingerColor = colorMap[FINGER_MAP[currentKeyForFinger]?.color] || '#cbd5e1';
          const knuckleX = isLeft 
            ? wristX + (fingers.indexOf(finger) * 25) - 40
            : wristX - (fingers.indexOf(finger) * 25) + 40;
          const knuckleY = wristY - 60;

          return (
            <motion.g key={finger}>
              {/* Finger segments */}
              <motion.path
                d={`M ${knuckleX} ${knuckleY} L ${targetPos.x} ${targetPos.y}`}
                fill="none"
                stroke={fingerColor}
                strokeWidth={isActiveFinger ? "24" : isTargetFinger ? "18" : "12"}
                strokeLinecap="round"
                opacity={isTargetFinger || isActiveFinger ? 1 : 0.3}
                animate={{
                  d: `M ${knuckleX} ${knuckleY} L ${targetPos.x} ${targetPos.y}`,
                  stroke: fingerColor,
                  strokeWidth: isActiveFinger ? 28 : isTargetFinger ? 20 : 12,
                  opacity: isTargetFinger || isActiveFinger ? 1 : 0.3,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
              
              {/* Fingertip indicator */}
              <motion.circle
                cx={targetPos.x}
                cy={targetPos.y}
                r={isActiveFinger ? "14" : isTargetFinger ? "10" : "6"}
                fill={fingerColor}
                animate={{
                  r: isActiveFinger ? [14, 18, 14] : isTargetFinger ? [10, 13, 10] : 6,
                  opacity: isTargetFinger || isActiveFinger ? 1 : 0.4
                }}
                transition={{ repeat: Infinity, duration: 1 }}
              />

              {/* Tap Ripple Effect */}
              <AnimatePresence>
                {isActiveFinger && (
                  <motion.circle
                    cx={targetPos.x}
                    cy={targetPos.y}
                    initial={{ r: 10, opacity: 0.8 }}
                    animate={{ r: 40, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    fill="none"
                    stroke={fingerColor}
                    strokeWidth="2"
                    transition={{ duration: 0.4 }}
                  />
                )}
              </AnimatePresence>
            </motion.g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="flex flex-col gap-6 items-center w-full max-w-5xl">
      <div 
        ref={containerRef}
        className="relative flex flex-col gap-2 p-6 bg-slate-100 rounded-3xl shadow-inner border-8 border-slate-200 w-full"
      >
        {KEYBOARD_LAYOUT.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-2">
            {row.map((key) => {
              const isTarget = targetKey?.toLowerCase() === key.toLowerCase();
              const isActive = activeKey?.toLowerCase() === key.toLowerCase();
              
              return (
                <motion.div
                  key={key}
                  data-key={key.toLowerCase()}
                  initial={false}
                  animate={{
                    scale: isActive ? 0.95 : 1,
                    backgroundColor: isActive 
                      ? '#fbbf24' 
                      : isTarget 
                        ? '#60a5fa' 
                        : '#ffffff',
                    color: (isActive || isTarget) ? '#ffffff' : '#475569',
                  }}
                  className={`
                    ${key === 'space' ? 'w-80' : 'w-14 h-14'}
                    flex items-center justify-center rounded-xl font-bold text-xl
                    shadow-[0_4px_0_0_rgba(0,0,0,0.1)]
                    border-2 border-slate-200
                    transition-colors duration-75
                    relative z-10
                  `}
                >
                  {key === 'space' ? '' : key.toUpperCase()}
                </motion.div>
              );
            })}
          </div>
        ))}
        
        <HandOverlay side="left" />
        <HandOverlay side="right" />
      </div>
    </div>
  );
}
