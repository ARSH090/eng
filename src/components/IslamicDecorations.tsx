"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Subtle repeating Islamic 8-pointed star & geometric lattice background
 * with lightweight scroll + mouse 2D parallax.
 */
export function GeometricBackground() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollShift = useTransform(scrollY, [0, 3000], [0, -90]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -14;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting girih pattern with mouse + scroll parallax */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { x: smoothX, y: smoothY, translateY: scrollShift }
        }
        className="h-[125%] w-[125%] -ml-[12%] -mt-[12%] opacity-[0.45]"
      >
        <svg
          className="h-full w-full animate-drift-pattern"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="islamic-girih"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M60 0 L120 60 L60 120 L0 60 Z"
                fill="none"
                stroke="#D8C6A0"
                strokeWidth="0.7"
                strokeOpacity="0.45"
              />
              <rect
                x="42"
                y="42"
                width="36"
                height="36"
                fill="none"
                stroke="#B69A63"
                strokeWidth="0.65"
                strokeOpacity="0.35"
              />
              <rect
                x="42"
                y="42"
                width="36"
                height="36"
                transform="rotate(45 60 60)"
                fill="none"
                stroke="#B69A63"
                strokeWidth="0.65"
                strokeOpacity="0.35"
              />
              <circle
                cx="60"
                cy="60"
                r="7"
                fill="none"
                stroke="#D8C6A0"
                strokeWidth="0.75"
                strokeOpacity="0.5"
              />
              <circle
                cx="60"
                cy="60"
                r="1.6"
                fill="#B69A63"
                fillOpacity="0.35"
              />
              <circle cx="0" cy="0" r="2" fill="#D8C6A0" fillOpacity="0.45" />
              <circle
                cx="120"
                cy="0"
                r="2"
                fill="#D8C6A0"
                fillOpacity="0.45"
              />
              <circle
                cx="0"
                cy="120"
                r="2"
                fill="#D8C6A0"
                fillOpacity="0.45"
              />
              <circle
                cx="120"
                cy="120"
                r="2"
                fill="#D8C6A0"
                fillOpacity="0.45"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-girih)" />
        </svg>
      </motion.div>

      {/* Soft moving clouds & glowing sky accents */}
      <div className="animate-cloud-drift absolute top-[6%] left-[5%] opacity-40">
        <svg width="240" height="70" viewBox="0 0 240 70" fill="none">
          <path
            d="M30 55 C20 55, 14 48, 16 40 C18 32, 28 29, 36 32 C42 18, 62 12, 80 20 C94 10, 122 12, 134 26 C150 20, 174 26, 180 40 C192 40, 202 46, 200 55 Z"
            fill="#F8F1E5"
          />
        </svg>
      </div>
      <div
        className="animate-cloud-drift absolute top-[18%] right-[4%] opacity-35 hidden sm:block"
        style={{ animationDelay: "-16s" }}
      >
        <svg width="200" height="60" viewBox="0 0 200 60" fill="none">
          <path
            d="M25 48 C16 48, 12 41, 15 34 C18 27, 28 25, 35 28 C44 15, 66 12, 82 22 C98 14, 122 18, 132 30 C148 28, 164 36, 162 48 Z"
            fill="#F8F1E5"
          />
        </svg>
      </div>

      {/* Mughal Palace Skyline Silhouette (domes, minarets & arches) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 opacity-[0.22]">
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="h-28 w-full sm:h-44"
          fill="none"
        >
          {/* Left Minaret */}
          <path
            d="M90 220 L90 95 L102 72 L114 95 L114 220 Z"
            fill="#D8C6A0"
          />
          <circle cx="102" cy="64" r="3" fill="#B69A63" />
          {/* Left Dome & Arches */}
          <path
            d="M170 220 L170 140 C170 110, 220 90, 250 72 C280 90, 330 110, 330 140 L330 220 Z"
            fill="#E8D9BC"
          />
          {/* Center Grand Dome */}
          <path
            d="M570 220 L570 130 C570 86, 650 56, 720 32 C790 56, 870 86, 870 130 L870 220 Z"
            fill="#E8D9BC"
          />
          <line
            x1="720"
            y1="14"
            x2="720"
            y2="34"
            stroke="#B69A63"
            strokeWidth="2"
          />
          <circle cx="720" cy="12" r="3.5" fill="#B69A63" />
          {/* Right Dome */}
          <path
            d="M1110 220 L1110 140 C1110 110, 1160 90, 1190 72 C1220 90, 1270 110, 1270 140 L1270 220 Z"
            fill="#E8D9BC"
          />
          {/* Right Minaret */}
          <path
            d="M1326 220 L1326 95 L1338 72 L1350 95 L1350 220 Z"
            fill="#D8C6A0"
          />
          <circle cx="1338" cy="64" r="3" fill="#B69A63" />
        </svg>
      </div>

      {/* Soft radial ivory vignette so center content stays bright & crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255,252,245,0.72) 0%, rgba(255,252,245,0.22) 60%, rgba(248,241,229,0.5) 100%)",
        }}
      />
    </div>
  );
}

/**
 * Elegant Mughal / Islamic mosque arch silhouette for hero & card framing.
 */
export function MosqueArchSilhouette({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M200 18
           C214 42, 238 56, 260 66
           C286 78, 312 104, 330 136
           C354 176, 368 220, 368 268
           L368 502
           L32 502
           L32 268
           C32 220, 46 176, 70 136
           C88 104, 114 78, 140 66
           C162 56, 186 42, 200 18 Z"
        stroke="#B69A63"
        strokeWidth="1.4"
        strokeOpacity="0.65"
        fill="url(#arch-ivory-fill)"
      />
      <path
        d="M200 34
           C212 54, 233 67, 254 76
           C277 87, 300 110, 316 140
           C338 178, 351 218, 351 264
           L351 486
           L49 486
           L49 264
           C49 218, 62 178, 84 140
           C100 110, 123 87, 146 76
           C167 67, 188 54, 200 34 Z"
        stroke="#D8C6A0"
        strokeWidth="1"
        strokeDasharray="4 4"
        strokeOpacity="0.8"
      />
      <circle cx="200" cy="14" r="3.5" fill="#B69A63" fillOpacity="0.7" />
      <path
        d="M200 4 L200 18"
        stroke="#B69A63"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <defs>
        <linearGradient
          id="arch-ivory-fill"
          x1="200"
          y1="18"
          x2="200"
          y2="502"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="60%" stopColor="#FFFCF5" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F8F1E5" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Glowing crescent moon with small 8-pointed star.
 */
export function CrescentMoonSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="44" cy="42" r="28" fill="#D8C6A0" fillOpacity="0.18" />
      <path
        d="M46.5 14C32.4 15.8 21.5 27.8 21.5 42.4C21.5 58.2 34.3 71 50.1 71C56.4 71 62.2 69 66.9 65.5C55.4 66.1 45.2 57.1 43.9 45.1C42.5 32.3 50.9 20.6 63.1 17.5C58.1 14.9 52.5 13.3 46.5 14Z"
        fill="#D8C6A0"
        fillOpacity="0.55"
        stroke="#B69A63"
        strokeWidth="1.4"
      />
      <path
        d="M60 28L61.8 32.2L66 34L61.8 35.8L60 40L58.2 35.8L54 34L58.2 32.2L60 28Z"
        fill="#B69A63"
        fillOpacity="0.85"
      />
    </svg>
  );
}

/**
 * Traditional Islamic hanging lantern (Fanoos) with warm glow & gentle swing.
 */
export function HangingLanternSVG({
  className = "",
  chainHeight = 48,
}: {
  className?: string;
  chainHeight?: number;
}) {
  return (
    <svg
      viewBox={`0 0 64 ${chainHeight + 92}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line
        x1="32"
        y1="0"
        x2="32"
        y2={chainHeight}
        stroke="#B69A63"
        strokeWidth="1.2"
        strokeDasharray="3 2"
        strokeOpacity="0.7"
      />
      <g transform={`translate(0, ${chainHeight})`}>
        <circle
          cx="32"
          cy="4"
          r="3.5"
          stroke="#B69A63"
          strokeWidth="1.2"
          fill="#FFFCF5"
        />
        <path
          d="M22 20 C24 11, 28 8, 32 7 C36 8, 40 11, 42 20 Z"
          fill="#D8C6A0"
          fillOpacity="0.5"
          stroke="#B69A63"
          strokeWidth="1.2"
        />
        <path
          d="M19 20 L45 20 L49 36 L43 58 L21 58 L15 36 Z"
          fill="#FFFDF8"
          fillOpacity="0.9"
          stroke="#B69A63"
          strokeWidth="1.3"
        />
        <path
          d="M26 58 L26 32 C26 27, 38 27, 38 32 L38 58"
          stroke="#D8C6A0"
          strokeWidth="1"
          fill="#F8F1E5"
          fillOpacity="0.7"
        />
        <circle cx="32" cy="40" r="8" fill="#D8C6A0" fillOpacity="0.5" />
        <path
          d="M32 34 C33.8 37.5, 34.2 40.5, 32 42.5 C29.8 40.5, 30.2 37.5, 32 34 Z"
          fill="#B69A63"
          fillOpacity="0.9"
        />
        <path
          d="M24 58 L40 58 L35 66 L29 66 Z"
          fill="#D8C6A0"
          fillOpacity="0.55"
          stroke="#B69A63"
          strokeWidth="1.1"
        />
        <line
          x1="32"
          y1="66"
          x2="32"
          y2="76"
          stroke="#B69A63"
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />
        <circle cx="32" cy="78" r="2.2" fill="#B69A63" fillOpacity="0.8" />
      </g>
    </svg>
  );
}

/**
 * Royal Islamic floral arabesque corner ornament.
 */
export function FloralCornerSVG({
  className = "",
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      aria-hidden="true"
    >
      <path
        d="M8 108 L8 24 C8 14, 14 8, 24 8 L108 8"
        stroke="#B69A63"
        strokeWidth="1.3"
        strokeOpacity="0.7"
      />
      <path
        d="M14 88 L14 26 C14 19, 19 14, 26 14 L88 14"
        stroke="#D8C6A0"
        strokeWidth="0.9"
        strokeOpacity="0.8"
      />
      <path
        d="M22 22 C34 18, 44 26, 48 36 C36 38, 26 32, 22 22 Z"
        fill="#A5B49A"
        fillOpacity="0.5"
        stroke="#A5B49A"
        strokeWidth="0.8"
      />
      <path
        d="M20 44 C30 42, 38 50, 36 62 C26 58, 20 52, 20 44 Z"
        fill="#A5B49A"
        fillOpacity="0.4"
        stroke="#A5B49A"
        strokeWidth="0.8"
      />
      <path
        d="M44 20 C52 20, 58 26, 62 36 C50 38, 42 30, 44 20 Z"
        fill="#A5B49A"
        fillOpacity="0.4"
        stroke="#A5B49A"
        strokeWidth="0.8"
      />
      <circle
        cx="24"
        cy="24"
        r="6.5"
        fill="#FFFCF5"
        stroke="#B69A63"
        strokeWidth="1.1"
      />
      <circle cx="24" cy="24" r="2.5" fill="#B69A63" fillOpacity="0.8" />
      <circle cx="62" cy="14" r="2" fill="#D8C6A0" />
      <circle cx="14" cy="62" r="2" fill="#D8C6A0" />
    </svg>
  );
}

/**
 * Ornamental Islamic section divider with central 8-pointed star.
 */
export function IslamicDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 py-2 ${className}`}
      aria-hidden="true"
    >
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#D8C6A0] to-[#B69A63]" />
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="7"
          y="7"
          width="14"
          height="14"
          stroke="#B69A63"
          strokeWidth="1"
          fill="#FFFCF5"
        />
        <rect
          x="7"
          y="7"
          width="14"
          height="14"
          transform="rotate(45 14 14)"
          stroke="#B69A63"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="14" cy="14" r="2.3" fill="#B69A63" />
      </svg>
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#D8C6A0] to-[#B69A63]" />
    </div>
  );
}

/**
 * Cinematic transition band between sections: floating flower accent,
 * golden light sweep, and self-drawing ornamental line.
 */
export function SectionTransitionBand() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto my-2 flex max-w-2xl items-center justify-center overflow-hidden py-3"
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="h-[1px] w-full origin-center bg-gradient-to-r from-transparent via-[#B69A63]/55 to-transparent"
      />
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "backOut" }}
        className="absolute flex h-7 w-7 items-center justify-center rounded-full border border-[#D8C6A0] bg-[#FFFCF5] shadow-xs"
      >
        <span className="h-2 w-2 rotate-45 bg-[#B69A63]" />
      </motion.div>
    </div>
  );
}

