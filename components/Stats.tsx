'use client';

import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '500+', label: 'ACTIVE STUDENT ENGINEERS', desc: 'Building across top technical domains' },
  { value: '10+', label: 'REAL-WORLD SHIPPED PROJECTS', desc: 'Production-ready software & hardware' },
  { value: '100%', label: 'PEER-DRIVEN INNOVATION', desc: 'Zero fluff. Practical execution.' },
];

export const Stats: React.FC = () => {
  return (
    <section className="relative z-10 py-16 px-6 max-w-7xl mx-auto border-y border-white/10 my-12 bg-white/[0.01]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="flex flex-col items-center sm:items-start text-center sm:text-left p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#8B5CF6]/30 transition-all hover:bg-white/[0.04]"
          >
            <span className="text-4xl md:text-5xl font-extrabold font-mono text-white mb-2 tracking-tight text-gradient">
              {stat.value}
            </span>
            <span className="text-xs font-mono tracking-wider font-bold text-[#8B5CF6] uppercase mb-1">
              {stat.label}
            </span>
            <span className="text-xs text-[#B3B3B3] font-light">
              {stat.desc}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
