'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { RegistrationForm } from './RegistrationForm';

export const JoinCTA: React.FC = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [errorToast, setErrorToast] = useState<{ title: string; message: string } | null>(null);

  const handleSuccess = () => {
    setShowSuccessModal(true);
    setErrorToast(null);
  };

  const handleDuplicate = () => {
    setShowDuplicateModal(true);
    setErrorToast(null);
  };

  const handleError = (title: string, message: string) => {
    setErrorToast({ title, message });
    setTimeout(() => {
      setErrorToast(null);
    }, 5000);
  };

  return (
    <section id="join" className="relative z-10 py-24 px-6 max-w-7xl mx-auto">
      <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-[#8B5CF6]/40 p-8 md:p-16 text-center backdrop-blur-2xl overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.2)]">
        {/* Glow ambient background spotlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#8B5CF6]/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-14 h-14 mb-4 rounded-2xl bg-white/5 border border-white/10 p-2 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
            <Image
              src="/logo.png"
              alt="NEXFORZ Emblem"
              width={48}
              height={48}
              className="object-contain w-full h-full"
            />
          </div>

          <span className="text-xs font-mono tracking-widest text-[#8B5CF6] uppercase bg-white/5 border border-[#8B5CF6]/30 px-3 py-1 rounded-full">
            BECOME A MEMBER
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6 tracking-tight">
            Ready to Build the Future?
          </h2>

          <p className="mt-4 text-[#B3B3B3] text-sm md:text-base leading-relaxed mb-8">
            Reserve your spot for the inaugural orientation on <strong className="text-white">29.07.2026</strong>. Gain immediate access to engineering squads and project mentorship.
          </p>

          {/* Registration Form */}
          <RegistrationForm
            onSuccess={handleSuccess}
            onDuplicate={handleDuplicate}
            onError={handleError}
          />

          {/* Privacy Note */}
          <p className="mt-6 text-[11px] font-mono text-[#B3B3B3]/70 leading-relaxed max-w-md">
            Your information will only be used for NexForz orientation communication. We respect your privacy and will not share your details with third parties.
          </p>
        </div>
      </div>

      {/* Premium Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccessModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-10 w-full max-w-md p-8 rounded-3xl bg-[#0A0A0A] border border-[#8B5CF6]/50 shadow-[0_0_50px_rgba(139,92,246,0.3)] text-center overflow-hidden"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6] flex items-center justify-center text-3xl">
                🎉
              </div>

              <h3 className="text-2xl font-extrabold text-white mb-3 tracking-tight">
                Registration Successful
              </h3>

              <p className="text-sm text-[#B3B3B3] leading-relaxed mb-6">
                Thank you for registering for the NexForz SCT Chapter Orientation.
                <br />
                We'll contact you soon with further details.
              </p>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3.5 rounded-full bg-[#8B5CF6] text-white font-semibold text-sm shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] transition-all hover:scale-105"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modern Duplicate Registration Modal */}
      <AnimatePresence>
        {showDuplicateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDuplicateModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-10 w-full max-w-md p-8 rounded-3xl bg-[#0A0A0A] border border-[#8B5CF6]/50 shadow-[0_0_50px_rgba(139,92,246,0.3)] text-center overflow-hidden"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6] flex items-center justify-center text-2xl font-mono text-[#8B5CF6]">
                ℹ️
              </div>

              <h3 className="text-2xl font-extrabold text-white mb-3 tracking-tight">
                Already Registered
              </h3>

              <p className="text-sm text-[#B3B3B3] leading-relaxed mb-6">
                You have already registered for the NexForz SCT Chapter Orientation.
              </p>

              <button
                onClick={() => setShowDuplicateModal(false)}
                className="w-full py-3.5 rounded-full bg-[#8B5CF6] text-white font-semibold text-sm shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] transition-all hover:scale-105"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modern Error Toast */}
      <AnimatePresence>
        {errorToast && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm flex items-start gap-3 p-4 rounded-2xl bg-red-950/90 border border-red-500/50 backdrop-blur-xl text-white text-sm shadow-[0_0_30px_rgba(239,68,68,0.3)]"
          >
            <span className="text-red-400 font-bold text-base mt-0.5">⚠️</span>
            <div className="flex-1">
              <div className="font-bold text-white mb-0.5">{errorToast.title}</div>
              <div className="text-xs text-white/80 leading-relaxed">{errorToast.message}</div>
            </div>
            <button
              onClick={() => setErrorToast(null)}
              className="text-white/60 hover:text-white text-xs font-mono p-1"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