type PetalKind = "rose" | "white-flower" | "pink" | "gold";

interface PetalItem {
  left: string;
  duration: string;
  delay: string;
  size: number;
  kind: PetalKind;
  rise?: boolean;
  mobileVisible: boolean;
}

const PETALS: PetalItem[] = [
  { left: "6%", duration: "16s", delay: "0s", size: 14, kind: "rose", mobileVisible: true },
  { left: "14%", duration: "21s", delay: "3s", size: 13, kind: "white-flower", mobileVisible: true },
  { left: "24%", duration: "18s", delay: "6s", size: 12, kind: "pink", mobileVisible: false },
  { left: "34%", duration: "22s", delay: "1.5s", size: 10, kind: "gold", mobileVisible: true },
  { left: "45%", duration: "17s", delay: "8s", size: 14, kind: "rose", mobileVisible: false },
  { left: "56%", duration: "23s", delay: "2.5s", size: 13, kind: "white-flower", mobileVisible: true },
  { left: "67%", duration: "19s", delay: "5s", size: 12, kind: "pink", mobileVisible: false },
  { left: "78%", duration: "20s", delay: "0.8s", size: 11, kind: "gold", mobileVisible: true },
  { left: "89%", duration: "24s", delay: "7s", size: 14, kind: "rose", mobileVisible: true },
  // Petals occasionally floating upward
  { left: "19%", duration: "22s", delay: "2s", size: 12, kind: "pink", rise: true, mobileVisible: true },
  { left: "74%", duration: "25s", delay: "6s", size: 11, kind: "white-flower", rise: true, mobileVisible: false },
];

