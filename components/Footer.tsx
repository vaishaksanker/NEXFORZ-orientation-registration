'use client';

import React from 'react';
import Image from 'next/image';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#0A0A0A] py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <a
          href="https://nexforz.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 group"
          title="Visit NexForz Official Web Page"
        >
          <div className="relative w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center p-0.5 overflow-hidden group-hover:border-[#8B5CF6]/50 transition-all">
            <Image
              src="/logo.png"
              alt="NEXFORZ Logo"
              width={28}
              height={28}
              className="object-contain w-full h-full"
            />
          </div>
          <div>
            <div className="font-bold text-white tracking-wider text-sm group-hover:text-[#8B5CF6] transition-colors">
              NEXFORZ
            </div>
            <div className="text-[10px] font-mono text-[#B3B3B3]">SCT CHAPTER &bull; ENGINEERING INNOVATION HUB</div>
          </div>
        </a>

        <div className="flex gap-6 text-xs text-[#B3B3B3]">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#roadmap" className="hover:text-white transition-colors">Roadmap</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          <a href="https://nexforz.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#8B5CF6] transition-colors font-semibold">NexForz Main Site &rarr;</a>
        </div>

        <div className="text-xs font-mono text-[#B3B3B3]/60">
          &copy; 2026 NEXFORZ SCT CHAPTER. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
