"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import {
  CrescentMoonSVG,
  FloralCornerSVG,
  HangingLanternSVG,
  IslamicDivider,
  MosqueArchSilhouette,
} from "./IslamicDecorations";

function LetterReveal({
  text,
  baseDelay,
  className,
  isRevealed,
}: {
  text: string;
  baseDelay: number;
  className: string;
  isRevealed: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");

  return (
    <span
      className={`${className} inline-flex flex-wrap justify-center gap-x-[0.28em]`}
      aria-label={text}
    >
      {words.map((word, wordIdx) => {
        const wordOffset = words
          .slice(0, wordIdx)
          .reduce((sum, w) => sum + w.length + 1, 0);
        return (
          <span
            key={`${word}-${wordIdx}`}
            className="inline-block whitespace-nowrap"
          >
            {word.split("").map((char, charIdx) => {
              const delay = baseDelay + (wordOffset + charIdx) * 0.035;
              return (
                <motion.span
                  key={`${char}-${charIdx}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={
                    isRevealed
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 12 }
                  }
                  transition={{
                    duration: 0.35,
                    delay,
                    ease: "easeOut",
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

export function HeroSection({ isRevealed = true }: { isRevealed?: boolean }) {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToInvitation = () => {
    const target = document.getElementById("couple");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 py-14 sm:px-6 sm:py-16"
    >
      {/* Hanging lanterns (left & right) */}
      <div className="pointer-events-none absolute top-0 left-3 sm:left-10 md:left-20 z-10">
        <HangingLanternSVG
          chainHeight={42}
          className="h-28 w-12 sm:h-36 sm:w-16 animate-gentle-swing"
        />
      </div>
      <div className="pointer-events-none absolute top-0 right-3 sm:right-10 md:right-20 z-10">
        <HangingLanternSVG
          chainHeight={60}
          className="h-32 w-12 sm:h-40 sm:w-16 animate-gentle-swing-delayed"
        />
      </div>

      {/* Glowing Floating Crescent Moon */}
      <div className="pointer-events-none absolute top-14 right-14 sm:top-20 sm:right-28 md:right-36 z-10 opacity-90">
        <CrescentMoonSVG className="h-12 w-12 sm:h-16 sm:w-16 animate-moon-glow" />
      </div>

      {/* Subtle Mosque Arch Silhouette behind hero card */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-55">
        <MosqueArchSilhouette className="h-[92%] max-h-[760px] w-auto max-w-[92vw]" />
      </div>

      {/* Main Invitation Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
        className="relative z-20 mx-auto w-full max-w-2xl rounded-2xl border border-[#D8C6A0]/80 bg-[#FFFCF5]/90 px-5 py-10 text-center shadow-[0_14px_45px_rgba(182,154,99,0.14)] backdrop-blur-[2px] transition-shadow duration-500 hover:shadow-[0_20px_55px_rgba(182,154,99,0.22)] sm:px-10 sm:py-14"
      >
        {/* Growing Floral Corners */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={isRevealed ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="pointer-events-none absolute top-1.5 left-1.5"
        >
          <FloralCornerSVG className="h-14 w-14 sm:h-20 sm:w-20" />
        </motion.div>
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={isRevealed ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="pointer-events-none absolute top-1.5 right-1.5"
        >
          <FloralCornerSVG flipX className="h-14 w-14 sm:h-20 sm:w-20" />
        </motion.div>
        <FloralCornerSVG
          flipY
          className="pointer-events-none absolute bottom-1.5 left-1.5 h-14 w-14 sm:h-20 sm:w-20"
        />
        <FloralCornerSVG
          flipX
          flipY
          className="pointer-events-none absolute bottom-1.5 right-1.5 h-14 w-14 sm:h-20 sm:w-20"
        />

        {/* Bismillah Calligraphy + Text */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-3"
        >
          <p
            dir="rtl"
            lang="ar"
            className="font-[family-name:var(--font-arabic)] text-xl sm:text-2xl text-[#B69A63] mb-1.5"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="font-[family-name:var(--font-display)] text-[11px] sm:text-xs font-semibold tracking-[0.24em] text-[#B69A63] uppercase">
            BISMILLAHIR RAHMANIR RAHEEM
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-[family-name:var(--font-serif)] italic text-base sm:text-lg text-[#514633]"
        >
          With the Blessings of Allah
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="mt-1 text-xs sm:text-sm tracking-[0.16em] uppercase text-[#514633]/85"
        >
          Together with their families • Introducing
        </motion.p>

        {/* Decorative Islamic Arch Framing Around Couple Names */}
        <div className="relative mx-auto my-6 w-full max-w-md overflow-hidden px-7 py-8 sm:my-8 sm:px-10 sm:py-10">
          {/* Self-drawing Gold Arch Frame Border */}
          <svg
            viewBox="0 0 360 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <motion.path
              d="M180 6 C228 16, 290 22, 350 42 L350 214 L10 214 L10 42 C70 22, 132 16, 180 6 Z"
              fill="#F8F1E5"
              fillOpacity="0.45"
              stroke="#B69A63"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={isRevealed ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.4, delay: 0.35, ease: "easeInOut" }}
            />
            <motion.path
              d="M180 14 C224 24, 284 29, 342 48 L342 206 L18 206 L18 48 C76 29, 136 24, 180 14 Z"
              fill="none"
              stroke="#D8C6A0"
              strokeWidth="0.9"
              strokeDasharray="3 3"
              initial={{ opacity: 0 }}
              animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
            />
          </svg>

          {/* Traveling Golden Sparkle Sweep Across the Names */}
          {isRevealed && !shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: "-120%" }}
              animate={{ x: "220%" }}
              transition={{
                duration: 2.2,
                delay: 1.15,
                repeat: Infinity,
                repeatDelay: 5,
                ease: "easeInOut",
              }}
              style={{
                clipPath: "polygon(50% 3%, 97% 20%, 97% 97%, 3% 97%, 3% 20%)",
              }}
              className="pointer-events-none absolute inset-0 z-20 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-[#D8C6A0]/30 to-transparent"
            />
          )}

          <div className="relative z-10 flex flex-col items-center">
            <h1 className="text-gold-glow">
              <LetterReveal
                text="KAYNAT PARVEEN"
                baseDelay={0.48}
                isRevealed={isRevealed}
                className="font-[family-name:var(--font-serif)] text-2xl sm:text-4xl md:text-[42px] font-semibold tracking-[0.04em] text-[#342D23] leading-tight"
              />
            </h1>

            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={
                isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }
              }
              transition={{ duration: 0.6, delay: 0.95 }}
              className="my-2 flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#B69A63]/65" />
              <span className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl text-[#B69A63]">
                &amp;
              </span>
              <span className="h-[1px] w-8 bg-[#B69A63]/65" />
            </motion.div>

            <h2 className="text-gold-glow">
              <LetterReveal
                text="ZEESHAN HASAN KHAN"
                baseDelay={1.0}
                isRevealed={isRevealed}
                className="font-[family-name:var(--font-serif)] text-2xl sm:text-4xl md:text-[42px] font-semibold tracking-[0.04em] text-[#342D23] leading-tight"
              />
            </h2>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.45 }}
          className="mx-auto max-w-md font-[family-name:var(--font-serif)] text-base sm:text-xl text-[#514633] leading-relaxed"
        >
          Request the pleasure of your presence at their Engagement Ceremony
        </motion.p>

        <IslamicDivider className="my-4" />

        {/* Date & Time */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.8, delay: 1.55 }}
          className="space-y-1"
        >
          <p className="font-[family-name:var(--font-display)] text-lg sm:text-2xl font-semibold tracking-[0.18em] text-[#342D23]">
            10 JANUARY 2027
          </p>
          <p className="font-[family-name:var(--font-sans)] text-xs sm:text-sm font-medium tracking-[0.22em] text-[#B69A63] uppercase">
            SUNDAY | 1:00 PM
          </p>
        </motion.div>

        {/* Gold CTA Button with Glow & Shimmer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="mt-7 sm:mt-8"
        >
          <motion.button
            type="button"
            onClick={handleScrollToInvitation}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B69A63] bg-gradient-to-r from-[#B69A63] via-[#C6AB76] to-[#B69A63] px-8 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.2em] text-white uppercase shadow-[0_8px_24px_rgba(182,154,99,0.3)] transition-all duration-300 hover:shadow-[0_12px_34px_rgba(182,154,99,0.48)] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="animate-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <Sparkles className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            <span className="relative z-10">VIEW INVITATION</span>
            <ChevronDown className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
