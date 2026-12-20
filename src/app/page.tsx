"use client";

import React, { useState } from "react";
import { AudioPlayer } from "@/components/AudioPlayer";
import { CountdownSection } from "@/components/CountdownSection";
import { CoupleSection } from "@/components/CoupleSection";
import { EventDetailsSection } from "@/components/EventDetailsSection";
import { FinalSection } from "@/components/FinalSection";
import { FlyingBirds } from "@/components/FlyingBirds";
import { HeroSection } from "@/components/HeroSection";
import { InvitationCardSection } from "@/components/InvitationCardSection";
import {
  FloatingPetals,
  GeometricBackground,
  SectionTransitionBand,
} from "@/components/IslamicDecorations";
import { RoyalDoorsIntro } from "@/components/RoyalDoorsIntro";
import { VenueSection } from "@/components/VenueSection";

export default function Home() {
  const [doorsOpened, setDoorsOpened] = useState(false);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#FFFCF5] text-[#514633]">
      {/* Grand Opening Royal Islamic Doors */}
      <RoyalDoorsIntro onOpened={() => setDoorsOpened(true)} />

      {/* Continuous Animated 2D Layers */}
      <GeometricBackground />
      <FloatingPetals />
      <FlyingBirds variant="ambient" />

      {/* Invitation Sections with Cinematic Transitions */}
      <HeroSection isRevealed={doorsOpened} />
      <SectionTransitionBand />
      <CoupleSection />
      <SectionTransitionBand />
      <EventDetailsSection />
      <SectionTransitionBand />
      <InvitationCardSection />
      <SectionTransitionBand />
      <CountdownSection />
      <SectionTransitionBand />
      <VenueSection />
      <SectionTransitionBand />
      <FinalSection />

      {/* Floating Ambient Music Toggle & Visualizer */}
      <AudioPlayer />
    </main>
  );
}
