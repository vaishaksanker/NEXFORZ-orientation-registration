'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Countdown } from './Countdown';

export const Hero: React.FC = () => {
  const [sceneIndex, setSceneIndex] = useState(1);

  useEffect(() => {
    const timers = [
      setTimeout(() => setSceneIndex(2), 2200), // Scene 2 at 2.2s
      setTimeout(() => setSceneIndex(3), 4400), // Scene 3 at 4.4s
      setTimeout(() => setSceneIndex(4), 5800), // Scene 4 at 5.8s
      setTimeout(() => setSceneIndex(5), 7200), // Final reveal scene
    ];

    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden z-10">
      {/* Glow Backdrop Spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full text-center relative z-20 flex flex-col items-center">
        {/* Top Tag badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 text-xs md:text-sm font-mono tracking-widest text-[#B3B3B3]"
        >
          <Image src="/logo.png" alt="NEXFORZ" width={16} height={16} className="object-contain" />
          <span>NEXFORZ SCT CHAPTER &bull; INAUGURAL LAUNCH</span>
        </motion.div>

        {/* Scene 1 & 2 Opening Statements */}
        {sceneIndex < 4 && (
          <div className="min-h-[220px] flex flex-col items-center justify-center my-4">
            {sceneIndex >= 1 && (
              <motion.h2
                initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                transition={{ duration: 1 }}
                className="text-2xl md:text-4xl font-medium tracking-tight text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] max-w-2xl"
              >
                MOST STUDENTS WAIT FOR OPPORTUNITIES...
              </motion.h2>
            )}

            {sceneIndex >= 2 && (
              <motion.h1
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1.08, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, type: 'spring', stiffness: 120 }}
                className="text-4xl md:text-7xl font-extrabold tracking-tight mt-6 text-[#8B5CF6] drop-shadow-[0_0_35px_rgba(139,92,246,0.8)]"
              >
                WE BUILD THEM.
              </motion.h1>
            )}
          </div>
        )}

        {/* Main Hero Reveal (Scene 4 & Beyond) */}
        {sceneIndex >= 4 && (
          <motion.div
            initial={{ opacity: 0, scale: 1.15, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center w-full"
          >
            {/* Logo & Chapter Title with high-tech border */}
            <div className="relative p-6 md:p-10 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl shadow-[0_0_50px_rgba(139,92,246,0.15)] mb-8 max-w-4xl w-full group hover:border-[#8B5CF6]/50 transition-all duration-500 flex flex-col items-center">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 bg-[#0A0A0A] border border-[#8B5CF6]/40 rounded-full text-[10px] font-mono text-[#8B5CF6] tracking-widest">
                OFFICIAL INNOVATION HUB
              </div>

              {/* Logo Emblem */}
              <div className="relative w-24 h-24 mb-4 rounded-2xl bg-white/5 border border-white/10 p-3 shadow-[0_0_30px_rgba(139,92,246,0.4)] group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/logo.png"
                  alt="NEXFORZ SCT Emblem"
                  fill
                  className="object-contain p-2"
                />
              </div>

              <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-2">
                NEXFORZ
              </h1>
              <div className="text-lg sm:text-2xl md:text-3xl font-mono tracking-[0.25em] text-[#8B5CF6] uppercase font-bold">
                SCT CHAPTER
              </div>

              <p className="mt-6 text-base md:text-xl text-[#B3B3B3] max-w-2xl mx-auto font-light leading-relaxed">
                ENGINEERING THE FUTURE. TOGETHER.
              </p>

              {/* Highlight bullet points */}
              <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs md:text-sm font-mono text-white/80">
                <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2">
                  <span className="text-[#8B5CF6]">&bull;</span> Build Real Projects
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2">
                  <span className="text-[#8B5CF6]">&bull;</span> Learn From Peers
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2">
                  <span className="text-[#8B5CF6]">&bull;</span> Gain Practical Mastery
                </span>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="w-full max-w-2xl mb-10">
              <div className="text-xs font-mono text-[#B3B3B3] tracking-widest uppercase mb-2">
                OFFICIAL CHAPTER ORIENTATION & LAUNCH
              </div>
              <div className="text-lg md:text-xl font-bold font-mono text-white mb-2">
                29.07.2026
              </div>
              <Countdown targetDate="2026-07-29T10:00:00" />
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a
                href="#join"
                className="px-8 py-4 rounded-full bg-[#8B5CF6] text-white font-semibold text-base shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:shadow-[0_0_45px_rgba(139,92,246,0.8)] hover:scale-105 transition-all text-center flex items-center justify-center gap-2 group"
              >
                JOIN THE MOVEMENT
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href="#about"
                className="px-8 py-4 rounded-full bg-white/5 border border-white/15 text-white font-semibold text-base hover:bg-white/10 hover:border-white/30 hover:scale-105 transition-all text-center flex items-center justify-center gap-2 backdrop-blur-md"
              >
                LEARN MORE
              </a>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Hero;
