import { useCallback, useEffect, useRef, useState } from "react";
import { Home as HomeIcon, ShieldCheck, FileText, UserCircle2, Sparkles, CheckCircle2, Lightbulb } from "lucide-react";
import { addMonths, daysUntil, getInfo, initialPolicies, planById, inr, fmtDate, type Info, type Lang, type Policy, type Tab } from "./data";
import { LicLockup, MitraMascot } from "./ui";
import { PaySheet, PlanSheet, InfoSheet, NotifSheet } from "./Sheets";
import Home from "./screens/Home";
import Plans from "./screens/Plans";
import Policies from "./screens/Policies";
import Mitra from "./screens/Mitra";
import Profile from "./screens/Profile";

const NAV = {
  en: { home: "Home", plans: "Plans", mitra: "Mitra AI", policies: "Policies", profile: "Profile" },
  hi: { home: "होम", plans: "प्लान", mitra: "मित्र AI", policies: "पॉलिसी", profile: "प्रोफ़ाइल" },
};

const RECOMMENDATIONS = [
  ["Make the hero a promise, not a menu", "Lead with the family cover amount and a protected-family illustration — it answers “am I safe?” in one glance."],
  ["One primary action: Pay", "The due-date ring + countdown turns a boring reminder into urgency. Auto-pay sits beside it to remove the task forever."],
  ["Protection Score & gap nudges", "Turn raw policy data into advice: 12× income rule, gap to close, one tap to a top-up plan."],
  ["Colour-code services", "12 e-services get distinct gradient tiles, so muscle memory forms by colour, not just by reading labels."],
  ["Mitra as a co-pilot", "Floating centre tab, mascot personality, quick-reply chips, bilingual toggle and ‘Explain’ on every policy."],
  ["Production hardening", "Real LIC branding needs written permission. Add biometric/PIN, session timeouts, server-side premium checks and WCAG AA contrast audits."],
];

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [lang, setLang] = useState<Lang>("en");
  const [policies, setPolicies] = useState<Policy[]>(initialPolicies);
  const [autoPay, setAutoPay] = useState(false);
  const [biometric, setBiometric] = useState(false);
  const [reminders, setReminders] = useState(true);
  const [payFor, setPayFor] = useState<Policy | null>(null);
  const [plan, setPlan] = useState<{ id: string; sa?: number } | null>(null);
  const [info, setInfo] = useState<Info | null>(null);
  const [notif, setNotif] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [seed, setSeed] = useState<{ text: string; id: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const seedId = useRef(1);

  const showToast = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (text: string) => {
    setSeed({ text, id: seedId.current++ });
    setTab("mitra");
  };
  const openService = (key: string) => {
    if (key === "pay") return setPayFor([...policies].sort((a, b) => a.due - b.due)[0]);
    setInfo(getInfo(key, policies));
  };
  const confirmPay = (p: Policy) =>
    setPolicies((ps) => ps.map((x) => (x.id === p.id ? { ...x, paid: x.paid + 1, due: addMonths(x.due, x.mode === "Monthly" ? 1 : 12) } : x)));

  const onInfoAction = (i: Info, askMitra: boolean) => {
    setInfo(null);
    if (askMitra && i.ask) return ask(i.ask);
    if (i.title === "Policy Status") return setTab("policies");
    if (i.sub === "Find help nearby") return setInfo(getInfo("branch", policies));
    showToast(`${i.action} — demo only`);
  };

  const next = [...policies].sort((a, b) => a.due - b.due)[0];
  const livePay = payFor ? policies.find((p) => p.id === payFor.id) ?? payFor : null;
  const n = NAV[lang];

  const navItem = (k: Tab, label: string, Icon: typeof HomeIcon) => {
    const on = tab === k;
    return (
      <button key={k} onClick={() => setTab(k)} className={`press flex flex-col items-center gap-1 rounded-2xl py-2 transition-colors ${on ? "bg-navy-100/90 text-navy-700" : "text-slate-400"}`}>
        <Icon size={23} strokeWidth={on ? 2.4 : 2} />
        <span className={`text-[11px] ${on ? "font-extrabold" : "font-semibold"}`}>{label}</span>
      </button>
    );
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center gap-14 overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 lg:p-6">
      <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-saffron-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-32 h-[28rem] w-[28rem] rounded-full bg-sky-500/20 blur-3xl" />

      {/* Desktop recommendations panel */}
      <aside className="relative hidden w-[440px] shrink-0 text-white xl:block">
        <LicLockup scale={1.1} />
        <h1 className="mt-6 text-[40px] leading-[1.1] font-extrabold tracking-tight">MyLIC, <span className="bg-gradient-to-r from-saffron-300 to-saffron-500 bg-clip-text text-transparent">reimagined.</span></h1>
        <p className="mt-3 text-navy-200">A clearer, friendlier policyholder app — try every screen in the phone beside you.</p>
        <div className="mt-6 space-y-3">
          {RECOMMENDATIONS.map(([t, b], i) => (
            <div key={t} className="glass flex gap-3 rounded-2xl p-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-saffron-500/90 text-sm font-extrabold text-navy-900">{i + 1}</span>
              <div><p className="text-sm font-extrabold">{t}</p><p className="text-xs leading-relaxed text-navy-200">{b}</p></div>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-2 text-[11px] text-navy-300"><Lightbulb size={14} className="text-saffron-400" /> Academic prototype · synthetic data · independent logo recreation, not affiliated with LIC.</p>
      </aside>

      {/* PHONE */}
      <div className="relative h-dvh w-full overflow-hidden bg-navy-50 text-slate-800 lg:h-[880px] lg:max-h-[calc(100dvh-3rem)] lg:w-[410px] lg:rounded-[46px] lg:border-[9px] lg:border-navy-950 lg:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7)] lg:ring-1 lg:ring-white/20">
        <div className="absolute inset-0">
          {tab === "mitra" ? (
            <div key="mitra" className="h-full animate-fade-up"><Mitra lang={lang} setLang={setLang} policies={policies} seed={seed} /></div>
          ) : (
            <div key={tab} className="no-scrollbar h-full animate-fade-up overflow-y-auto">
              {tab === "home" && (
                <Home lang={lang} policies={policies} autoPay={autoPay} setAutoPay={(v) => { setAutoPay(v); showToast(v ? "Auto-pay enabled (demo)" : "Auto-pay disabled"); }}
                  onPay={setPayFor} onService={openService} onPlan={(id, sa) => setPlan({ id, sa })} onTab={setTab} onAsk={ask} onNotif={() => setNotif(true)} />
              )}
              {tab === "plans" && <Plans onPlan={(id) => setPlan({ id })} onAsk={ask} />}
              {tab === "policies" && <Policies policies={policies} onPay={setPayFor} onAsk={ask} onToast={showToast} onTabPlans={() => setTab("plans")} />}
              {tab === "profile" && <Profile lang={lang} setLang={setLang} biometric={biometric} setBiometric={setBiometric} reminders={reminders} setReminders={setReminders} onInfo={(k) => setInfo(getInfo(k, policies))} onToast={showToast} />}
            </div>
          )}
        </div>

        {/* Floating bottom nav */}
        <nav className="absolute inset-x-3 bottom-4 z-30 grid grid-cols-5 items-center rounded-[28px] bg-white/90 px-2 py-2 shadow-[0_18px_40px_-8px_rgba(20,29,92,0.45)] ring-1 ring-navy-100 backdrop-blur-xl">
          {navItem("home", n.home, HomeIcon)}
          {navItem("plans", n.plans, ShieldCheck)}
          <button onClick={() => setTab("mitra")} aria-label="Mitra AI" className="press relative flex flex-col items-center">
            <span className={`-mt-9 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-gradient-to-br from-navy-500 to-navy-900 shadow-xl shadow-navy-800/50 ring-4 ring-white ${tab === "mitra" ? "" : "animate-ring"}`}>
              {tab === "mitra" ? <Sparkles size={30} className="text-saffron-400" /> : <MitraMascot size={58} float={false} />}
            </span>
            <span className={`mt-1 text-[11px] ${tab === "mitra" ? "font-extrabold text-navy-700" : "font-bold text-navy-800"}`}>{n.mitra}</span>
          </button>
          {navItem("policies", n.policies, FileText)}
          {navItem("profile", n.profile, UserCircle2)}
        </nav>

        {/* Overlays */}
        <PaySheet policy={livePay} onClose={() => setPayFor(null)} onConfirm={confirmPay} onToast={showToast} />
        <PlanSheet planId={plan?.id ?? null} sa={plan?.sa} onClose={() => setPlan(null)} onAsk={ask} onBuy={(nm) => { setPlan(null); showToast(`Demo proposal for ${nm} started — nothing purchased`); }} />
        <InfoSheet info={info} onClose={() => setInfo(null)} onAction={onInfoAction} />
        <NotifSheet open={notif} onClose={() => setNotif(false)} due={`${planById(next.planId).name}: ${inr(next.premium)} due ${fmtDate(next.due)} (in ${daysUntil(next.due)} days)`} />

        {toast && (
          <div className="absolute top-4 left-1/2 z-[60] flex max-w-[88%] -translate-x-1/2 animate-fade-up items-center gap-2 rounded-full bg-navy-900 px-4 py-3 text-[13px] font-semibold text-white shadow-2xl ring-1 ring-white/20">
            <CheckCircle2 size={18} className="shrink-0 text-emerald-400" /> {toast}
          </div>
        )}
      </div>
    </div>
  );
}
