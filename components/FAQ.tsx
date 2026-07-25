'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'Who can join NEXFORZ SCT CHAPTER?',
    answer: 'Any student at SCT with a passion for software development, hardware innovation, design, or algorithmic problem-solving can apply. Beginners and experienced builders are both welcome!',
  },
  {
    question: 'What happens during the Launch Event on 29.07.26?',
    answer: 'The launch event will introduce domain leads, unveil our flagship project grants, present live technical demonstrations, and open official squad allocations.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative z-10 py-24 px-6 max-w-5xl mx-auto border-t border-white/10">
      <div className="text-center mb-16">
        <span className="text-xs font-mono tracking-widest text-[#8B5CF6] uppercase bg-white/5 border border-[#8B5CF6]/30 px-3 py-1 rounded-full">
          QUESTIONS &amp; ANSWERS
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Frequently Asked <span className="text-[#8B5CF6]">Questions</span>
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-base md:text-lg text-white hover:text-[#8B5CF6] transition-colors"
              >
                <span>{faq.question}</span>
                <span className="text-[#8B5CF6] font-mono text-xl">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm text-[#B3B3B3] leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
