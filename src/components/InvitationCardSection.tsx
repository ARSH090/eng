"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Sparkles, X, ZoomIn } from "lucide-react";
import {
  CrescentMoonSVG,
  FloralCornerSVG,
  HangingLanternSVG,
  IslamicDivider,
} from "./IslamicDecorations";

const CARD_SPARKLES = [
  { top: "14%", left: "6%", delay: "0s" },
  { top: "20%", right: "7%", delay: "0.9s" },
  { top: "52%", left: "4%", delay: "1.6s" },
  { top: "58%", right: "4%", delay: "0.5s" },
  { bottom: "16%", left: "8%", delay: "1.2s" },
  { bottom: "18%", right: "8%", delay: "2.0s" },
];

export function InvitationCardSection() {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <section
      id="invitation-card"
      className="relative z-20 mx-auto max-w-5xl px-3 py-12 sm:px-6 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-3xl border-2 border-[#B69A63]/75 bg-gradient-to-b from-[#FFFFFF] via-[#FFFCF5] to-[#F8F1E5]/85 px-4 py-12 text-center shadow-[0_18px_55px_rgba(182,154,99,0.16)] sm:px-10 sm:py-16"
      >
        {/* Self-drawing ornate inner gold border */}
        <svg
          className="pointer-events-none absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)]"
          aria-hidden="true"
        >
          <motion.rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="18"
            fill="none"
            stroke="#D8C6A0"
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </svg>

        {/* Swinging Golden Lanterns flanking the section */}
        <div className="pointer-events-none absolute top-0 left-2 sm:left-8 z-10 opacity-90">
          <HangingLanternSVG
            chainHeight={36}
            className="h-24 w-10 sm:h-36 sm:w-14 animate-gentle-swing"
          />
        </div>
        <div className="pointer-events-none absolute top-0 right-2 sm:right-8 z-10 opacity-90">
          <HangingLanternSVG
            chainHeight={48}
            className="h-28 w-10 sm:h-40 sm:w-14 animate-gentle-swing-delayed"
          />
        </div>

        {/* Floating Crescent Moon accent */}
        <div className="pointer-events-none absolute top-14 right-14 sm:right-24 z-10 opacity-75 hidden sm:block">
          <CrescentMoonSVG className="h-12 w-12 animate-moon-glow" />
        </div>

        {/* Twinkling Golden Sparkles */}
        {CARD_SPARKLES.map((s, idx) => (
          <svg
            key={idx}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            style={{
              top: s.top,
              bottom: s.bottom,
              left: s.left,
              right: s.right,
              animationDelay: s.delay,
            }}
            className="animate-sparkle pointer-events-none absolute z-10"
            aria-hidden="true"
          >
            <path
              d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
              fill="#B69A63"
              fillOpacity="0.7"
            />
          </svg>
        ))}

        {/* Four Royal Floral Corners */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="pointer-events-none absolute top-2 left-2 transition-transform duration-500 group-hover:scale-105"
        >
          <FloralCornerSVG className="h-14 w-14 sm:h-24 sm:w-24" />
        </motion.div>
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="pointer-events-none absolute top-2 right-2 transition-transform duration-500 group-hover:scale-105"
        >
          <FloralCornerSVG flipX className="h-14 w-14 sm:h-24 sm:w-24" />
        </motion.div>
        <FloralCornerSVG
          flipY
          className="pointer-events-none absolute bottom-2 left-2 h-14 w-14 sm:h-24 sm:w-24 transition-transform duration-500 group-hover:scale-105"
        />
        <FloralCornerSVG
          flipX
          flipY
          className="pointer-events-none absolute bottom-2 right-2 h-14 w-14 sm:h-24 sm:w-24 transition-transform duration-500 group-hover:scale-105"
        />

        {/* Section Heading */}
        <div className="relative z-10">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#D8C6A0] bg-[#FFFCF5] px-4 py-1 text-[#B69A63] shadow-xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
              Royal Keepsake Card
            </span>
            <Sparkles className="h-3.5 w-3.5" />
          </div>

          <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-semibold text-[#342D23]">
            Official Invitation Card
          </h2>

          <IslamicDivider className="my-5" />
        </div>

        {/* Enlarged, Decorative Framed Card */}
        <div className="relative z-10 mx-auto mt-6 w-full max-w-2xl">
          {/* Warm golden radial halo behind card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-3xl opacity-70 blur-xl"
            style={{
              background:
                "radial-gradient(circle, rgba(216,198,160,0.55) 0%, rgba(255,252,245,0) 72%)",
            }}
          />

          {/* Ornate Double-Gold Frame */}
          <motion.div
            whileHover={{ scale: 1.015, y: -4 }}
            transition={{ duration: 0.35 }}
            onClick={() => setIsZoomed(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsZoomed(true);
              }
            }}
            aria-label="Enlarge invitation card"
            className="relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#B69A63] bg-gradient-to-br from-[#FAF2E4] via-[#FFFCF5] to-[#EFE1C6] p-2.5 sm:p-4 shadow-[0_20px_55px_rgba(81,70,51,0.2)]"
          >
            {/* Inner dashed gold filigree border */}
            <div className="relative overflow-hidden rounded-xl border border-[#B69A63]/60">
              <Image
                src="/invitation-card.jpg"
                alt="Luxury Islamic Engagement Invitation Card for Kaynat Parveen and Zeeshan Hasan Khan"
                width={1200}
                height={1500}
                priority
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
              />

              {/* Subtle golden light sweep */}
              <div
                aria-hidden="true"
                className="animate-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />

              {/* Tap to Enlarge pill */}
              <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#B69A63]/80 bg-[#FFFCF5]/92 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#342D23] uppercase shadow-md backdrop-blur-xs">
                <ZoomIn className="h-3.5 w-3.5 text-[#B69A63]" />
                <span>Tap to Enlarge</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Download CTA */}
        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="/invitation-card.jpg"
            download="Kaynat-Zeeshan-Engagement-Invitation.jpg"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group/btn relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B69A63] bg-gradient-to-r from-[#B69A63] via-[#C6AB76] to-[#B69A63] px-8 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.2em] text-white uppercase shadow-[0_8px_24px_rgba(182,154,99,0.3)] transition-all duration-300 hover:shadow-[0_12px_34px_rgba(182,154,99,0.48)]"
          >
            <span
              aria-hidden="true"
              className="animate-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <Download className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
            <span className="relative z-10">SAVE INVITATION CARD</span>
          </motion.a>
        </div>
      </motion.div>

      {/* Fullscreen Zoom Lightbox */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#342D23]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92dvh] max-w-2xl overflow-auto rounded-2xl border-2 border-[#B69A63] bg-[#FFFCF5] p-2 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Close enlarged card"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#B69A63] bg-[#FFFCF5]/95 text-[#342D23] shadow-md hover:bg-[#F8F1E5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <Image
                src="/invitation-card.jpg"
                alt="Enlarged Islamic Engagement Invitation Card"
                width={1200}
                height={1500}
                className="h-auto w-full rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
