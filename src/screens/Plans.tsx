import { useMemo, useState } from "react";
import { Search, ChevronRight, Star, Sparkles, X } from "lucide-react";
import { PLANS, type Cat } from "../data";
import { LicEmblem, PlanBadge } from "../ui";

const FILTERS: ("All" | Cat)[] = ["All", "Endowment", "Whole Life", "Term", "Child", "Pension"];

export default function Plans({ onPlan, onAsk }: { onPlan: (id: string) => void; onAsk: (q: string) => void }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState<"All" | Cat>("All");
  const list = useMemo(
    () => PLANS.filter((p) => (f === "All" || p.cat === f) && (p.name + p.cat + p.tag).toLowerCase().includes(q.toLowerCase())),
    [q, f]
  );
  const pick = PLANS.find((p) => p.id === "techterm")!;

  return (
    <div className="pb-36">
      <header className="flex items-center justify-between px-5 pt-6">
        <div>
          <p className="text-[13px] font-medium text-slate-500">Find the right protection (Sample catalogue)</p>
          <h1 className="text-[28px] font-extrabold tracking-tight text-navy-800">Explore plans</h1>
        </div>
        <span className="rounded-2xl bg-navy-700 p-1.5 shadow-lg shadow-navy-700/30"><LicEmblem size={40} /></span>
      </header>

      <div className="mx-4 mt-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-sm ring-1 ring-navy-100 focus-within:ring-2 focus-within:ring-navy-500">
        <Search size={20} className="text-navy-300" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Jeevan Umang, Tech-Term…" className="min-w-0 flex-1 bg-transparent text-[15px] text-navy-900 outline-none placeholder:text-slate-400" />
        {q && <button onClick={() => setQ("")} aria-label="Clear"><X size={18} className="text-slate-400" /></button>}
      </div>

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {FILTERS.map((c) => (
          <button key={c} onClick={() => setF(c)} className={`press shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${f === c ? "bg-navy-700 text-white shadow-lg shadow-navy-700/30" : "bg-white text-navy-800 ring-1 ring-navy-100"}`}>{c}</button>
        ))}
      </div>

      {/* Mitra's pick */}
      {f === "All" && !q && (
        <button onClick={() => onPlan(pick.id)} className="press relative mx-4 mt-5 flex w-[calc(100%-2rem)] items-center gap-4 overflow-hidden rounded-[26px] bg-gradient-to-br from-navy-700 to-navy-950 p-4 text-left text-white shadow-xl shadow-navy-900/30">
          <span className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-sky-400/30 blur-2xl" />
          <PlanBadge plan={pick} size={64} />
          <div className="relative flex-1">
            <p className="flex items-center gap-1 text-[10.5px] font-extrabold tracking-widest text-saffron-400"><Sparkles size={12} /> MITRA'S TOP PICK FOR YOU</p>
            <p className="mt-1 text-[17px] font-extrabold">{pick.name}</p>
            <p className="text-xs text-navy-200">{pick.match}% match · closes your cover gap</p>
          </div>
          <ChevronRight className="relative text-white/70" />
        </button>
      )}

      <div className="mt-5 space-y-3.5 px-4">
        {list.map((p, i) => (
          <button key={p.id} onClick={() => onPlan(p.id)} style={{ animationDelay: `${i * 50}ms` }} className="press animate-fade-up flex w-full items-center gap-4 rounded-[26px] bg-white p-4 text-left shadow-[0_10px_30px_-14px_rgba(20,29,92,0.3)] ring-1 ring-navy-100">
            <PlanBadge plan={p} size={62} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[11px] font-extrabold tracking-wider text-navy-600 uppercase">{p.cat}</span>
                <span className="text-xs text-slate-400">Plan {p.no}</span>
              </div>
              <p className="mt-0.5 text-[17px] leading-tight font-extrabold text-navy-900">{p.name}</p>
              <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-slate-500">{p.blurb}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${p.soft}`}>{p.tag}</span>
                <span className="flex items-center gap-1 text-[11px] font-bold text-saffron-600"><Star size={12} fill="currentColor" /> {p.match}% match</span>
              </div>
            </div>
            <ChevronRight className="shrink-0 text-navy-300" />
          </button>
        ))}
        {list.length === 0 && (
          <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-navy-100">
            <p className="text-4xl">🔍</p>
            <p className="mt-2 font-bold text-navy-800">No plans found</p>
            <button onClick={() => onAsk("Which plan suits me?")} className="mt-3 text-sm font-bold text-navy-600">Ask Mitra instead →</button>
          </div>
        )}
      </div>
      <p className="mx-6 mt-5 text-center text-[11px] text-slate-400">Sample catalogue for academic purposes. Verify official plan details on licindia.in.</p>
    </div>
  );
}
