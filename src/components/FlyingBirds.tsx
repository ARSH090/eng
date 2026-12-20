"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface BirdSpec {
  id: string;
  top: string;
  size: number;
  direction: "ltr" | "rtl";
  duration: number;
  delay: number;
  yDrift: number[];
  color: string;
  mobileVisible?: boolean;
}

const AMBIENT_BIRDS: BirdSpec[] = [
  // Group 1 (Flock moving Left -> Right)
  {
    id: "b1",
    top: "12%",
    size: 28,
    direction: "ltr",
    duration: 19,
    delay: 0,
    yDrift: [0, -18, 8, -12, 0],
    color: "#B69A63",
    mobileVisible: true,
  },
  {
    id: "b2",
    top: "15%",
    size: 21,
    direction: "ltr",
    duration: 19,
    delay: 0.9,
    yDrift: [0, -14, 10, -8, 0],
    color: "#9A8050",
    mobileVisible: true,
  },
  {
    id: "b3",
    top: "10%",
    size: 17,
    direction: "ltr",
    duration: 21,
    delay: 1.8,
    yDrift: [0, -10, 6, -14, 0],
    color: "#B69A63",
    mobileVisible: false,
  },
  // Solo bird Right -> Left
  {
    id: "b4",
    top: "28%",
    size: 26,
    direction: "rtl",
    duration: 23,
    delay: 4,
    yDrift: [0, 14, -12, 10, 0],
    color: "#8E7A56",
    mobileVisible: true,
  },
  // Group 2 (Mid-page pair Right -> Left)
  {
    id: "b5",
    top: "52%",
    size: 24,
    direction: "rtl",
    duration: 25,
    delay: 7,
    yDrift: [0, -16, 12, -10, 0],
    color: "#B69A63",
    mobileVisible: false,
  },
  {
    id: "b6",
    top: "55%",
    size: 18,
    direction: "rtl",
    duration: 25,
    delay: 8.2,
    yDrift: [0, -12, 8, -12, 0],
    color: "#A5B49A",
    mobileVisible: false,
  },
  // Lower section bird Left -> Right
  {
    id: "b7",
    top: "76%",
    size: 25,
    direction: "ltr",
    duration: 22,
    delay: 3,
    yDrift: [0, -14, 10, -6, 0],
    color: "#B69A63",
    mobileVisible: true,
  },
];

function BirdSVG({
  size,
  color,
  flip,
  flapDuration = "0.45s",
}: {
  size: number;
  color: string;
  flip: boolean;
  flapDuration?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 40 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden="true"
    >
      {/* Bird sleek body */}
      <path
        d="M8 15 C14 12, 22 12, 30 14 C33 14.5, 36 13.5, 38 12.5 C35.5 15.5, 32 17, 27 17 C20 17, 13 17, 4 19 C6 17, 7 16, 8 15 Z"
        fill={color}
        fillOpacity="0.82"
      />
      {/* Animated flapping wing */}
      <g
        className="animate-bird-flap"
        style={{ animationDuration: flapDuration }}
      >
        <path
          d="M16 14 C14 6, 9 2, 4 1 C10 4, 14 7, 22 13 Z"
          fill={color}
          fillOpacity="0.9"
        />
      </g>
    </svg>
  );
}

export function FlyingBirds({
  variant = "ambient",
}: {
  variant?: "ambient" | "local";
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  const birds =
    variant === "local" ? AMBIENT_BIRDS.slice(0, 4) : AMBIENT_BIRDS;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${
        variant === "ambient" ? "fixed inset-0 z-10" : "absolute inset-0 z-10"
      } overflow-hidden`}
    >
      {birds.map((bird, idx) => {
        const startX = bird.direction === "ltr" ? "-12vw" : "112vw";
        const endX = bird.direction === "ltr" ? "112vw" : "-12vw";

        return (
          <motion.div
            key={bird.id}
            initial={{ x: startX, y: 0, opacity: 0 }}
            animate={{
              x: [startX, endX],
              y: bird.yDrift,
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: bird.duration,
              delay: bird.delay,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.1, 0.9, 1],
            }}
            style={{ top: bird.top }}
            className={`absolute left-0 will-change-transform ${
              bird.mobileVisible ? "block" : "hidden sm:block"
            }`}
          >
            <BirdSVG
              size={bird.size}
              color={bird.color}
              flip={bird.direction === "rtl"}
              flapDuration={`${0.38 + (idx % 3) * 0.08}s`}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
