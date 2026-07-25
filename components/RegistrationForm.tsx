'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { validateRegistrationForm, FormData, FormErrors } from '@/utils/validation';
import { submitRegistration } from '@/services/api';

interface RegistrationFormProps {
  onSuccess: () => void;
  onDuplicate: () => void;
  onError: (title: string, message: string) => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSuccess,
  onDuplicate,
  onError,
}) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    classYear: '',
    phone: '',
    email: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;

    const validationErrors = validateRegistrationForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await submitRegistration({
        name: formData.name.trim(),
        class: formData.classYear.trim(),
        phone: formData.phone.trim().replace(/[\s-]/g, ''),
        email: formData.email.trim(),
      });

      if (response.duplicate) {
        // Do NOT clear form on duplicate
        onDuplicate();
      } else if (response.success) {
        // Clear form fields on successful registration
        setFormData({
          name: '',
          classYear: '',
          phone: '',
          email: '',
        });
        onSuccess();
      } else {
        onError(
          'Submission Failed',
          'Something went wrong while submitting your registration. Please try again.'
        );
      }
    } catch (err) {
      console.error('Registration submission error:', err);
      onError(
        'Submission Failed',
        'Something went wrong while submitting your registration. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto flex flex-col gap-5 text-left">
      {/* Full Name */}
      <div className="relative group">
        <label className="block text-xs font-mono text-[#B3B3B3] mb-1 font-medium tracking-wide">
          Full Name <span className="text-[#8B5CF6]">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Gauri Sree"
            disabled={isSubmitting}
            className={`w-full px-4 py-3 rounded-2xl bg-white/[0.03] backdrop-blur-md border ${
              errors.name ? 'border-red-500/80 focus:border-red-500' : 'border-[#8B5CF6]/30 focus:border-[#8B5CF6]'
            } text-white placeholder-[#B3B3B3]/40 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-[#8B5CF6]/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.3)] disabled:opacity-50`}
          />
        </div>
        {errors.name && <span className="text-[11px] font-mono text-red-400 mt-1 block">{errors.name}</span>}
      </div>

      {/* Class / Year */}
      <div className="relative group">
        <label className="block text-xs font-mono text-[#B3B3B3] mb-1 font-medium tracking-wide">
          Class / Year <span className="text-[#8B5CF6]">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            name="classYear"
            value={formData.classYear}
            onChange={handleChange}
            placeholder="e.g. R5C,T3B"
            disabled={isSubmitting}
            className={`w-full px-4 py-3 rounded-2xl bg-white/[0.03] backdrop-blur-md border ${
              errors.classYear ? 'border-red-500/80 focus:border-red-500' : 'border-[#8B5CF6]/30 focus:border-[#8B5CF6]'
            } text-white placeholder-[#B3B3B3]/40 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-[#8B5CF6]/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.3)] disabled:opacity-50`}
          />
        </div>
        {errors.classYear && <span className="text-[11px] font-mono text-red-400 mt-1 block">{errors.classYear}</span>}
      </div>

      {/* Phone Number */}
      <div className="relative group">
        <label className="block text-xs font-mono text-[#B3B3B3] mb-1 font-medium tracking-wide">
          Phone Number <span className="text-[#8B5CF6]">*</span>
        </label>
        <div className="relative">
          <input
            type="tel"
            name="phone"
            maxLength={10}
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            disabled={isSubmitting}
            className={`w-full px-4 py-3 rounded-2xl bg-white/[0.03] backdrop-blur-md border ${
              errors.phone ? 'border-red-500/80 focus:border-red-500' : 'border-[#8B5CF6]/30 focus:border-[#8B5CF6]'
            } text-white placeholder-[#B3B3B3]/40 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-[#8B5CF6]/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.3)] disabled:opacity-50`}
          />
        </div>
        {errors.phone && <span className="text-[11px] font-mono text-red-400 mt-1 block">{errors.phone}</span>}
      </div>

      {/* College Email (Optional) */}
      <div className="relative group">
        <div className="flex justify-between items-center mb-1">
          <label className="block text-xs font-mono text-[#B3B3B3] font-medium tracking-wide">
            College Email
          </label>
          <span className="text-[10px] font-mono text-[#B3B3B3]/60">(Optional)</span>
        </div>
        <div className="relative">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@sctce.ac.in"
            disabled={isSubmitting}
            className={`w-full px-4 py-3 rounded-2xl bg-white/[0.03] backdrop-blur-md border ${
              errors.email ? 'border-red-500/80 focus:border-red-500' : 'border-[#8B5CF6]/30 focus:border-[#8B5CF6]'
            } text-white placeholder-[#B3B3B3]/40 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-[#8B5CF6]/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.3)] disabled:opacity-50`}
          />
        </div>
        {errors.email && <span className="text-[11px] font-mono text-red-400 mt-1 block">{errors.email}</span>}
      </div>

      {/* Apply Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ y: isSubmitting ? 0 : -2 }}
        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
        className="mt-3 relative overflow-hidden w-full py-4 rounded-full bg-[#8B5CF6] text-white font-semibold text-base shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:shadow-[0_0_45px_rgba(139,92,246,0.8)] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed group"
      >
        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {isSubmitting ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="font-mono text-sm tracking-wider">Submitting...</span>
          </>
        ) : (
          <>
            <span className="relative z-10">Apply Now</span>
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </>
        )}
      </motion.button>
    </form>
  );
};
