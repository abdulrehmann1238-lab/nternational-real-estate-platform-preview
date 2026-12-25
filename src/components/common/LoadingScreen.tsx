import React, { useEffect, useState } from 'react';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 1250);
    const t2 = setTimeout(() => onComplete(), 1650);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F7F3] transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle architectural monogram */}
      <div className="mb-5 flex flex-col items-center animate-fade-in-up">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-4 text-[#B59A72]"
        >
          <rect x="4" y="4" width="32" height="32" stroke="currentColor" strokeWidth="1.2" />
          <path d="M11 28V12L20 21L29 12V28" stroke="#242723" strokeWidth="1.4" />
        </svg>
        <span className="font-display text-2xl tracking-[0.28em] font-semibold text-[#242723]">
          MERIDIAN
        </span>
        <span className="mt-1 text-[10px] tracking-[0.38em] uppercase text-[#74796F]">
          REAL ESTATE
        </span>
      </div>

      {/* Thin champagne loading line */}
      <div className="w-44 h-[1.5px] bg-[#DCD8CF] overflow-hidden rounded-full">
        <div className="h-full bg-[#B59A72] animate-loading-line" />
      </div>
    </div>
  );
};
