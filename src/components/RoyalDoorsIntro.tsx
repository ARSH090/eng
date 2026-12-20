"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FlyingBirds } from "./FlyingBirds";
import { FloralCornerSVG, HangingLanternSVG } from "./IslamicDecorations";

interface RoyalDoorsIntroProps {
  onOpened: () => void;
}

const DOOR_SPARKLES = [
  { top: "14%", left: "14%", delay: "0s" },
  { top: "20%", right: "15%", delay: "0.8s" },
  { top: "46%", left: "8%", delay: "1.5s" },
  { top: "52%", right: "9%", delay: "0.4s" },
  { top: "76%", left: "16%", delay: "1.1s" },
  { top: "78%", right: "18%", delay: "1.9s" },
];

const CAMERA_BURST_PETALS = [
  { x: -160, y: -140, rot: -120, color: "#E5B2B6", delay: 0.15 },
  { x: 170, y: -120, rot: 140, color: "#FFFFFF", delay: 0.2 },
  { x: -210, y: 40, rot: -85, color: "#F3D1D4", delay: 0.25 },
  { x: 200, y: 70, rot: 95, color: "#E5B2B6", delay: 0.18 },
  { x: -110, y: 180, rot: -150, color: "#FFFFFF", delay: 0.3 },
  { x: 130, y: 175, rot: 160, color: "#D8C6A0", delay: 0.22 },
  { x: 0, y: -190, rot: 60, color: "#F3D1D4", delay: 0.28 },
  { x: -40, y: 200, rot: -70, color: "#E5B2B6", delay: 0.32 },
];

