'use client';

import React from 'react';
import { motion } from 'framer-motion';

const timeline = [
  {
    phase: 'PHASE 01',
    date: '29 JULY 2026',
    title: 'Grand Inauguration & Keynote',
    desc: 'Official chapter unveiling and domain introduction keynotes.',
    highlight: true,
  },
  {
    phase: 'PHASE 02',
    date: 'AUGUST 2026',
    title: 'Domain Onboarding',
    desc: 'Initial student recruitments and registration procedures',
  },
  {
    phase: 'PHASE 03',
    date: 'SEPTEMBER 2026',
    title: 'Squad Formation & Project Sprint 1',
    desc: 'Cross-functional student teams form to build MVP projects backed by peer mentors.',
  }
];

export const Roadmap: React.FC = () => {
  return (
    <section id="roadmap" className="relative z-10 py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono tracking-widest text-[#8B5CF6] uppercase bg-white/5 border border-[#8B5CF6]/30 px-3 py-1 rounded-full">
          CHAPTER TIMELINE
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Roadmap to <span className="text-[#8B5CF6]">Launch &amp; Beyond</span>
        </h2>
        <p className="mt-4 text-[#B3B3B3] text-sm md:text-base">
          Our structured roadmap designed to take you from foundational understanding to shipping production software.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Central timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8B5CF6] via-white/20 to-transparent -translate-x-1/2 hidden sm:block" />

        <div className="space-y-12">
          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className={`relative flex flex-col md:flex-row items-start ${
                idx % 2 === 0 ? 'md:flex-row-reverse' : ''
              } gap-8`}
            >
              {/* Card content */}
              <div className="w-full md:w-1/2 p-6 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl hover:border-[#8B5CF6]/40 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-[#8B5CF6]">
                    {item.phase}
                  </span>
                  <span className="font-mono text-xs text-[#B3B3B3] bg-white/5 px-2.5 py-1 rounded-full">
                    {item.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs md:text-sm text-[#B3B3B3] leading-relaxed">{item.desc}</p>
              </div>

              {/* Node dot */}
              <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-[#0A0A0A] border-2 border-[#8B5CF6] shadow-[0_0_15px_#8B5CF6] hidden sm:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
