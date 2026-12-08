import { useState } from "react";
import { Bell, BadgeCheck, Clock, Zap, ChevronRight, Sparkles, ArrowRight, ShieldAlert, TrendingUp, CalendarCheck, Baby, Landmark, Scale, Star } from "lucide-react";
import { PLANS, SERVICES, planById, inr, short, fmtDate, daysUntil, type Lang, type Policy, type Tab } from "../data";
import { LicLockup, FamilyShield, MitraMascot, PlanBadge, Ring, Toggle, useCountUp } from "../ui";

interface Props {
  lang: Lang;
  policies: Policy[];
  autoPay: boolean;
  setAutoPay: (v: boolean) => void;
  onPay: (p: Policy) => void;
  onService: (key: string) => void;
  onPlan: (id: string, sa?: number) => void;
  onTab: (t: Tab) => void;
  onAsk: (q: string) => void;
  onNotif: () => void;
}

const T = {
  en: { hi: "Namaste,", prot: "Your family is protected for (Demo)", pol: "active policies", demo: "Demo Profile", eserv: "e-Services", pop: "Popular plans", all: "See all", rec: "Mitra's recommendations", due: "PREMIUM DUE IN" },
  hi: { hi: "नमस्ते,", prot: "आपका परिवार सुरक्षित है (डेमो)", pol: "सक्रिय पॉलिसियां", demo: "डेमो प्रोफ़ाइल", eserv: "ई-सेवाएं", pop: "लोकप्रिय योजनाएं", all: "सभी देखें", rec: "मित्र की सिफ़ारिशें", due: "प्रीमियम देय" },
};