function DoorPanelPattern({ side }: { side: "left" | "right" }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#F9F0DF] via-[#F2E3C9] to-[#E8D4B2] p-2 sm:p-3.5">
      {/* Ornate Carved Gold Bevel Frame */}
      <div className="relative flex h-full w-full flex-col justify-between border-2 border-[#B69A63] bg-[#FAF3E6]/70 p-2 sm:p-3 shadow-[inset_0_0_24px_rgba(182,154,99,0.22)]">
        {/* Studded Gold Border Accent along center seam */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-2 ${
            side === "left" ? "right-1" : "left-1"
          } flex flex-col justify-around`}
        >
          {[0, 1, 2, 3, 4, 5].map((dot) => (
            <span
              key={dot}
              className="h-1.5 w-1.5 rounded-full bg-[#B69A63]/75 shadow-xs"
            />
          ))}
        </div>

        {/* Intricate Islamic geometric SVG lattice */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id={`door-lattice-${side}`}
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M28 0 L56 28 L28 56 L0 28 Z"
                fill="none"
                stroke="#B69A63"
                strokeWidth="0.9"
                strokeOpacity="0.55"
              />
              <rect
                x="17"
                y="17"
                width="22"
                height="22"
                fill="none"
                stroke="#B69A63"
                strokeWidth="0.85"
                strokeOpacity="0.55"
              />
              <rect
                x="17"
                y="17"
                width="22"
                height="22"
                transform="rotate(45 28 28)"
                fill="none"
                stroke="#B69A63"
                strokeWidth="0.85"
                strokeOpacity="0.55"
              />
              <circle cx="28" cy="28" r="3" fill="#B69A63" fillOpacity="0.45" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#door-lattice-${side})`} />
        </svg>

        {/* Top Arched Medallion Panel with 8-pointed Star Rosette */}
        <div className="relative z-10 flex h-[34%] w-full items-center justify-center rounded-t-full border-2 border-[#B69A63]/80 bg-gradient-to-b from-[#FFFCF5]/80 to-[#F8F1E5]/55 shadow-inner">
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            className="opacity-80"
            aria-hidden="true"
          >
            <rect
              x="11"
              y="11"
              width="22"
              height="22"
              stroke="#B69A63"
              strokeWidth="1.2"
              fill="#FFFCF5"
            />
            <rect
              x="11"
              y="11"
              width="22"
              height="22"
              transform="rotate(45 22 22)"
              stroke="#B69A63"
              strokeWidth="1.2"
              fill="none"
            />
            <circle cx="22" cy="22" r="4" fill="#B69A63" fillOpacity="0.7" />
          </svg>
        </div>

        {/* Center Ornamental Divider + Royal Brass Ring Knocker */}
        <div
          className={`relative z-20 flex items-center ${
            side === "left"
              ? "justify-end pr-2 sm:pr-4"
              : "justify-start pl-2 sm:pl-4"
          }`}
        >
          <div className="flex flex-col items-center">
            <div className="flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-[#9A7E48] bg-gradient-to-br from-[#F7E8C8] via-[#C9AE7A] to-[#9A7E48] shadow-md">
              <div className="h-2.5 w-2.5 rounded-full bg-[#FFFCF5]" />
            </div>
            <div className="-mt-1.5 h-8 w-8 sm:h-10 sm:w-10 rounded-full border-[3.5px] border-[#B69A63] shadow-[0_3px_10px_rgba(182,154,99,0.45)]" />
          </div>
        </div>

        {/* Bottom Carved Rectangular Panel with Diamond Medallion */}
        <div className="relative z-10 flex h-[34%] w-full items-center justify-center border-2 border-[#B69A63]/80 bg-gradient-to-t from-[#FFFCF5]/75 to-[#F8F1E5]/50 shadow-inner">
          <div className="h-10 w-10 rotate-45 border border-[#B69A63]/75 bg-[#FFFCF5]/60 flex items-center justify-center">
            <div className="h-4 w-4 border border-[#B69A63]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function RoyalDoorsIntro({ onOpened }: RoyalDoorsIntroProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    const delay = shouldReduceMotion ? 350 : 1450;
    window.setTimeout(() => {
      setIsDismissed(true);
      onOpened();
    }, delay);
  };

  return (
    <AnimatePresence>
      {!isDismissed && (
        <motion.div
          key="royal-doors-intro"
          initial={{ opacity: 1, scale: 1 }}
          animate={
            isOpening
              ? {
                  scale: shouldReduceMotion ? 1 : 1.16,
                  opacity: 0,
                }
              : { opacity: 1, scale: 1 }
          }
          transition={{
            duration: shouldReduceMotion ? 0.35 : 0.75,
            delay: shouldReduceMotion ? 0 : 0.75,
            ease: "easeInOut",
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFCF5] via-[#FAF0DF] to-[#EFE0C5]"
        >
          {/* Subtle Islamic background pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
          >
            <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="gate-bg-grid"
                  width="90"
                  height="90"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M45 0 L90 45 L45 90 L0 45 Z"
                    fill="none"
                    stroke="#D8C6A0"
                    strokeWidth="0.8"
                  />
                  <circle cx="45" cy="45" r="3" fill="#B69A63" fillOpacity="0.3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#gate-bg-grid)" />
            </svg>
          </div>

          {/* Flying birds in background */}
          <FlyingBirds variant="local" />

          {/* Hanging Golden Lanterns on both sides */}
          <div className="pointer-events-none absolute top-0 left-3 sm:left-12 z-20">
            <HangingLanternSVG
              chainHeight={45}
              className="h-28 w-12 sm:h-40 sm:w-16 animate-gentle-swing"
            />
          </div>
          <div className="pointer-events-none absolute top-0 right-3 sm:right-12 z-20">
            <HangingLanternSVG
              chainHeight={58}
              className="h-32 w-12 sm:h-44 sm:w-16 animate-gentle-swing-delayed"
            />
          </div>

          {/* Twinkling golden particles around the doorway */}
          {DOOR_SPARKLES.map((s, i) => (
            <svg
              key={i}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              style={{
                top: s.top,
                left: s.left,
                right: s.right,
                animationDelay: s.delay,
              }}
              className="animate-sparkle pointer-events-none absolute z-20"
              aria-hidden="true"
            >
              <path
                d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
                fill="#B69A63"
                fillOpacity="0.8"
              />
            </svg>
          ))}

          {/* Ornate Mughal Architectural Arch Framing the Palace Doors */}
          <div className="relative z-10 flex h-[88dvh] w-[94vw] max-w-2xl flex-col items-center justify-center">
            {/* Top Finial Crest */}
            <div
              aria-hidden="true"
              className="relative z-20 -mb-3 flex flex-col items-center"
            >
              <div className="h-4 w-4 rotate-45 border-2 border-[#B69A63] bg-[#FFFCF5] shadow-sm" />
              <div className="h-3 w-[2px] bg-[#B69A63]" />
            </div>

            {/* Outer Mughal Pillar & Arch Frame */}
            <div className="relative flex h-full w-full items-center justify-center rounded-t-[240px] border-[3px] border-[#B69A63] bg-gradient-to-b from-[#FAF2E4] via-[#FFFCF5] to-[#EFE1C6] p-3 shadow-[0_24px_70px_rgba(182,154,99,0.32)] sm:rounded-t-[320px] sm:p-5">
              {/* Decorative Mughal Spandrel Filigree at top corners */}
              <FloralCornerSVG className="pointer-events-none absolute bottom-2 left-2 z-20 h-14 w-14 sm:h-20 sm:w-20" flipY />
              <FloralCornerSVG className="pointer-events-none absolute bottom-2 right-2 z-20 h-14 w-14 sm:h-20 sm:w-20" flipX flipY />

              {/* Inner Gold Arch Opening */}
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-t-[224px] border-2 border-[#B69A63]/80 bg-[#FFFCF5] shadow-inner sm:rounded-t-[304px]">
                {/* Soft Golden Light Behind the Doors */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    isOpening
                      ? { scale: 2.6, opacity: 1 }
                      : { scale: [0.95, 1.08, 0.95], opacity: [0.6, 0.88, 0.6] }
                  }
                  transition={
                    isOpening
                      ? { duration: 1.1, ease: "easeOut" }
                      : { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(255,248,225,1) 0%, rgba(216,198,160,0.75) 42%, rgba(255,252,245,0.12) 78%)",
                  }}
                />

                {/* Royal Doors Container with Perspective */}
                <div
                  className="relative z-10 flex h-full w-full"
                  style={{ perspective: "1500px" }}
                >
                  {/* Left Palace Door */}
                  <motion.div
                    initial={{ rotateY: 0 }}
                    animate={isOpening ? { rotateY: -108 } : { rotateY: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left center" }}
                    className="h-full w-1/2 border-r-2 border-[#B69A63]/85 shadow-lg"
                  >
                    <DoorPanelPattern side="left" />
                  </motion.div>

                  {/* Right Palace Door */}
                  <motion.div
                    initial={{ rotateY: 0 }}
                    animate={isOpening ? { rotateY: 108 } : { rotateY: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "right center" }}
                    className="h-full w-1/2 border-l-2 border-[#B69A63]/85 shadow-lg"
                  >
                    <DoorPanelPattern side="right" />
                  </motion.div>
                </div>

                {/* Glowing Golden Seam Light between doors */}
                {!isOpening && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 z-15 w-1 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFFDF5] to-transparent opacity-80 blur-[1px]"
                  />
                )}

                {/* Petals flying toward camera on open */}
                {isOpening &&
                  !shouldReduceMotion &&
                  CAMERA_BURST_PETALS.map((p, idx) => (
                    <motion.svg
                      key={idx}
                      viewBox="0 0 24 24"
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 0, rotate: 0 }}
                      animate={{
                        x: p.x,
                        y: p.y,
                        scale: 2.3,
                        opacity: [0, 0.95, 0],
                        rotate: p.rot,
                      }}
                      transition={{
                        duration: 1.05,
                        delay: p.delay,
                        ease: "easeOut",
                      }}
                      className="pointer-events-none absolute z-30 h-7 w-7"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2 C17 7, 19 15, 12 22 C5 15, 7 7, 12 2 Z"
                        fill={p.color}
                      />
                    </motion.svg>
                  ))}

                {/* Ornate Center Invitation Crest & CTA Button */}
                <motion.div
                  animate={
                    isOpening
                      ? { opacity: 0, scale: 0.92 }
                      : { opacity: 1, scale: 1 }
                  }
                  transition={{ duration: 0.4 }}
                  className="absolute inset-x-4 z-30 mx-auto max-w-md rounded-2xl border-2 border-[#B69A63] bg-gradient-to-b from-[#FFFFFF]/96 via-[#FFFCF5]/96 to-[#F8F1E5]/95 px-5 py-7 text-center shadow-[0_18px_50px_rgba(81,70,51,0.22)] backdrop-blur-sm sm:px-9 sm:py-9"
                >
                  {/* Inner dashed filigree border */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-[#D8C6A0]"
                  />

                  <FloralCornerSVG className="pointer-events-none absolute top-1.5 left-1.5 h-10 w-10 sm:h-12 sm:w-12" />
                  <FloralCornerSVG flipX className="pointer-events-none absolute top-1.5 right-1.5 h-10 w-10 sm:h-12 sm:w-12" />
                  <FloralCornerSVG flipY className="pointer-events-none absolute bottom-1.5 left-1.5 h-10 w-10 sm:h-12 sm:w-12" />
                  <FloralCornerSVG flipX flipY className="pointer-events-none absolute bottom-1.5 right-1.5 h-10 w-10 sm:h-12 sm:w-12" />

                  <p
                    dir="rtl"
                    lang="ar"
                    className="relative z-10 font-[family-name:var(--font-arabic)] text-xl sm:text-2xl text-[#B69A63] mb-1"
                  >
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </p>
                  <p className="relative z-10 font-[family-name:var(--font-display)] text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#B69A63] uppercase">
                    BISMILLAHIR RAHMANIR RAHEEM
                  </p>

                  <div className="relative z-10 my-3.5 flex items-center justify-center gap-2">
                    <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#B69A63]" />
                    <span className="h-2 w-2 rotate-45 bg-[#B69A63]" />
                    <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#B69A63]" />
                  </div>

                  <h1 className="relative z-10 font-[family-name:var(--font-serif)] text-2xl sm:text-4xl font-semibold text-[#342D23] leading-snug">
                    An Invitation to Celebrate Love
                  </h1>

                  <p className="relative z-10 mt-2 font-[family-name:var(--font-serif)] italic text-base sm:text-lg text-[#514633]">
                    Kaynat Parveen &amp; Zeeshan Hasan Khan
                  </p>

                  <div className="relative z-10 mt-6">
                    <motion.button
                      type="button"
                      onClick={handleOpen}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B69A63] bg-gradient-to-r from-[#B69A63] via-[#C9AE7A] to-[#B69A63] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.18em] text-white uppercase shadow-[0_8px_28px_rgba(182,154,99,0.45)] transition-shadow duration-300 hover:shadow-[0_12px_38px_rgba(182,154,99,0.65)] cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className="animate-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      />
                      <Sparkles className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                      <span className="relative z-10">OPEN YOUR INVITATION</span>
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
