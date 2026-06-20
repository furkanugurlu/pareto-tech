import VocabDeck from "@/components/VocabDeck";
import { Code2, Zap, BookOpen, MessageSquare } from "lucide-react";
import { words } from "@/lib/words";

export default function Home() {
  const verbCount = words.filter((w) => w.type === "Verb").length;
  const phraseCount = words.filter((w) => w.type === "Phrase").length;
  const dailyCount = words.filter(
    (w) => w.category === "Daily Conversation"
  ).length;

  const stats = [
    {
      icon: <BookOpen className="w-4 h-4 text-violet-400" />,
      value: words.length,
      label: "Curated words",
      id: "stat-total",
    },
    {
      icon: <Code2 className="w-4 h-4 text-cyan-400" />,
      value: verbCount,
      label: "Action verbs",
      id: "stat-verbs",
    },
    {
      icon: <MessageSquare className="w-4 h-4 text-emerald-400" />,
      value: dailyCount,
      label: "Daily phrases",
      id: "stat-daily",
    },
    {
      icon: <Zap className="w-4 h-4 text-amber-400" />,
      value: phraseCount,
      label: "Idioms & phrases",
      id: "stat-phrases",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b border-white/5">
        {/* Glow blobs — scaled down on mobile */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-64 h-64 sm:w-96 sm:h-96 bg-violet-700/20 rounded-full blur-3xl" />
          <div className="absolute -top-10 right-1/4 w-40 h-40 sm:w-64 sm:h-64 bg-cyan-600/15 rounded-full blur-3xl" />
          <div className="absolute top-8 right-0 w-52 h-52 sm:w-80 sm:h-80 bg-indigo-700/15 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/25 text-violet-300 text-[11px] sm:text-xs font-semibold px-3 py-1.5 rounded-full mb-5 tracking-wide">
            <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            Pareto 80/20 · Tech Vocabulary
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-3 sm:mb-4">
            English for{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Devs &amp; Designers
            </span>
          </h1>

          {/* Subtitle — shorter on mobile */}
          <p className="max-w-2xl text-sm sm:text-base lg:text-lg text-slate-400 mb-7 sm:mb-10 leading-relaxed">
            Master the{" "}
            <strong className="text-slate-200">20% of technical words</strong>{" "}
            that show up in{" "}
            <strong className="text-slate-200">80% of your daily work</strong>{" "}
            — error logs, API docs, UI copy and code reviews.
          </p>

          {/* Stats — 2×2 on mobile, row on md+ */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-4">
            {stats.map((s) => (
              <div
                key={s.id}
                id={s.id}
                className="flex items-center gap-2.5 sm:gap-3 bg-white/4 border border-white/8 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3"
              >
                {s.icon}
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-white leading-none">
                    {s.value}
                  </p>
                  <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">
                    {s.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ── Deck ─────────────────────────────────────────────── */}
      <section aria-label="Vocabulary flashcards">
        <VocabDeck />
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-6 mt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2">
          <p className="text-[11px] sm:text-xs text-slate-600 text-center sm:text-left">
            &copy; {new Date().getFullYear()} ParetoTech · Built for developers
            &amp; designers
          </p>
          <p className="text-[11px] sm:text-xs text-slate-600">
            Powered by{" "}
            <span className="text-violet-500">Web Speech API</span> &amp;{" "}
            <span className="text-cyan-500">Next.js</span>
          </p>
        </div>
      </footer>
    </main>
  );
}
