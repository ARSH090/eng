"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { FloralCornerSVG, IslamicDivider } from "./IslamicDecorations";

const VENUE_QUERY = encodeURIComponent(
  "Surmila International, Sripur More, NH19, Ningha, Asansol, West Bengal, India"
);
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${VENUE_QUERY}`;
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${VENUE_QUERY}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export function VenueSection() {
  return (
    <section
      id="venue"
      className="relative z-20 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        whileHover={{ y: -4 }}
        className="group relative overflow-hidden rounded-2xl border border-[#D8C6A0] bg-[#FFFFFF]/92 px-6 py-12 text-center shadow-[0_14px_40px_rgba(182,154,99,0.1)] transition-shadow duration-500 hover:border-[#B69A63] hover:shadow-[0_20px_52px_rgba(182,154,99,0.2)] sm:px-12 sm:py-16"
      >
        <FloralCornerSVG className="pointer-events-none absolute top-2 left-2 h-14 w-14 sm:h-18 sm:w-18 transition-transform duration-500 group-hover:scale-105" />
        <FloralCornerSVG
          flipX
          className="pointer-events-none absolute top-2 right-2 h-14 w-14 sm:h-18 sm:w-18 transition-transform duration-500 group-hover:scale-105"
        />

        {/* Location Icon Badge */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D8C6A0] bg-[#F8F1E5] text-[#B69A63] shadow-xs"
        >
          <MapPin className="h-5 w-5" />
        </motion.div>

        <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold text-[#342D23]">
          Where We Celebrate
        </h2>

        <IslamicDivider className="my-5" />

        {/* Venue & Address */}
        <div className="mx-auto max-w-lg space-y-2">
          <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold tracking-[0.08em] text-[#B69A63]">
            Surmila International
          </h3>
          <p className="font-[family-name:var(--font-serif)] text-lg sm:text-xl text-[#514633] leading-relaxed">
            Sripur More, NH19, Ningha,
            <br />
            Asansol, West Bengal, India.
          </p>
        </div>

        {/* Google Maps Embed */}
        <div className="relative mx-auto mt-8 h-64 w-full overflow-hidden rounded-xl border border-[#D8C6A0] bg-[#F8F1E5] shadow-inner sm:h-80">
          <iframe
            title="Surmila International, Asansol Map"
            src={GOOGLE_MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 block h-full w-full border-0"
          />
        </div>

        {/* GET DIRECTIONS CTA with Golden Glow & Shimmer */}
        <div className="mt-7">
          <motion.a
            href={GOOGLE_MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group/btn relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B69A63] bg-gradient-to-r from-[#B69A63] via-[#C6AB76] to-[#B69A63] px-8 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.2em] text-white uppercase shadow-[0_8px_24px_rgba(182,154,99,0.28)] transition-all duration-300 hover:shadow-[0_12px_34px_rgba(182,154,99,0.45)]"
          >
            <span
              aria-hidden="true"
              className="animate-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <Navigation className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/btn:rotate-12" />
            <span className="relative z-10">GET DIRECTIONS</span>
            <ExternalLink className="relative z-10 h-3.5 w-3.5 opacity-90" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
