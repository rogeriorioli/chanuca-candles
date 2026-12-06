import React from 'react';

// Chama feita de três folhas de papel sobrepostas.
const Flame = ({ className = '', animated = true }) => (
  <svg
    viewBox="0 0 24 40"
    aria-hidden="true"
    className={`${animated ? 'animate-flicker' : ''} ${className}`}
    style={{ transformOrigin: '50% 100%' }}
  >
    <path d="M12 1C17 11 22 19 22 28a10 10 0 0 1-20 0C2 19 7 11 12 1Z" fill="#ff7a1a" />
    <path d="M12 9c3.5 7 7 12 7 18a7 7 0 0 1-14 0c0-6 3.5-11 7-18Z" fill="#ffb52e" />
    <path d="M12 20c2 3.5 3.5 6 3.5 8.5a3.5 3.5 0 0 1-7 0c0-2.500 1.500-5 3.500-8.500Z" fill="#fff0b8" />
  </svg>
);

export default Flame;
