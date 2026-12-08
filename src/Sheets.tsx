import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, ShieldCheck, Wallet, Check, Sparkles, Calculator, CheckCircle2, Download, Bell, Info as InfoIcon, Star } from "lucide-react";
import { Sheet, CloseBtn, PlanBadge, Ring } from "./ui";
import { planById, inr, fmtDate, type Info, type Policy } from "./data";

/* ---------------- PAY ---------------- */
export function PaySheet({ policy, onClose, onConfirm, onToast }: { policy: Policy | null; onClose: () => void; onConfirm: (p: Policy) => void; onToast: (m: string) => void }) {
  const [stage, setStage] = useState<"review" | "processing" | "done">("review");
  const key = useMemo(() => `mylic-pay-${Math.random().toString(16).slice(2, 10)}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`, [policy?.id, policy?.paid]);
  useEffect(() => { if (policy) setStage("review"); }, [policy?.id]);
  if (!policy) return null;
  const plan = planById(policy.planId);
  const pay = () => {
    setStage("processing");
    setTimeout(() => { onConfirm(policy); setStage("done"); }, 1400);
  };
  return (
    <Sheet open onClose={stage === "processing" ? () => {} : onClose}>
      {stage === "done" ? (
        <div className="px-6 pt-4 pb-4 text-center">
          <div className="mx-auto flex h-24 w-24 animate-pop items-center justify-center rounded-full bg-emerald-100">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/40"><Check size={36} strokeWidth={3.5} /></span>
          </div>
          <h3 className="mt-5 text-2xl font-extrabold text-navy-900">Demo payment recorded</h3>
          <p className="mt-1 text-sm text-slate-500">{inr(policy.premium)} for {plan.name}</p>
          <div className="mt-5 rounded-2xl bg-navy-50 p-4 text-left text-sm">
            <div className="flex justify-between py-1"><span className="text-slate-500">Receipt no.</span><span className="font-mono font-bold text-navy-800">RCPT-{key.slice(10, 18).toUpperCase()}</span></div>
            <div className="flex justify-between py-1"><span className="text-slate-500">Status</span><span className="font-bold text-emerald-600">Simulated · No money charged</span></div>
          </div>
          <div className="mt-5 flex gap-3">
            <button onClick={() => onToast("Receipt downloaded (demo)")} className="press flex flex-1 items-center justify-center gap-2 rounded-2xl bg-navy-50 py-3.5 font-bold text-navy-700"><Download size={18} /> Receipt</button>
            <button onClick={onClose} className="press flex-1 rounded-2xl bg-gradient-to-r from-navy-600 to-navy-800 py-3.5 font-bold text-white">Done</button>
          </div>
        </div>
      ) : (
        <div className="px-5 pt-2">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-700"><Wallet size={24} /></span>
            <div className="flex-1">
              <p className="text-[11px] font-extrabold tracking-wider text-navy-600">SIMULATED DEMO PAYMENT</p>
              <p className="text-xl font-extrabold text-navy-900">{plan.name}</p>
            </div>
            <CloseBtn onClick={onClose} />
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-[13.5px] font-semibold text-amber-800">
            <AlertTriangle size={20} className="shrink-0 text-amber-500" /> Simulated Demo Payment — No Real Money Charged.
          </div>
          <div className="mt-4 rounded-3xl border border-navy-100 p-4 text-sm">
            {[["Synthetic Policy No.", policy.id], ["Next due date", fmtDate(policy.due)], ["Installments paid", `${policy.paid} of ${policy.total} premiums paid`], ["Payment Mode", "Simulated Demo (INR)"]].map(([a, b]) => (
              <div key={a} className="flex justify-between gap-3 py-2"><span className="text-slate-500">{a}</span><span className="text-right font-mono text-[13px] font-semibold text-navy-800">{b}</span></div>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-navy-100 pt-4">
              <span className="font-bold text-navy-800">Server-verified premium</span>
              <span className="text-xl font-extrabold text-navy-800">{inr(policy.premium)} (INR)</span>
            </div>
          </div>
          <p className="mt-3 flex gap-2 text-xs text-slate-500"><ShieldCheck size={18} className="shrink-0 text-navy-600" /> Policy ownership and premium amount are verified on the server before recording.</p>
          <p className="mt-1 font-mono text-[11px] break-all text-slate-400">Attempt key: {key}</p>
          <button onClick={pay} disabled={stage === "processing"} className="press mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-navy-600 to-navy-800 py-4 text-[17px] font-bold text-white shadow-lg shadow-navy-700/30 disabled:opacity-80">
            {stage === "processing" ? <><span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Verifying…</> : `Confirm Demo Pay (${inr(policy.premium)})`}
          </button>
          <button onClick={onClose} disabled={stage === "processing"} className="press mt-3 w-full rounded-2xl bg-white py-3.5 text-[16px] font-bold text-navy-800 ring-1 ring-navy-100">Close</button>
        </div>
      )}
    </Sheet>
  );
}

/* ---------------- PLAN ---------------- */
export function PlanSheet({ planId, sa: saInit, onClose, onAsk, onBuy }: { planId: string | null; sa?: number; onClose: () => void; onAsk: (q: string) => void; onBuy: (name: string) => void }) {
  const plan = planId ? planById(planId) : null;
  const [age, setAge] = useState(30);
  const [sa, setSa] = useState(1000000);
  useEffect(() => {
    if (plan) {
      setAge(Math.min(plan.ageMax, Math.max(plan.ageMin, plan.cat === "Child" ? 5 : plan.cat === "Pension" ? 45 : 30)));
      setSa(saInit ?? (plan.cat === "Term" ? 10000000 : 1000000));
    }
  }, [planId, saInit]);
  if (!plan) return null;
  const prem = Math.round((sa / 1000) * (plan.base + plan.ageF * age) / 10) * 10;
  const saMax = plan.cat === "Term" ? 20000000 : 5000000;
  const clampedSa = Math.min(sa, saMax);
  const pct = (v: number, a: number, b: number) => `${((v - a) / (b - a)) * 100}%`;
  return (
    <Sheet open onClose={onClose}>
      <div className="px-5 pt-1">
        <div className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${plan.grad} p-5 text-white shadow-xl`}>
          <span className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/20" />
          <span className="pointer-events-none absolute -bottom-14 left-10 h-36 w-36 rounded-full bg-white/10" />
          <div className="relative flex items-start justify-between">
            <PlanBadge plan={plan} size={64} />
            <CloseBtn onClick={onClose} dark />
          </div>
          <p className="relative mt-4 text-xs font-bold text-white/85">Plan {plan.no} · {plan.cat} · {plan.tag}</p>
          <h3 className="relative text-[26px] leading-tight font-extrabold">{plan.name}</h3>
          <p className="relative mt-2 text-[13.5px] leading-snug text-white/90">{plan.blurb}</p>
        </div>

        <div className="mt-4 flex items-center gap-4 rounded-3xl bg-navy-50 p-4">
          <Ring value={plan.match} size={64} stroke={7} color="#FF9F1C" track="#fff"><span className="text-lg font-extrabold text-navy-800">{plan.match}%</span></Ring>
          <div>
            <p className="flex items-center gap-1 text-[11px] font-extrabold tracking-wider text-saffron-600"><Star size={12} fill="currentColor" /> MITRA'S MATCH SCORE</p>
            <p className="text-[13.5px] leading-snug font-semibold text-navy-800">{plan.bestFor}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[["MIN AGE", plan.minAgeLabel], ["MAX AGE", plan.maxAgeLabel], ["TERM", plan.term]].map(([a, b]) => (
            <div key={a} className="rounded-2xl bg-navy-50/70 p-3 text-center">
              <p className="text-[10px] font-bold tracking-wider text-slate-500">{a}</p>
              <p className="mt-0.5 text-[13.5px] leading-tight font-extrabold text-navy-800">{b}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-[12.5px] font-medium text-amber-800">
          <InfoIcon size={19} className="shrink-0 text-amber-500" /> Prototype Sample — Unverified · Academic reference only; verify official figures on licindia.in.
        </div>

        <h4 className="mt-5 text-[17px] font-extrabold text-navy-900">Key benefits (Sample)</h4>
        <ul className="mt-3 space-y-2.5">
          {plan.benefits.map((b) => (
            <li key={b} className="flex items-center gap-3 text-[15px] text-slate-700"><CheckCircle2 className="shrink-0 text-emerald-500" size={22} /> {b}</li>
          ))}
        </ul>

        <div className="mt-5 rounded-3xl border border-navy-100 p-4">
          <h4 className="flex items-center gap-2 text-[17px] font-extrabold text-navy-900"><Calculator size={20} className="text-navy-600" /> Premium estimator</h4>
          <div className="mt-4">
            <div className="mb-2 flex justify-between text-sm text-slate-600"><span>{plan.cat === "Child" ? "Child's age" : "Your age"}</span><b className="text-navy-800">{age} yrs</b></div>
            <input type="range" min={plan.ageMin} max={plan.ageMax} value={age} onChange={(e) => setAge(+e.target.value)} style={{ ["--p" as string]: pct(age, plan.ageMin, plan.ageMax) }} />
          </div>
          <div className="mt-5">
            <div className="mb-2 flex justify-between text-sm text-slate-600"><span>Sum assured</span><b className="text-navy-800">{inr(clampedSa)}</b></div>
            <input type="range" min={500000} max={saMax} step={500000} value={clampedSa} onChange={(e) => setSa(+e.target.value)} style={{ ["--p" as string]: pct(clampedSa, 500000, saMax) }} />
          </div>
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-navy-50 p-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Illustrative yearly estimate (demo rate)</p>
              <p className="text-3xl font-extrabold text-navy-800">{inr(prem)}</p>
              <p className="text-[11px] text-slate-500">≈ {inr(prem / 12)} / month</p>
            </div>
            <div className="text-right text-xs text-slate-500">Indicative only<br />Not official quote</div>
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          <button onClick={() => { onClose(); onAsk(`Explain ${plan.name} for me`); }} className="press flex flex-1 items-center justify-center gap-2 rounded-2xl bg-navy-50 py-4 font-bold text-navy-700"><Sparkles size={18} /> Ask Mitra</button>
          <button onClick={() => onBuy(plan.name)} className="press flex-[1.2] rounded-2xl bg-gradient-to-r from-navy-600 to-navy-800 py-4 font-bold text-white shadow-lg shadow-navy-700/30">Buy now (Demo)</button>
        </div>
      </div>
    </Sheet>
  );
}

/* ---------------- INFO ---------------- */
export function InfoSheet({ info, onClose, onAction }: { info: Info | null; onClose: () => void; onAction: (i: Info, ask: boolean) => void }) {
  if (!info) return null;
  const Icon = info.icon;
  return (
    <Sheet open onClose={onClose}>
      <div className="px-5 pt-2">
        <div className="flex items-center gap-3">
          <span className={`flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-br ${info.grad} text-white shadow-lg`}><Icon size={28} /></span>
          <div className="flex-1"><p className="text-[22px] leading-tight font-extrabold text-navy-900">{info.title}</p><p className="text-xs font-medium text-slate-500">{info.sub}</p></div>
          <CloseBtn onClick={onClose} />
        </div>
        <p className="mt-4 text-[14px] leading-relaxed text-slate-600">{info.desc}</p>
        <div className="mt-4 divide-y divide-navy-50 rounded-3xl border border-navy-100 px-4">
          {info.rows.map(([a, b]) => (
            <div key={a + b} className="flex items-center justify-between gap-3 py-3.5 text-sm"><span className="font-semibold text-navy-800">{a}</span><span className="text-right text-slate-500">{b}</span></div>
          ))}
        </div>
        <div className="mt-5 flex gap-3">
          {info.ask && <button onClick={() => onAction(info, true)} className="press flex flex-1 items-center justify-center gap-2 rounded-2xl bg-navy-50 py-4 font-bold text-navy-700"><Sparkles size={18} /> Ask Mitra</button>}
          {info.action && <button onClick={() => onAction(info, false)} className="press flex-1 rounded-2xl bg-gradient-to-r from-navy-600 to-navy-800 py-4 font-bold text-white shadow-lg shadow-navy-700/30">{info.action}</button>}
          {!info.action && !info.ask && <button onClick={onClose} className="press flex-1 rounded-2xl bg-navy-50 py-4 font-bold text-navy-700">Got it</button>}
        </div>
      </div>
    </Sheet>
  );
}

/* ---------------- NOTIFICATIONS ---------------- */
export function NotifSheet({ open, onClose, due }: { open: boolean; onClose: () => void; due: string }) {
  const items = [
    { t: "Premium due soon", b: due, c: "bg-amber-100 text-amber-600", i: Bell },
    { t: "Mitra insight", b: "Your protection score can improve with a term top-up.", c: "bg-indigo-100 text-indigo-600", i: Sparkles },
    { t: "Nominee check", b: "Review your 2 nominees once a year.", c: "bg-emerald-100 text-emerald-600", i: ShieldCheck },
  ];
  return (
    <Sheet open={open} onClose={onClose}>
      <div className="px-5 pt-2">
        <div className="flex items-center justify-between"><h3 className="text-[22px] font-extrabold text-navy-900">Notifications</h3><CloseBtn onClick={onClose} /></div>
        <div className="mt-4 space-y-3">
          {items.map((n) => (
            <div key={n.t} className="flex items-start gap-3 rounded-2xl bg-navy-50/70 p-4">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${n.c}`}><n.i size={19} /></span>
              <div><p className="font-extrabold text-navy-900">{n.t}</p><p className="text-[13px] text-slate-500">{n.b}</p></div>
            </div>
          ))}
        </div>
      </div>
    </Sheet>
  );
}
