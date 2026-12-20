"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles, UserCheck } from "lucide-react";
import { FloralCornerSVG, IslamicDivider } from "./IslamicDecorations";

const EVENT_ROWS = [
  {
    icon: UserCheck,
    label: "Bride",
    value: "Kaynat Parveen",
  },
  {
    icon: UserCheck,
    label: "Groom",
    value: "Zeeshan Hasan Khan",
  },
  {
    icon: Calendar,
    label: "Date",
    value: "Sunday, 10 January 2027",
  },
  {
    icon: Clock,
    label: "Time",
    value: "1:00 PM",
  },
  {
    icon: MapPin,
    label: "Venue",
    value: "Surmila International, Sripur More, NH19, Ningha, Asansol, West Bengal",
  },
];

export function EventDetailsSection() {
  return (
    <section
      id="event-details"
      className="relative z-20 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        whileHover={{ y: -4 }}
        className="group relative overflow-hidden rounded-2xl border-2 border-[#B69A63]/65 bg-gradient-to-b from-[#FFFFFF] via-[#FFFCF5] to-[#F8F1E5]/75 px-6 py-12 shadow-[0_14px_40px_rgba(182,154,99,0.12)] transition-shadow duration-500 hover:border-[#B69A63] hover:shadow-[0_20px_52px_rgba(182,154,99,0.22)] sm:px-14 sm:py-16"
      >
        {/* Self-drawing inner gold border */}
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
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </svg>

        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="pointer-events-none absolute top-2 left-2 transition-transform duration-500 group-hover:scale-105"
        >
          <FloralCornerSVG className="h-14 w-14 sm:h-18 sm:w-18" />
        </motion.div>
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="pointer-events-none absolute top-2 right-2 transition-transform duration-500 group-hover:scale-105"
        >
          <FloralCornerSVG flipX className="h-14 w-14 sm:h-18 sm:w-18" />
        </motion.div>
        <FloralCornerSVG
          flipY
          className="pointer-events-none absolute bottom-2 left-2 h-14 w-14 sm:h-18 sm:w-18"
        />
        <FloralCornerSVG
          flipX
          flipY
          className="pointer-events-none absolute bottom-2 right-2 h-14 w-14 sm:h-18 sm:w-18"
        />

        <div className="relative z-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-[#B69A63]">
            <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase">
              Invitation Details
            </span>
            <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
          </div>

          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-[0.14em] text-[#342D23]">
            ENGAGEMENT CEREMONY
          </h2>

          <IslamicDivider className="my-5" />
        </div>

        {/* Details Grid */}
        <div className="relative z-10 mx-auto mt-6 max-w-2xl divide-y divide-[#D8C6A0]/50">
          {EVENT_ROWS.map((row, idx) => {
            const Icon = row.icon;
            return (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -14 : 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group/row flex flex-col items-center gap-1.5 py-4 text-center sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:text-left"
              >
                <div className="flex items-center gap-2.5 text-[#B69A63]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8C6A0] bg-[#FFFCF5] transition-transform duration-300 group-hover/row:scale-110 group-hover/row:rotate-6">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#514633]">
                    {row.label}
                  </span>
                </div>
                <p className="font-[family-name:var(--font-serif)] text-lg sm:text-xl font-medium text-[#342D23] sm:text-right max-w-md leading-snug">
                  {row.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
