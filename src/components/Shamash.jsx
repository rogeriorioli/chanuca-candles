import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import Flame from './Flame';

const Shamash = ({ onDrag, onActivate, isLit = true }) => {
  const controls = useAnimation();

  return (
    <motion.div
      drag={isLit}
      dragConstraints={{ left: -300, right: 300, top: -300, bottom: 300 }}
      dragElastic={0.1}
      dragMomentum={false}
      whileDrag={{ scale: 1.08, zIndex: 50 }}
      onDrag={(event, info) => onDrag && onDrag(info)}
      onDragEnd={() => controls.start({ x: 0, y: 0 })}
      animate={controls}
      role="button"
      tabIndex={isLit ? 0 : -1}
      aria-disabled={!isLit}
      aria-label="Shamash: arraste até uma vela para acendê-la, ou pressione Enter para acender a próxima"
      onKeyDown={(e) => {
        if (isLit && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onActivate && onActivate();
        }
      }}
      className={`relative flex flex-col items-center touch-none ${isLit ? 'cursor-grab active:cursor-grabbing' : ''}`}
      style={{ zIndex: 20 }}
    >
      <div className="absolute bottom-full mb-0.5 w-7">
        {isLit && <Flame className="w-full" />}
      </div>
      <div className="w-0.5 h-2 bg-ink" />
      <div
        className="w-8 h-36 md:h-44 rounded-t-[2px] bg-flame-middle"
        style={{ boxShadow: '0 8px 14px -4px rgba(5, 8, 30, 0.6)' }}
      />
    </motion.div>
  );
};

export default Shamash;