const SPARKLES = [
  { top: "12%", left: "10%", delay: "0s", mobile: true },
  { top: "22%", right: "12%", delay: "1.1s", mobile: true },
  { top: "38%", left: "6%", delay: "2.1s", mobile: false },
  { top: "54%", right: "8%", delay: "0.7s", mobile: true },
  { top: "68%", left: "13%", delay: "1.8s", mobile: false },
  { top: "84%", right: "14%", delay: "0.4s", mobile: true },
];

/**
 * Continuous rose, white flower, soft pink petals & golden sparkles.
 * Reduced count on mobile for 60fps smoothness.
 */
export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {PETALS.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
          className={`${p.rise ? "animate-petal-rise -bottom-8" : "animate-petal-fall -top-8"} absolute opacity-0 ${
            p.mobileVisible ? "block" : "hidden sm:block"
          }`}
        >
          {p.kind === "rose" && (
            <path
              d="M12 2 C17 7, 19 15, 12 22 C5 15, 7 7, 12 2 Z"
              fill="#E5B2B6"
              fillOpacity="0.65"
            />
          )}
          {p.kind === "pink" && (
            <path
              d="M12 3 C16 8, 18 14, 12 21 C6 14, 8 8, 12 3 Z"
              fill="#F3D1D4"
              fillOpacity="0.72"
            />
          )}
          {p.kind === "white-flower" && (
            <g>
              <circle cx="12" cy="7" r="3.4" fill="#FFFFFF" fillOpacity="0.88" />
              <circle cx="16.5" cy="11" r="3.4" fill="#FFFFFF" fillOpacity="0.88" />
              <circle cx="14.5" cy="16.5" r="3.4" fill="#FFFFFF" fillOpacity="0.88" />
              <circle cx="9.5" cy="16.5" r="3.4" fill="#FFFFFF" fillOpacity="0.88" />
              <circle cx="7.5" cy="11" r="3.4" fill="#FFFFFF" fillOpacity="0.88" />
              <circle cx="12" cy="12" r="2.2" fill="#D8C6A0" />
            </g>
          )}
          {p.kind === "gold" && (
            <path
              d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z"
              fill="#B69A63"
              fillOpacity="0.6"
            />
          )}
        </svg>
      ))}

      {SPARKLES.map((s, idx) => (
        <svg
          key={`sp-${idx}`}
          width="15"
          height="15"
          viewBox="0 0 16 16"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            animationDelay: s.delay,
          }}
          className={`animate-sparkle absolute ${
            s.mobile ? "block" : "hidden sm:block"
          }`}
        >
          <path
            d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
            fill="#B69A63"
            fillOpacity="0.65"
          />
        </svg>
      ))}
    </div>
  );
}
