'use client';

import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: (
      <svg className="w-6 h-6 text-[#8B5CF6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Practical Project Building',
    description: 'Bypass textbook theory. Collaborate on real-world web apps, AI pipelines, smart contracts, and hardware prototypes.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#8B5CF6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Peer Mentorship & Squads',
    description: 'Work in cross-functional engineering squads. Senior builders guide newcomers through code reviews and architecture design.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#8B5CF6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Hackathons & Grants',
    description: 'Participate in internal hackathons, capture-the-flag events, and secure funding for high-impact innovation ideas.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#8B5CF6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Industry standard Stack',
    description: 'Master tools used by Tesla, Linear, Stripe, and Vercel—Next.js, Rust, Docker, PyTorch, Solidity, and Kubernetes.',
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative z-10 py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono tracking-widest text-[#8B5CF6] uppercase bg-white/5 border border-[#8B5CF6]/30 px-3 py-1 rounded-full">
          OUR MISSION &amp; CULTURE
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Not Just Another Student Club. <br />
          <span className="text-[#8B5CF6]">An Engineering Incubator.</span>
        </h2>
        <p className="mt-4 text-[#B3B3B3] text-base md:text-lg leading-relaxed">
          NEXFORZ SCT CHAPTER bridges the gap between academic skills and experience
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md hover:border-[#8B5CF6]/50 hover:bg-white/[0.04] transition-all duration-300 group shadow-[0_0_30px_rgba(0,0,0,0.5)]"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#8B5CF6]/20 transition-all">
              {feat.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#8B5CF6] transition-colors">
              {feat.title}
            </h3>
            <p className="text-[#B3B3B3] text-sm leading-relaxed">
              {feat.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
