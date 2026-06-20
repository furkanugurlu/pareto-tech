"use client";

import { useState, useMemo } from "react";
import { Search, LayoutGrid, Rows3, X, SlidersHorizontal } from "lucide-react";
import { words } from "@/lib/words";
import type { WordType, Category } from "@/lib/words";
import WordCard from "@/components/WordCard";

const ALL_TYPES: WordType[] = ["Adjective", "Verb", "Noun", "Adverb", "Phrase"];

const ALL_CATEGORIES: Category[] = [
  "Tech & Code",
  "UI / UX",
  "Error & Debug",
  "Daily Conversation",
  "Professional",
];

// Category styles — active state via bg/border/text, rest as transparent tinted pill
const CATEGORY_ACTIVE: Record<Category, string> = {
  "Tech & Code": "bg-cyan-600 border-cyan-500 text-white",
  "UI / UX": "bg-pink-600 border-pink-500 text-white",
  "Error & Debug": "bg-red-600 border-red-500 text-white",
  "Daily Conversation": "bg-emerald-600 border-emerald-500 text-white",
  Professional: "bg-amber-600 border-amber-500 text-white",
};

const CATEGORY_IDLE: Record<Category, string> = {
  "Tech & Code": "border-cyan-500/30 text-cyan-400",
  "UI / UX": "border-pink-500/30 text-pink-400",
  "Error & Debug": "border-red-500/30 text-red-400",
  "Daily Conversation": "border-emerald-500/30 text-emerald-400",
  Professional: "border-amber-500/30 text-amber-400",
};

type ViewMode = "grid" | "list";

export default function VocabDeck() {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<WordType | "All">("All");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return words.filter((w) => {
      const matchesQuery =
        !q ||
        w.word.toLowerCase().includes(q) ||
        w.translation.toLowerCase().includes(q) ||
        w.contextEn.toLowerCase().includes(q);
      const matchesType = activeType === "All" || w.type === activeType;
      const matchesCat =
        activeCategory === "All" || w.category === activeCategory;
      return matchesQuery && matchesType && matchesCat;
    });
  }, [query, activeType, activeCategory]);

  const typeCounts = useMemo(() => {
    const base =
      activeCategory === "All"
        ? words
        : words.filter((w) => w.category === activeCategory);
    const counts: Record<string, number> = { All: base.length };
    ALL_TYPES.forEach((t) => {
      counts[t] = base.filter((w) => w.type === t).length;
    });
    return counts;
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: words.length };
    ALL_CATEGORIES.forEach((c) => {
      counts[c] = words.filter((w) => w.category === c).length;
    });
    return counts;
  }, []);

  const hasActiveFilters =
    activeCategory !== "All" || activeType !== "All" || query;

  const clearAll = () => {
    setQuery("");
    setActiveType("All");
    setActiveCategory("All");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
      {/* ── Top bar: search + view toggle ───────────────────── */}
      <div className="flex gap-2 mb-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          <input
            id="vocab-search"
            type="text"
            placeholder="Kelime veya çeviri ara…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-800/70 border border-white/8 rounded-xl pl-9 pr-9 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 transition"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition"
              aria-label="Aramayı temizle"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter toggle (mobile) + view toggle */}
        <div className="flex gap-1.5">
          {/* Filter button — always visible */}
          <button
            id="toggle-filters"
            aria-label="Filtreleri aç/kapat"
            onClick={() => setFiltersOpen((p) => !p)}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${
              filtersOpen || hasActiveFilters
                ? "bg-violet-600 border-violet-500 text-white"
                : "bg-slate-800/70 border-white/8 text-slate-400 hover:text-white"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline text-xs">Filtrele</span>
            {hasActiveFilters && (
              <span className="w-1.5 h-1.5 rounded-full bg-violet-300 sm:hidden" />
            )}
          </button>

          {/* View toggle — hide on xs, show from sm */}
          <div className="hidden sm:flex rounded-xl overflow-hidden border border-white/8">
            <button
              id="view-grid"
              aria-label="Grid görünüm"
              onClick={() => setViewMode("grid")}
              className={`px-3 py-2.5 transition ${
                viewMode === "grid"
                  ? "bg-violet-600 text-white"
                  : "bg-slate-800/70 text-slate-400 hover:text-white"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              id="view-list"
              aria-label="Liste görünüm"
              onClick={() => setViewMode("list")}
              className={`px-3 py-2.5 transition ${
                viewMode === "list"
                  ? "bg-violet-600 text-white"
                  : "bg-slate-800/70 text-slate-400 hover:text-white"
              }`}
            >
              <Rows3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Collapsible filter panel ─────────────────────────── */}
      {filtersOpen && (
        <div className="mb-4 rounded-2xl bg-slate-800/50 border border-white/6 p-4 space-y-4">
          {/* Category — horizontal scroll */}
          <div>
            <p className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase mb-2">
              Kategori
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
              <button
                id="cat-all"
                onClick={() => setActiveCategory("All")}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  activeCategory === "All"
                    ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20"
                    : "bg-slate-700/50 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                Tümü{" "}
                <span className="ml-1 opacity-60">{words.length}</span>
              </button>
              {ALL_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    id={`cat-${cat.replace(/[\s/]+/g, "-")}`}
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      isActive
                        ? `${CATEGORY_ACTIVE[cat]} shadow-lg`
                        : `bg-slate-700/40 ${CATEGORY_IDLE[cat]} hover:text-white`
                    }`}
                  >
                    {cat}
                    <span className="ml-1.5 opacity-60 text-[10px]">
                      {categoryCounts[cat]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Type — horizontal scroll */}
          <div>
            <p className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase mb-2">
              Kelime Türü
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
              {(["All", ...ALL_TYPES] as const).map((t) => (
                <button
                  key={t}
                  id={`filter-${t}`}
                  onClick={() => setActiveType(t)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    activeType === t
                      ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20"
                      : "bg-slate-700/40 border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {t === "All" ? "Tümü" : t}
                  <span className="ml-1.5 text-[10px] opacity-60">
                    {typeCounts[t] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Clear */}
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-violet-400 hover:text-violet-300 underline underline-offset-2 transition"
            >
              Tüm filtreleri temizle
            </button>
          )}
        </div>
      )}

      {/* ── Results bar ──────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-slate-500">
          <span className="text-violet-400 font-semibold">{filtered.length}</span>
          <span className="text-slate-600"> / {words.length} kelime</span>
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="ml-3 hidden sm:inline text-violet-400 hover:underline"
            >
              Temizle
            </button>
          )}
        </p>
        {/* Mobile col count hint */}
        <p className="text-[10px] text-slate-600 sm:hidden">
          Çevirmek için kartlara dokunun
        </p>
      </div>

      {/* ── Card grid ─────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <p className="text-4xl">🔍</p>
          <p className="text-slate-500 text-sm text-center">
            Aramanızla eşleşen kelime bulunamadı.
          </p>
          <button
            onClick={clearAll}
            className="text-violet-400 text-sm hover:underline"
          >
            Filtreleri temizle
          </button>
        </div>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? // Mobile: 1 col → sm: 2 col → lg: 3 col → xl: 4 col
                "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
              : "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
          }
        >
          {filtered.map((w) => (
            <WordCard key={w.id} word={w} />
          ))}
        </div>
      )}
    </div>
  );
}
