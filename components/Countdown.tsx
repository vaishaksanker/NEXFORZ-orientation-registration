'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CountdownProps {
  targetDate?: string;
}

export const Countdown: React.FC<CountdownProps> = ({ targetDate = '2026-07-29T10:00:00' }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(targetDate).getTime();

    const update = () => {
      const now = new Date().getTime();
      const difference = Math.max(0, target - now);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!mounted) return null;

  const renderSegment = (val: number, label: string) => {
    const formatted = String(val).padStart(2, '0');
    return (
      <div className="flex flex-col items-center">
        <div className="relative bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-3 md:p-4 min-w-[65px] md:min-w-[85px] text-center shadow-[0_0_20px_rgba(139,92,246,0.15)] group hover:border-[#8B5CF6]/40 transition-all">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={formatted}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="block font-mono font-extrabold text-2xl md:text-4xl text-white tracking-wider"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent opacity-50" />
        </div>
        <span className="text-[10px] md:text-xs font-mono tracking-widest text-[#B3B3B3] uppercase mt-2">{label}</span>
      </div>
    );
  };

  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 my-6">
      {renderSegment(timeLeft.days, 'Days')}
      <span className="text-xl md:text-2xl font-mono text-[#8B5CF6] font-bold mb-6 animate-pulse">:</span>
      {renderSegment(timeLeft.hours, 'Hours')}
      <span className="text-xl md:text-2xl font-mono text-[#8B5CF6] font-bold mb-6 animate-pulse">:</span>
      {renderSegment(timeLeft.minutes, 'Mins')}
      <span className="text-xl md:text-2xl font-mono text-[#8B5CF6] font-bold mb-6 animate-pulse">:</span>
      {renderSegment(timeLeft.seconds, 'Secs')}
    </div>
  );
};
