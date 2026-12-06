import React, { forwardRef } from 'react';
import Flame from './Flame';

const Candle = forwardRef(({ lit, disabled = false, height = 'h-28 md:h-36' }, ref) => (
  <div className="relative flex flex-col items-center justify-end w-full" ref={ref}>
    <div className="absolute bottom-full mb-0.5 w-[70%] max-w-[1.75rem] pointer-events-none">
      {lit && <Flame className="w-full animate-kindle origin-bottom" />}
    </div>
    <div className="w-0.5 h-2 bg-ink" />
    <div
      className={`w-[70%] max-w-[1.75rem] ${height} rounded-t-[2px] transition-colors duration-500 ${
        lit ? 'bg-paper' : disabled ? 'bg-arch-3' : 'bg-arch-4'
      }`}
      style={{ boxShadow: '0 6px 10px -4px rgba(5, 8, 30, 0.55)' }}
    />
  </div>
));

Candle.displayName = 'Candle';

export default Candle;
