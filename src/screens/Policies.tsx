import { Wallet, Download, Sparkles, FileText, Plus, ShieldCheck } from "lucide-react";
import { planById, inr, short, fmtDate, daysUntil, type Policy } from "../data";
import { LicEmblem, PlanBadge, Ring } from "../ui";

interface Props {
  policies: Policy[];
  onPay: (p: Policy) => void;
  onAsk: (q: string) => void;
  onToast: (m: string) => void;
  onTabPlans: () => void;
}

export default function Policies({ policies, onPay, onAsk, onToast, onTabPlans }: Props) {
  const total = policies.reduce((s, p) => s + p.sa, 0);
  const yearly = policies.reduce((s, p) => s + p.premium * (p.mode === "Monthly" ? 12 : 1), 0);
  return (
    <div className="pb-36">
      <header className="flex items-center justify-between px-5 pt-6">
        <div>
          <p className="text-[13px] font-medium text-slate-500">{policies.length} active · {short(total)} demo cover</p>
          <h1 className="text-[28px] font-extrabold tracking-tight text-navy-800">My policies</h1>
        </div>
        <span className="rounded-2xl bg-navy-700 p-1.5 shadow-lg shadow-navy-700/30"><LicEmblem size={40} /></span>
      </header>

      {/* Summary */}
      <div className="relative mx-4 mt-5 flex items-center gap-4 overflow-hidden rounded-[26px] bg-gradient-to-br from-navy-600 to-navy-900 p-5 text-white shadow-xl shadow-navy-800/30">
        <span className="pointer-events-none absolute -right-8 -bottom-12 h-40 w-40 rounded-full bg-saffron-500/35 blur-2xl" />
        <Ring value={100} size={64} stroke={7} color="#34D399" track="rgba(255,255,255,.2)"><ShieldCheck size={26} className="text-emerald-300" /></Ring>
        <div className="relative flex-1">
          <p className="text-xs font-semibold text-navy-200">Total life cover</p>
          <p className="text-2xl font-extrabold">{inr(total)}</p>
          <p className="text-xs text-navy-200">Yearly premium outgo ≈ <b className="text-saffron-300">{inr(yearly)}</b></p>
        </div>
      </div>

      <div className="mt-5 space-y-4 px-4">
        {policies.map((p, i) => {
          const plan = planById(p.planId);
          const pct = Math.round((p.paid / p.total) * 100);
          const days = daysUntil(p.due);
          return (
            <article key={p.id} style={{ animationDelay: `${i * 80}ms` }} className="animate-fade-up overflow-hidden rounded-[28px] bg-white shadow-[0_14px_36px_-16px_rgba(20,29,92,0.35)] ring-1 ring-navy-100">
              <div className={`h-1.5 bg-gradient-to-r ${plan.grad}`} />
              <div className="p-5 pb-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-extrabold tracking-wide text-emerald-700">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> IN FORCE
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">{p.id}</span>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <PlanBadge plan={plan} size={56} />
                  <div>
                    <p className="text-[18px] leading-tight font-extrabold text-navy-900">{plan.name}</p>
                    <p className="text-xs font-medium text-slate-500">{plan.cat} · Plan {plan.no}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[["Sum assured", inr(p.sa)], [p.mode, inr(p.premium)], ["Next due", fmtDate(p.due)]].map(([a, b]) => (
                    <div key={a} className="rounded-2xl bg-navy-50/70 p-2.5">
                      <p className="text-[10.5px] font-semibold text-slate-500">{a}</p>
                      <p className="text-[13px] font-extrabold text-navy-800">{b}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-500">
                    <span>{p.paid} of {p.total} premiums paid</span>
                    <span className="font-extrabold text-navy-700">{pct}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-navy-100">
                    <div className="h-full rounded-full bg-gradient-to-r from-navy-600 via-navy-500 to-saffron-500 transition-all duration-700" style={{ width: `${Math.max(pct, 3)}%` }} />
                  </div>
                  <p className="mt-2 text-[11px] text-slate-400">Due in {days} days</p>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-navy-100 border-t border-navy-100">
                <button onClick={() => onPay(p)} className="press flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-navy-700"><Wallet size={17} /> Pay</button>
                <button onClick={() => onToast(`Receipt for ${plan.name} saved (demo)`)} className="press flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-navy-700"><Download size={17} /> Receipt</button>
                <button onClick={() => onAsk(`Explain my ${plan.name} policy`)} className="press flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-saffron-600"><Sparkles size={17} /> Explain</button>
              </div>
            </article>
          );
        })}

        <button onClick={onTabPlans} className="press flex w-full items-center justify-center gap-2 rounded-[24px] border-2 border-dashed border-navy-200 py-5 font-bold text-navy-600">
          <Plus size={20} /> Add another policy
        </button>
        <button onClick={() => onToast("Policy & premium statement downloaded (demo)")} className="press flex w-full items-center justify-center gap-2 rounded-[24px] bg-white py-4 font-bold text-navy-700 ring-1 ring-navy-100">
          <FileText size={19} /> Policy &amp; Premium Statement
        </button>
      </div>
    </div>
  );
}
