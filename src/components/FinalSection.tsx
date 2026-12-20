"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeartHandshake } from "lucide-react";
import { FlyingBirds } from "./FlyingBirds";
import {
  FloralCornerSVG,
  HangingLanternSVG,
  IslamicDivider,
} from "./IslamicDecorations";

export function FinalSection() {
  return (
    <footer className="relative z-20 mt-8 overflow-hidden">
      <section className="relative mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24">
        {/* Final celebration flying birds */}
        <FlyingBirds variant="local" />

        {/* Glowing swinging lanterns flanking the final celebration */}
        <div className="pointer-events-none absolute top-0 left-2 sm:left-8 z-10 opacity-90">
          <HangingLanternSVG
            chainHeight={36}
            className="h-24 w-10 sm:h-32 sm:w-14 animate-gentle-swing"
          />
        </div>
        <div className="pointer-events-none absolute top-0 right-2 sm:right-8 z-10 opacity-90">
          <HangingLanternSVG
            chainHeight={46}
            className="h-28 w-10 sm:h-36 sm:w-14 animate-gentle-swing-delayed"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          whileHover={{ y: -4 }}
          className="group relative z-20 overflow-hidden rounded-2xl border border-[#D8C6A0] bg-[#FFFCF5]/95 px-6 py-14 text-center shadow-[0_14px_40px_rgba(182,154,99,0.12)] transition-shadow duration-500 hover:border-[#B69A63] hover:shadow-[0_20px_52px_rgba(182,154,99,0.2)] sm:px-14 sm:py-16"
        >
          {/* Twinkling golden celebration sparkles */}
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            className="animate-sparkle pointer-events-none absolute top-8 left-16"
            aria-hidden="true"
          >
            <path
              d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
              fill="#B69A63"
              fillOpacity="0.65"
            />
          </svg>
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            style={{ animationDelay: "1.1s" }}
            className="animate-sparkle pointer-events-none absolute top-10 right-16"
            aria-hidden="true"
          >
            <path
              d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
              fill="#B69A63"
              fillOpacity="0.65"
            />
          </svg>

          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute top-2 left-2 transition-transform duration-500 group-hover:scale-105"
          >
            <FloralCornerSVG className="h-14 w-14 sm:h-20 sm:w-20" />
          </motion.div>
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="pointer-events-none absolute top-2 right-2 transition-transform duration-500 group-hover:scale-105"
          >
            <FloralCornerSVG flipX className="h-14 w-14 sm:h-20 sm:w-20" />
          </motion.div>
          <FloralCornerSVG
            flipY
            className="pointer-events-none absolute bottom-2 left-2 h-14 w-14 sm:h-20 sm:w-20"
          />
          <FloralCornerSVG
            flipX
            flipY
            className="pointer-events-none absolute bottom-2 right-2 h-14 w-14 sm:h-20 sm:w-20"
          />

          <motion.div
            whileHover={{ rotate: 8, scale: 1.1 }}
            className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#A5B49A]/60 bg-[#F8F1E5] text-[#B69A63]"
          >
            <HeartHandshake className="h-5 w-5" />
          </motion.div>

          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold text-[#342D23]">
            Your Presence Is Our Greatest Gift
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-[family-name:var(--font-serif)] text-lg sm:text-xl italic leading-relaxed text-[#514633]">
            We would be honoured to have you join us and bless the beginning of
            this beautiful journey.
          </p>

          <IslamicDivider className="my-7" />

          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#B69A63] uppercase">
              With Love &amp; Regards
            </p>
            <p className="font-[family-name:var(--font-serif)] text-lg sm:text-xl text-[#514633]">
              The Families of
            </p>
            <p className="text-gold-glow font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold text-[#342D23]">
              Kaynat Parveen &amp; Zeeshan Hasan Khan
            </p>
          </div>
        </motion.div>
      </section>

      {/* Islamic Geometric Ornamental Footer Strip */}
      <div className="border-t border-[#D8C6A0]/70 bg-[#F8F1E5]/90 pt-6 pb-20 sm:pb-8 text-center">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-2 px-4">
          <svg
            width="180"
            height="18"
            viewBox="0 0 180 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="9"
              x2="68"
              y2="9"
              stroke="#D8C6A0"
              strokeWidth="1"
            />
            <rect
              x="84"
              y="3"
              width="12"
              height="12"
              stroke="#B69A63"
              strokeWidth="1"
            />
            <rect
              x="84"
              y="3"
              width="12"
              height="12"
              transform="rotate(45 90 9)"
              stroke="#B69A63"
              strokeWidth="1"
            />
            <circle cx="90" cy="9" r="2" fill="#B69A63" />
            <line
              x1="112"
              y1="9"
              x2="180"
              y2="9"
              stroke="#D8C6A0"
              strokeWidth="1"
            />
          </svg>
          <p className="text-xs tracking-[0.14em] text-[#514633]/80 uppercase">
            10 January 2027 • Asansol, West Bengal
          </p>
        </div>
      </div>
    </footer>
  );
}
