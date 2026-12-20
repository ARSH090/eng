"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";

// =========================================================================
// CUSTOM AUDIO CONFIGURATION
// To use your own background music / nasheed:
// 1. Upload/place your audio file (e.g., "nasheed.mp3") into `public/audio/`
// 2. Change CUSTOM_AUDIO_SRC below from `null` to `"/audio/nasheed.mp3"`
// =========================================================================
const CUSTOM_AUDIO_SRC: string | null = "/audio/background.mp3";
const AUDIO_VOLUME = 0.35; // Keep volume low and pleasant (0.0 to 1.0)

const SESSION_PREF_KEY = "invitation_music_pref";

// Built-in peaceful Hijaz-inspired modal frequencies (used when CUSTOM_AUDIO_SRC is null)
const MELODY_PATTERN = [
  293.66, // D4
  369.99, // F#4
  392.0, // G4
  440.0, // A4
  392.0, // G4
  369.99, // F#4
  311.13, // Eb4
  293.66, // D4
  440.0, // A4
  466.16, // Bb4
  440.0, // A4
  392.0, // G4
  369.99, // F#4
  311.13, // Eb4
  293.66, // D4
  293.66, // D4
];

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const loopTimerRef = useRef<number | null>(null);
  const stepIndexRef = useRef(0);
  const isPlayingRef = useRef(false);

  const playSoftNote = useCallback(
    (ctx: AudioContext, dest: AudioNode, freq: number) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1100, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.18, now + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.04, now);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(dest);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 1.9);
      overtone.stop(now + 1.9);
    },
    []
  );

  const stopSynthLoop = useCallback(() => {
    if (loopTimerRef.current !== null) {
      window.clearInterval(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.15);
    }
  }, []);

  const startSynthLoop = useCallback(async () => {
    if (typeof window === "undefined") return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    if (!masterGainRef.current) {
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.connect(ctx.destination);
      masterGainRef.current = gain;
    }

    masterGainRef.current.gain.setTargetAtTime(0.22, ctx.currentTime, 0.35);

    if (loopTimerRef.current !== null) {
      window.clearInterval(loopTimerRef.current);
    }

    const firstFreq =
      MELODY_PATTERN[stepIndexRef.current % MELODY_PATTERN.length];
    playSoftNote(ctx, masterGainRef.current, firstFreq);
    stepIndexRef.current = (stepIndexRef.current + 1) % MELODY_PATTERN.length;

    loopTimerRef.current = window.setInterval(() => {
      if (
        !audioCtxRef.current ||
        !masterGainRef.current ||
        !isPlayingRef.current
      ) {
        return;
      }
      const freq =
        MELODY_PATTERN[stepIndexRef.current % MELODY_PATTERN.length];
      playSoftNote(audioCtxRef.current, masterGainRef.current, freq);
      stepIndexRef.current = (stepIndexRef.current + 1) % MELODY_PATTERN.length;
    }, 1150);
  }, [playSoftNote]);

  const stopAudio = useCallback(() => {
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
    }
    stopSynthLoop();
    isPlayingRef.current = false;
    setIsPlaying(false);
  }, [stopSynthLoop]);

  const startAudio = useCallback(async () => {
    if (CUSTOM_AUDIO_SRC && htmlAudioRef.current) {
      try {
        htmlAudioRef.current.volume = AUDIO_VOLUME;
        await htmlAudioRef.current.play();
        isPlayingRef.current = true;
        setIsPlaying(true);
        return;
      } catch {
        // Fallback to built-in instrumental if custom file fails to load
      }
    }

    await startSynthLoop();
    isPlayingRef.current = true;
    setIsPlaying(true);
  }, [startSynthLoop]);

  useEffect(() => {
    return () => {
      if (loopTimerRef.current !== null) {
        window.clearInterval(loopTimerRef.current);
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const toggleMusic = async () => {
    setHasInteracted(true);
    if (isPlaying) {
      sessionStorage.setItem(SESSION_PREF_KEY, "muted");
      stopAudio();
    } else {
      sessionStorage.setItem(SESSION_PREF_KEY, "playing");
      await startAudio();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {CUSTOM_AUDIO_SRC && (
        <audio
          ref={htmlAudioRef}
          src={CUSTOM_AUDIO_SRC}
          loop
          preload="none"
        />
      )}

      <button
        type="button"
        data-music-toggle="true"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mute background music" : "Play background music"}
        aria-pressed={isPlaying}
        className="group flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#B69A63]/80 bg-[#FFFCF5]/95 px-3.5 py-2 text-xs font-medium tracking-wide text-[#342D23] shadow-[0_6px_22px_rgba(182,154,99,0.25)] backdrop-blur-sm transition-all duration-300 hover:border-[#B69A63] hover:bg-[#F8F1E5] hover:shadow-[0_10px_28px_rgba(182,154,99,0.36)] cursor-pointer"
      >
        <span
          className={`relative flex h-7 w-7 items-center justify-center rounded-full bg-[#F8F1E5] text-[#B69A63] ${
            isPlaying ? "animate-pulse" : ""
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4" />
          ) : hasInteracted ? (
            <VolumeX className="h-4 w-4 text-[#514633]/75" />
          ) : (
            <Music className="h-4 w-4" />
          )}
        </span>

        {/* Subtle Audio Visualizer when playing */}
        {isPlaying && (
          <span
            aria-hidden="true"
            className="flex h-3.5 items-end gap-[2.5px]"
          >
            <span
              className="animate-eq-bar w-[2.5px] h-full rounded-full bg-[#B69A63]"
              style={{ animationDelay: "0s" }}
            />
            <span
              className="animate-eq-bar w-[2.5px] h-full rounded-full bg-[#B69A63]"
              style={{ animationDelay: "0.2s" }}
            />
            <span
              className="animate-eq-bar w-[2.5px] h-full rounded-full bg-[#B69A63]"
              style={{ animationDelay: "0.4s" }}
            />
            <span
              className="animate-eq-bar w-[2.5px] h-full rounded-full bg-[#B69A63]"
              style={{ animationDelay: "0.15s" }}
            />
          </span>
        )}

        <span className="pr-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#514633]">
          {isPlaying ? "Playing" : "Music"}
        </span>
      </button>
    </div>
  );
}
