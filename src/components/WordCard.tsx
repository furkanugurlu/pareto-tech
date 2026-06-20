"use client";

import { useState, useCallback } from "react";
import { Volume2, VolumeX, Loader2 } from "lucide-react";
import type { Word, Category } from "@/lib/words";

interface WordCardProps {
  word: Word;
}

const TYPE_STYLES: Record<string, { label: string; classes: string }> = {
  Adjective: {
    label: "ADJ",
    classes: "bg-violet-500/20 text-violet-300 border border-violet-500/30",
  },
  Verb: {
    label: "VERB",
    classes: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",
  },
  Noun: {
    label: "NOUN",
    classes: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  },
  Adverb: {
    label: "ADV",
    classes: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  },
  Phrase: {
    label: "PHRASE",
    classes: "bg-rose-500/20 text-rose-300 border border-rose-500/30",
  },
};

const CATEGORY_DOT: Record<Category, string> = {
  "Tech & Code": "bg-cyan-400",
  "UI / UX": "bg-pink-400",
  "Error & Debug": "bg-red-400",
  "Daily Conversation": "bg-emerald-400",
  Professional: "bg-amber-400",
};

type SpeechState = "idle" | "loading" | "speaking";

export default function WordCard({ word }: WordCardProps) {
  const [speechState, setSpeechState] = useState<SpeechState>("idle");
  const [flipped, setFlipped] = useState(false);

  const typeStyle = TYPE_STYLES[word.type] ?? {
    label: word.type.toUpperCase(),
    classes: "bg-slate-500/20 text-slate-300 border border-slate-500/30",
  };

  const dotClass = CATEGORY_DOT[word.category] ?? "bg-slate-400";

  const speak = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    if (speechState === "speaking") {
      window.speechSynthesis.cancel();
      setSpeechState("idle");
      return;
    }

    setSpeechState("loading");
    const fullText = `${word.word}. ${word.contextEn}`;
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    const loadVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const enVoice =
        voices.find((v) => v.lang === "en-US") ??
        voices.find((v) => v.lang.startsWith("en")) ??
        null;
      if (enVoice) utterance.voice = enVoice;
      utterance.onstart = () => setSpeechState("speaking");
      utterance.onend = () => setSpeechState("idle");
      utterance.onerror = () => setSpeechState("idle");
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length > 0) {
      loadVoice();
    } else {
      window.speechSynthesis.onvoiceschanged = loadVoice;
    }
  }, [speechState, word.word, word.contextEn]);

  return (
    // min-h is lower on mobile so cards stack without giant gaps
    <div
      className="group relative cursor-pointer select-none"
      style={{ perspective: "1200px" }}
      onClick={() => setFlipped((p) => !p)}
    >
      <div
        className="relative w-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          // Dynamic height: shorter on xs screens
          minHeight: "clamp(340px, 55vw, 420px)",
        }}
      >
        {/* ── FRONT ─────────────────────────────────────────── */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Card bg */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-700/60 to-slate-800/80 border border-white/5 backdrop-blur-sm" />
          {/* Hover glow — only on non-touch (hover media query won't fire on touch screens) */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-violet-600/10 to-cyan-600/10" />

          <div className="relative flex flex-col h-full p-4 sm:p-6">
            {/* Header row */}
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <span
                  className={`shrink-0 text-[10px] sm:text-xs font-bold tracking-widest px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md ${typeStyle.classes}`}
                >
                  {typeStyle.label}
                </span>
                {/* Category indicator */}
                <span className="flex items-center gap-1 min-w-0">
                  <span
                    className={`shrink-0 w-1.5 h-1.5 rounded-full ${dotClass}`}
                  />
                  <span className="text-[10px] text-slate-500 font-medium truncate">
                    {word.category}
                  </span>
                </span>
              </div>

              {/* Speak button — 44px touch target on mobile */}
              <button
                id={`speak-btn-${word.id}`}
                aria-label={`${word.word} kelimesini sesli oku`}
                onClick={(e) => {
                  e.stopPropagation();
                  speak();
                }}
                className="relative flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white/5 hover:bg-violet-500/20 active:bg-violet-500/30 border border-white/10 hover:border-violet-400/40 transition-all duration-200 group/btn"
              >
                {speechState === "loading" && (
                  <Loader2 className="w-4 h-4 text-violet-300 animate-spin" />
                )}
                {speechState === "speaking" && (
                  <VolumeX className="w-4 h-4 text-violet-300" />
                )}
                {speechState === "idle" && (
                  <Volume2 className="w-4 h-4 text-slate-400 group-hover/btn:text-violet-300 transition-colors" />
                )}
                {speechState === "speaking" && (
                  <span className="absolute inset-0 rounded-full bg-violet-500/20 animate-ping" />
                )}
              </button>
            </div>

            {/* Word */}
            <div className="flex-1 flex flex-col justify-center py-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1 leading-tight break-words">
                {word.word}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-medium leading-snug">
                {word.translation}
              </p>
            </div>

            {/* Context blocks */}
            <div className="mt-3 space-y-1.5 sm:space-y-2">
              <div className="rounded-xl bg-slate-900/70 border border-white/5 p-2.5 sm:p-3">
                <p className="text-[11px] sm:text-xs font-mono text-emerald-400 leading-relaxed">
                  <span className="text-slate-600 select-none mr-1.5">▶</span>
                  {word.contextEn}
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/50 border border-white/5 p-2.5 sm:p-3">
                <p className="text-[11px] sm:text-xs font-mono text-slate-400 leading-relaxed">
                  <span className="text-slate-600 select-none mr-1.5">▶</span>
                  {word.contextTr}
                </p>
              </div>
            </div>

            {/* Flip hint */}
            <p className="mt-2.5 text-center text-[9px] sm:text-[10px] text-slate-600 tracking-widest uppercase select-none">
              Çevirmek için dokun
            </p>
          </div>
        </div>

        {/* ── BACK ──────────────────────────────────────────── */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-900/50 to-slate-800/90 border border-violet-500/20 backdrop-blur-sm" />

          <div className="relative flex flex-col h-full p-4 sm:p-6 justify-center items-center text-center gap-3 sm:gap-4">
            {/* Type + category row */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span
                className={`text-[10px] sm:text-xs font-bold tracking-widest px-2.5 py-1 rounded-md ${typeStyle.classes}`}
              >
                {word.type}
              </span>
              <span className={`w-2 h-2 rounded-full ${dotClass}`} />
              <span className="text-[10px] text-slate-400">{word.category}</span>
            </div>

            {/* Word */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight break-words text-center">
              {word.word}
            </h2>

            <div className="w-10 sm:w-12 h-px bg-violet-500/50" />

            {/* Translation */}
            <p className="text-base sm:text-lg font-semibold text-violet-200 leading-snug">
              {word.translation}
            </p>

            {/* Context */}
            <div className="w-full rounded-xl bg-black/30 border border-violet-500/20 p-3 sm:p-4">
              <p className="text-[11px] sm:text-sm font-mono text-emerald-300 leading-relaxed">
                {word.contextEn}
              </p>
              <div className="my-2 h-px bg-white/5" />
              <p className="text-[11px] sm:text-sm font-mono text-slate-400 leading-relaxed">
                {word.contextTr}
              </p>
            </div>

            <p className="text-[9px] sm:text-[10px] text-slate-600 tracking-widest uppercase select-none">
              Geri döndür
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