export default function Home({ lang, policies, autoPay, setAutoPay, onPay, onService, onPlan, onTab, onAsk, onNotif }: Props) {
  const t = T[lang];
  const total = policies.reduce((s, p) => s + p.sa, 0);
  const cover = useCountUp(total);
  const next = [...policies].sort((a, b) => a.due - b.due)[0];
  const nextPlan = planById(next.planId);
  const days = daysUntil(next.due);
  const [income, setIncome] = useState(10);

  const required = income * 12 * 1e5;
  const score = Math.min(100, Math.round((total / required) * 100));
  const gap = Math.max(0, required - total);
  const gapRounded = Math.min(20000000, Math.max(500000, Math.ceil(gap / 500000) * 500000));
  const tone = score < 50 ? { c: "#EF4444", l: "Needs attention", b: "bg-red-50 text-red-600" } : score < 85 ? { c: "#FF9F1C", l: "Good — room to grow", b: "bg-amber-50 text-amber-700" } : { c: "#10B981", l: "Well protected", b: "bg-emerald-50 text-emerald-700" };

  const recs = [
    { icon: ShieldAlert, grad: "from-[#FF7B7B] to-[#D9381E]", title: `Close a ${short(gap)} cover gap`, body: "Add a Tech-Term top-up — lowest cost per ₹1 Cr of cover.", cta: "See Tech-Term", run: () => onPlan("techterm", gapRounded), show: gap > 0 },
    { icon: CalendarCheck, grad: "from-[#27D69A] to-[#0A7F5A]", title: autoPay ? "Auto-pay is ON" : "Turn on Auto-pay", body: autoPay ? "Great — zero risk of a missed premium." : "Never miss a due date and avoid lapse risk.", cta: autoPay ? "Manage" : "Enable now", run: () => setAutoPay(true), show: true },
    { icon: Baby, grad: "from-[#FF9CC0] to-[#D6155E]", title: "Start a child's fund", body: "Amritbaal builds education & milestone savings early.", cta: "Explore", run: () => onPlan("amritbaal"), show: true },
    { icon: Landmark, grad: "from-[#FDC84A] to-[#B45309]", title: "Plan retirement income", body: "A pension concept turns savings into a monthly paycheck.", cta: "Explore", run: () => onPlan("shanti"), show: true },
    { icon: Scale, grad: "from-[#4A5CD0] to-[#1E2A78]", title: "Compare plans with Mitra", body: "Jeevan Umang vs Jeevan Labh — explained simply.", cta: "Ask Mitra", run: () => onAsk("Compare Jeevan Umang vs Jeevan Labh"), show: true },
  ].filter((r) => r.show);

  return (
    <div className="pb-36">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-600 via-navy-700 to-navy-900 px-5 pt-6 pb-20 text-white">
        <div className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 animate-orb rounded-full bg-saffron-500/40 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -left-16 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.18]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "18px 18px" }} />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LicLockup />
            <div>
              <p className="text-[17px] leading-tight font-extrabold">MyLIC</p>
              <p className="font-deva text-[12px] leading-tight font-bold text-saffron-300">योगक्षेमं वहाम्यहम्</p>
            </div>
          </div>
          <button onClick={onNotif} aria-label="Notifications" className="press glass relative flex h-11 w-11 items-center justify-center rounded-full">
            <Bell size={20} />
            <span className="absolute top-2.5 right-3 h-2.5 w-2.5 animate-ring rounded-full bg-saffron-500 ring-2 ring-navy-700" />
          </button>
        </div>

        <div className="relative mt-7 flex items-end justify-between">
          <div className="animate-fade-up">
            <p className="text-sm font-medium text-navy-200">{t.hi}</p>
            <h1 className="text-[30px] leading-tight font-extrabold tracking-tight">yogikarena7 <span className="inline-block origin-[70%_70%] animate-bob">👋</span></h1>
            <p className="mt-3 text-[13px] text-navy-200">{t.prot}</p>
            <p className="bg-gradient-to-r from-white to-saffron-300 bg-clip-text text-[34px] leading-none font-extrabold tracking-tight text-transparent">{inr(cover)}</p>
          </div>
          <FamilyShield className="-mr-2 mb-[-4px] h-[96px] w-[122px] shrink-0 drop-shadow-2xl" />
        </div>

        <div className="relative mt-4 flex flex-wrap gap-2">
          <span className="glass rounded-full px-3.5 py-1.5 text-[13px] font-semibold">{policies.length} {t.pol}</span>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3.5 py-1.5 text-[13px] font-semibold text-emerald-200 ring-1 ring-emerald-300/30">
            <BadgeCheck size={15} /> {t.demo}
          </span>
        </div>
      </section>

      {/* DUE CARD */}
      <section className="relative z-10 mx-4 -mt-14 animate-fade-up rounded-[28px] bg-white p-5 shadow-[0_20px_50px_-12px_rgba(20,29,92,0.35)] ring-1 ring-navy-100">
        <div className="flex items-start gap-4">
          <Ring value={Math.max(6, 100 - (days / 120) * 100)} size={76} stroke={8} color={days < 15 ? "#EF4444" : "#FF9F1C"}>
            <span className="text-xl leading-none font-extrabold text-navy-800">{days}</span>
            <span className="text-[10px] font-bold tracking-wide text-navy-400">DAYS</span>
          </Ring>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <p className="flex items-center gap-1 text-[11px] font-extrabold tracking-wider text-saffron-600"><Clock size={13} /> {t.due} {days} DAYS</p>
              <p className="text-xl leading-none font-extrabold text-navy-800">{inr(next.premium)}</p>
            </div>
            <p className="mt-1.5 truncate text-[17px] font-extrabold text-navy-900">{nextPlan.name}</p>
            <p className="truncate text-xs text-slate-500">{next.id} · {fmtDate(next.due)}</p>
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <button onClick={() => onPay(next)} className="press flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-navy-600 to-navy-800 py-3.5 font-bold text-white shadow-lg shadow-navy-700/30">
            <Zap size={18} className="text-saffron-400" fill="currentColor" /> Pay (Demo)
          </button>
          <div className="flex items-center gap-2 rounded-2xl bg-navy-50 px-3.5">
            <span className="text-sm font-bold text-navy-700">Auto-pay</span>
            <Toggle on={autoPay} onChange={setAutoPay} />
          </div>
        </div>
      </section>

      {/* E-SERVICES */}
      <section className="mt-7 px-4">
        <h2 className="mb-4 text-lg font-extrabold text-navy-900">{t.eserv}</h2>
        <div className="grid grid-cols-4 gap-x-2 gap-y-5">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <button key={s.key} onClick={() => onService(s.key)} className="press flex flex-col items-center gap-2 animate-fade-up" style={{ animationDelay: `${i * 35}ms` }}>
                <span className={`relative flex h-[58px] w-[58px] items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-br ${s.grad} shadow-lg shadow-navy-900/15 ring-1 ring-white/50`}>
                  <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent" />
                  <Icon className="relative text-white drop-shadow" size={26} strokeWidth={2.1} />
                </span>
                <span className="text-center text-[11.5px] leading-tight font-semibold text-navy-800">{lang === "hi" ? s.hi : s.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* PROTECTION SCORE */}
      <section className="mx-4 mt-8 overflow-hidden rounded-[28px] bg-white p-5 shadow-[0_14px_40px_-14px_rgba(20,29,92,0.3)] ring-1 ring-navy-100">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-[17px] font-extrabold text-navy-900"><TrendingUp size={18} className="text-saffron-500" /> Family Protection Score</h3>
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${tone.b}`}>{tone.l}</span>
        </div>
        <div className="mt-4 flex items-center gap-5">
          <Ring value={score} size={96} stroke={11} color={tone.c}>
            <span className="text-3xl leading-none font-extrabold text-navy-900">{score}</span>
            <span className="text-[10px] font-bold text-slate-400">/ 100</span>
          </Ring>
          <div className="flex-1 text-sm">
            <p className="text-slate-500">Recommended cover (12× income)</p>
            <p className="text-lg font-extrabold text-navy-900">{short(required)}</p>
            <p className="mt-1 text-slate-500">Gap to close</p>
            <p className="text-lg font-extrabold" style={{ color: gap > 0 ? "#D9381E" : "#059669" }}>{gap > 0 ? short(gap) : "None 🎉"}</p>
          </div>
        </div>
        <div className="mt-4">
          <div className="mb-2 flex justify-between text-[13px] font-semibold text-navy-700">
            <span>Your annual income</span><span>₹{income} Lakh</span>
          </div>
          <input type="range" min={3} max={50} value={income} onChange={(e) => setIncome(+e.target.value)} style={{ ["--p" as string]: `${((income - 3) / 47) * 100}%`, ["--fill" as string]: "#FF9F1C" }} />
        </div>
        <button
          onClick={() => (gap > 0 ? onPlan("techterm", gapRounded) : onAsk("Review my protection"))}
          className="press mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-saffron-500/10 py-3 font-bold text-saffron-600 ring-1 ring-saffron-500/30"
        >
          {gap > 0 ? `Top up ${short(gapRounded)} with Tech-Term` : "Ask Mitra for a review"} <ArrowRight size={17} />
        </button>
      </section>

      {/* MITRA INSIGHT */}
      <button onClick={() => onAsk("How does a Tech-Term top-up work?")} className="press relative mx-4 mt-6 flex w-[calc(100%-2rem)] items-center gap-3 overflow-hidden rounded-[26px] bg-gradient-to-br from-navy-700 to-navy-950 p-5 text-left text-white shadow-xl shadow-navy-900/30">
        <span className="pointer-events-none absolute -right-8 -bottom-10 h-36 w-36 rounded-full bg-saffron-500/40 blur-2xl" />
        <div className="relative flex-1">
          <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-saffron-400"><Sparkles size={13} /> MITRA AI INSIGHT</p>
          <p className="mt-2 text-[16px] leading-snug font-bold">Experts often suggest <span className="text-saffron-300">10–15×</span> annual income as pure term protection.</p>
          <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-navy-200">Tap to see how a Tech-Term top-up works <ArrowRight size={13} /></p>
        </div>
        <MitraMascot size={72} className="relative shrink-0" />
      </button>

      {/* RECOMMENDATIONS */}
      <section className="mt-8">
        <h2 className="mb-3 px-4 text-lg font-extrabold text-navy-900">{t.rec}</h2>
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2">
          {recs.map((r) => {
            const Icon = r.icon;
            return (
              <button key={r.title} onClick={r.run} className="press w-[236px] shrink-0 snap-start rounded-3xl bg-white p-4 text-left shadow-[0_10px_30px_-12px_rgba(20,29,92,0.3)] ring-1 ring-navy-100">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${r.grad} text-white shadow-md`}><Icon size={22} /></span>
                <p className="mt-3 text-[15px] leading-snug font-extrabold text-navy-900">{r.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{r.body}</p>
                <p className="mt-3 flex items-center gap-1 text-[13px] font-bold text-navy-600">{r.cta} <ChevronRight size={15} /></p>
              </button>
            );
          })}
        </div>
      </section>

      {/* POPULAR PLANS */}
      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between px-4">
          <h2 className="text-lg font-extrabold text-navy-900">{t.pop}</h2>
          <button onClick={() => onTab("plans")} className="text-sm font-bold text-navy-600">{t.all}</button>
        </div>
        <div className="no-scrollbar flex snap-x gap-3 overflow-x-auto px-4 pb-3">
          {PLANS.slice(0, 5).map((p) => (
            <button key={p.id} onClick={() => onPlan(p.id)} className={`press relative w-[196px] shrink-0 snap-start overflow-hidden rounded-[26px] bg-gradient-to-br ${p.grad} p-4 text-left text-white shadow-xl`}>
              <span className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/15" />
              <div className="relative flex items-start justify-between">
                <PlanBadge plan={p} size={52} />
                <span className="rounded-full bg-white/25 px-2.5 py-1 text-[11px] font-bold backdrop-blur">{p.tag}</span>
              </div>
              <p className="relative mt-6 text-[11px] font-semibold text-white/80">Plan {p.no} · {p.cat}</p>
              <p className="relative text-[17px] leading-tight font-extrabold">{p.name}</p>
              <p className="relative mt-2 flex items-center gap-1 text-[11px] font-bold text-white/90"><Star size={12} fill="currentColor" /> {p.match}% match for you</p>
            </button>
          ))}
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="mx-4 mt-3 grid grid-cols-3 gap-2 text-center">
        {[["1956", "Trusted since"], ["IRDAI", "Regulated sector"], ["Pan-India", "Branch network"]].map(([a, b]) => (
          <div key={a} className="rounded-2xl bg-white p-3 ring-1 ring-navy-100">
            <p className="text-[15px] font-extrabold text-navy-700">{a}</p>
            <p className="text-[10.5px] font-medium text-slate-500">{b}</p>
          </div>
        ))}
      </section>

      {/* SHLOKA */}
      <section className="relative mx-4 mt-6 overflow-hidden rounded-[28px] bg-gradient-to-b from-[#FFFBEF] to-[#FFF1CC] p-6 text-center ring-1 ring-saffron-400/40">
        <div className="mx-auto mb-3 flex w-fit items-center gap-1.5"><LicLockup scale={0.8} /></div>
        <p className="font-deva text-[24px] leading-snug font-extrabold text-navy-700">योगक्षेमं वहाम्यहम्</p>
        <p className="mt-1 text-sm text-slate-600">Your welfare is our responsibility</p>
        <div className="mx-auto my-4 h-px w-3/4 bg-gradient-to-r from-transparent via-saffron-400 to-transparent" />
        <p className="font-deva text-[19px] leading-snug font-bold text-navy-700">ज़िंदगी के साथ भी,<br />ज़िंदगी के बाद भी</p>
        <p className="mt-1 text-xs text-slate-500 italic">Zindagi ke saath bhi, zindagi ke baad bhi</p>
        <p className="mt-5 text-[10.5px] text-slate-400">Academic prototype · Synthetic sample data · Not affiliated with LIC</p>
      </section>
    </div>
  );
}
