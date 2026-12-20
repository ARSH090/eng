"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { FloralCornerSVG, IslamicDivider } from "./IslamicDecorations";

export function CoupleSection() {
  return (
    <section
      id="couple"
      className="relative z-20 mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        whileHover={{ y: -4 }}
        className="group relative rounded-2xl border border-[#D8C6A0] bg-[#FFFFFF]/92 px-6 py-12 text-center shadow-[0_12px_38px_rgba(182,154,99,0.1)] transition-shadow duration-500 hover:border-[#B69A63] hover:shadow-[0_18px_48px_rgba(182,154,99,0.2)] sm:px-14 sm:py-16"
      >
        {/* Self-drawing ornamental inner gold border */}
        <svg
          className="pointer-events-none absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)]"
          aria-hidden="true"
        >
          <motion.rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="12"
            fill="none"
            stroke="#D8C6A0"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.8 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </svg>

        {/* Growing & Hovering Floral Corner Decorations */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="pointer-events-none absolute top-3 left-3 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
        >
          <FloralCornerSVG className="h-14 w-14 sm:h-20 sm:w-20" />
        </motion.div>
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="pointer-events-none absolute top-3 right-3 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2"
        >
          <FloralCornerSVG flipX className="h-14 w-14 sm:h-20 sm:w-20" />
        </motion.div>
        <FloralCornerSVG
          flipY
          className="pointer-events-none absolute bottom-3 left-3 h-14 w-14 sm:h-20 sm:w-20 transition-transform duration-500 group-hover:scale-105"
        />
        <FloralCornerSVG
          flipX
          flipY
          className="pointer-events-none absolute bottom-3 right-3 h-14 w-14 sm:h-20 sm:w-20 transition-transform duration-500 group-hover:scale-105"
        />

        {/* Soft Green Botanical Badge */}
        <div className="relative z-10 mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#A5B49A]/50 bg-[#F8F1E5]/70 px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-[#514633] uppercase">
          <Heart className="h-3.5 w-3.5 text-[#B69A63] fill-[#B69A63]/30 transition-transform duration-300 group-hover:scale-125" />
          <span>The Couple</span>
        </div>

        <h2 className="relative z-10 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold text-[#342D23] leading-snug">
          Two Hearts, One Beautiful Beginning
        </h2>

        <IslamicDivider className="my-5" />

        {/* Couple Names */}
        <div className="relative z-10 my-6 space-y-2">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="font-[family-name:var(--font-serif)] text-2xl sm:text-4xl font-semibold tracking-wide text-[#342D23]"
          >
            Kaynat Parveen
          </motion.p>
          <p className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl text-[#B69A63]">
            &amp;
          </p>
          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-[family-name:var(--font-serif)] text-2xl sm:text-4xl font-semibold tracking-wide text-[#342D23]"
          >
            Zeeshan Hasan Khan
          </motion.p>
        </div>

        {/* Romantic Message */}
        <p className="relative z-10 mx-auto max-w-2xl font-[family-name:var(--font-serif)] text-lg sm:text-xl italic leading-relaxed text-[#514633]">
          &ldquo;By the grace of Allah, two hearts are coming together to begin
          a beautiful new journey. Your presence and blessings will make this
          occasion even more special.&rdquo;
        </p>
      </motion.div>
    </section>
  );
}
