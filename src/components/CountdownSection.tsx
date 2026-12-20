"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { IslamicDivider } from "./IslamicDecorations";

// Target: 10 January 2027, 1:00 PM IST (Asia/Kolkata, UTC+05:30)
const EVENT_TIMESTAMP_MS = Date.parse("2027-01-10T13:00:00+05:30");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isEventStarted: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = EVENT_TIMESTAMP_MS - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isEventStarted: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isEventStarted: false };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 0);

    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(timer);
    };
  }, []);

  const units = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Minutes", value: timeLeft?.minutes ?? 0 },
    { label: "Seconds", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <section
      id="countdown"
      className="relative z-20 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-18 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative overflow-hidden rounded-2xl border border-[#D8C6A0]/85 bg-[#F8F1E5]/80 px-5 py-10 shadow-[0_10px_32px_rgba(182,154,99,0.1)] sm:px-10 sm:py-12"
      >
        {/* Decorative animated golden particles */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          className="animate-sparkle pointer-events-none absolute top-5 left-6"
          aria-hidden="true"
        >
          <path
            d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
            fill="#B69A63"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          style={{ animationDelay: "1.4s" }}
          className="animate-sparkle pointer-events-none absolute bottom-5 right-6"
          aria-hidden="true"
        >
          <path
            d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
            fill="#B69A63"
            fillOpacity="0.6"
          />
        </svg>

        <p className="text-xs font-semibold tracking-[0.22em] text-[#B69A63] uppercase">
          Counting Down To The Celebration
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-serif)] text-2xl sm:text-4xl font-semibold text-[#342D23]">
          Until We Gather Together
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#514633]/85">
          10 January 2027 • 1:00 PM IST (Asia/Kolkata)
        </p>

        <IslamicDivider className="my-5" />

        {timeLeft?.isEventStarted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-4 inline-flex items-center gap-3 rounded-xl border border-[#B69A63] bg-[#FFFCF5] px-6 py-5 shadow-sm"
          >
            <Sparkles className="h-5 w-5 text-[#B69A63]" />
            <p className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold text-[#342D23]">
              Today is the Day! Celebrate With Us.
            </p>
            <Sparkles className="h-5 w-5 text-[#B69A63]" />
          </motion.div>
        ) : (
          <div className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {units.map((unit) => {
              const formatted =
                timeLeft !== null ? String(unit.value).padStart(2, "0") : "--";
              return (
                <motion.div
                  key={unit.label}
                  whileHover={{ y: -4, scale: 1.03 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#D8C6A0] bg-[#FFFCF5] px-3 py-5 shadow-[0_6px_18px_rgba(182,154,99,0.1)] transition-colors duration-300 hover:border-[#B69A63]"
                >
                  <div className="relative h-10 overflow-hidden flex items-center justify-center">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={formatted}
                        initial={{ y: -14, opacity: 0, rotateX: 60 }}
                        animate={{ y: 0, opacity: 1, rotateX: 0 }}
                        exit={{ y: 14, opacity: 0, rotateX: -60 }}
                        transition={{ duration: 0.32, ease: "easeOut" }}
                        className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-[#342D23] tabular-nums"
                      >
                        {formatted}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mt-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#B69A63] uppercase">
                    {unit.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </section>
  );
}
