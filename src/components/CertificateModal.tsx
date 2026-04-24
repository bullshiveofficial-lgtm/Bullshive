"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string | null;
}

export default function CertificateModal({ isOpen, onClose, imageUrl }: CertificateModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && imageUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-2xl p-4 md:p-10"
          onClick={onClose}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white/40 hover:text-white transition-all p-3 z-[10001] bg-white/5 hover:bg-white/10 rounded-full border border-white/10 group focus:outline-none"
            aria-label="Close modal"
          >
            <svg 
              className="w-8 h-8 md:w-10 md:h-10 transition-transform group-hover:rotate-90 duration-300" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative max-w-[95vw] max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Container with premium frame */}
            <div className="relative p-1.5 md:p-2 bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-2xl md:rounded-[2rem] shadow-[0_0_100px_rgba(0,0,0,0.8),0_0_50px_rgba(239,68,68,0.1)] overflow-hidden">
              <img
                src={imageUrl}
                alt="Certificate Verification"
                className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-xl md:rounded-[1.5rem] block border border-white/10 shadow-2xl"
                style={{ minWidth: "280px" }}
              />
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
