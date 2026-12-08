import { useEffect, useRef, useState, type ReactNode } from "react";
import { Trash2, Mic, ArrowUp } from "lucide-react";
import { MitraMascot } from "../ui";
import { PLANS, planById, inr, fmtDate, short, type Lang, type Policy } from "../data";

interface Msg { id: number; role: "bot" | "user"; text: string }

const CHIPS = {
  en: ["Compare Jeevan Umang vs Jeevan Labh", "Best plan for my child", "When is my next premium due?", "How much term cover do I need?", "What if my policy lapses?", "How to file a claim?", "Tax benefits explained"],
  hi: ["जीवन उमंग बनाम जीवन लाभ", "बच्चे के लिए सबसे अच्छा प्लान", "अगला प्रीमियम कब है?", "मुझे कितना टर्म कवर चाहिए?", "पॉलिसी लैप्स हो जाए तो?", "क्लेम कैसे करें?"],
};

function reply(q: string, policies: Policy[]): string {
  const s = q.toLowerCase();
  const named = PLANS.find((p) => s.includes(p.name.toLowerCase().replace("lic's ", "")) && s.includes("explain"));
  if (named) {
    const pol = policies.find((p) => p.planId === named.id);
    return `Here's a simple view of **${named.name}** (Plan ${named.no}):\n• **Type:** ${named.cat} — ${named.blurb}\n• **Best for:** ${named.bestFor}\n${pol ? `• **Your policy:** ${inr(pol.sa)} cover, ${inr(pol.premium)} ${pol.mode.toLowerCase()}, ${pol.paid}/${pol.total} premiums paid\n• **Next due:** ${fmtDate(pol.due)}\n` : ""}\nAll figures are synthetic demo data — verify official terms on licindia.in.`;
  }
  if (s.includes("compare") || s.includes("बनाम") || s.includes("vs"))
    return "**Jeevan Umang vs Jeevan Labh** (conceptual, sample):\n• **Jeevan Umang** — whole-life cover till age 100 with regular survival income. Best if you want *lifelong* protection plus a steady payout.\n• **Jeevan Labh** — limited-pay endowment. You pay for fewer years and receive a maturity lump sum.\n• **Choose Umang** if long-term income matters; **choose Labh** if you want a shorter premium commitment.\n\nMy honest tip: neither replaces a pure term plan for income protection.";
  if (s.includes("child") || s.includes("बच्चे"))
    return "**For your child**, a good two-part approach:\n• **Savings:** LIC's Amritbaal concept builds an education / milestone fund.\n• **Protection:** keep *your own* term cover high — it protects the child's future if you're not there.\n• Start early: premiums are lower and compounding has more time.\n\nTap **Plans → Amritbaal** to try the estimator.";
  if (s.includes("due") || s.includes("premium") || s.includes("प्रीमियम")) {
    const n = [...policies].sort((a, b) => a.due - b.due)[0];
    return `Your next premium is **${inr(n.premium)}** for **${planById(n.planId).name}**, due on **${fmtDate(n.due)}**.\n• Turn on **Auto-pay** on the Home screen so you never miss it.\n• Missing a date can lead to a grace period, then lapse risk.`;
  }
  if (s.includes("term") || s.includes("cover") || s.includes("कवर") || s.includes("protection")) {
    const total = policies.reduce((a, p) => a + p.sa, 0);
    return `A common rule of thumb is **10–15× your annual income** in pure term cover.\n• You currently hold **${short(total)}** across 3 demo policies.\n• For ₹10L income, a 12× target is **₹1.2 Cr** — a gap of about **${short(Math.max(0, 12000000 - total))}**.\n• A Tech-Term top-up is the most cost-efficient way to close it.\n\nUse the *Family Protection Score* card on Home to personalise this.`;
  }
  if (s.includes("lapse") || s.includes("लैप्स"))
    return "**If a policy lapses:**\n• Most plans have a **grace period** (often 15 days for monthly, 30 days for other modes — verify per plan).\n• After lapse, cover stops, but you can usually **revive** within a few years by paying dues + interest and sometimes proving good health.\n• Set up **Auto-pay** to avoid this entirely.";
  if (s.includes("claim") || s.includes("क्लेम"))
    return "**Filing a claim — typical steps:**\n• Nominee informs the branch / uses the claim portal.\n• Submit claim form, original policy, ID proof & death certificate (for death claims).\n• Track progress under **e-Services → Claim Status**.\n\nKeep nominee details current in **Profile → Nominees**.";
  if (s.includes("tax"))
    return "**Tax basics (general education):**\n• Premiums may qualify for deduction under **Section 80C** within limits.\n• Maturity / death proceeds may be exempt under **Section 10(10D)** subject to conditions.\n• Rules change — please confirm with a tax advisor or the Income Tax department.";
  if (/\b(hello|hi|hey|namaste)\b/.test(s))
    return "Namaste! 🙏 I can help you **compare plans**, **estimate cover**, **explain your policies**, or answer insurance basics. What would you like to explore?";
  return "I'm an educational assistant in an academic prototype. Try asking me to:\n• **Compare** two plans\n• Explain **how much term cover** you need\n• Tell you your **next premium**\n• Explain **lapse, claims or tax** basics\n\nFor official advice, please contact LIC or an authorised advisor.";
}

function render(text: string): ReactNode {
  const inline = (l: string) =>
    l.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) =>
      part.startsWith("**") ? <b key={i} className="font-extrabold text-navy-800">{part.slice(2, -2)}</b> : part.startsWith("*") && part.length > 2 ? <i key={i}>{part.slice(1, -1)}</i> : <span key={i}>{part}</span>
    );
  return text.split("\n").map((l, i) =>
    l.startsWith("• ") ? (
      <p key={i} className="mt-1.5 flex gap-2"><span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-saffron-500" /><span>{inline(l.slice(2))}</span></p>
    ) : l.trim() === "" ? <div key={i} className="h-2" /> : <p key={i} className="mt-1">{inline(l)}</p>
  );
}

export default function Mitra({ lang, setLang, policies, seed }: { lang: Lang; setLang: (l: Lang) => void; policies: Policy[]; seed: { text: string; id: number } | null }) {
  const greet = () => ({
    id: 0, role: "bot" as const,
    text: lang === "hi" ? "नमस्ते yogikarena7! मैं LIC मित्र हूं, आपका शैक्षिक बीमा सहायक। प्लान, प्रीमियम या अपनी डेमो पॉलिसियों के बारे में पूछें।" : "Namaste yogikarena7! 🙏 I'm LIC Mitra, your educational insurance assistant. Ask about life insurance concepts, IRDAI guidelines, sample plans, or your synthetic demo policies.",
  });
  const [msgs, setMsgs] = useState<Msg[]>([greet()]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);
  const lastSeed = useRef(-1);
  const policiesRef = useRef(policies);
  policiesRef.current = policies;

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { id: idRef.current++, role: "user", text: t }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { id: idRef.current++, role: "bot", text: reply(t, policiesRef.current) }]);
      setTyping(false);
    }, 1100);
  };

  useEffect(() => {
    if (seed && seed.id !== lastSeed.current) {
      lastSeed.current = seed.id;
      send(seed.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, typing]);

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-navy-50 to-white">
      <header className="relative flex items-center gap-3 overflow-hidden bg-gradient-to-r from-navy-800 to-navy-900 px-4 pt-5 pb-4 text-white">
        <span className="pointer-events-none absolute -top-8 right-16 h-24 w-24 rounded-full bg-saffron-500/30 blur-2xl" />
        <MitraMascot size={52} />
        <div className="relative flex-1">
          <p className="text-[18px] leading-tight font-extrabold">LIC Mitra</p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Prototype assistant · RAG &amp; Gemini</p>
        </div>
        <button onClick={() => setMsgs([greet()])} aria-label="Clear chat" className="press glass relative flex h-10 w-10 items-center justify-center rounded-full"><Trash2 size={18} /></button>
        <button onClick={() => setLang(lang === "en" ? "hi" : "en")} className="press glass relative rounded-full px-3.5 py-2.5 text-xs font-extrabold">{lang === "en" ? "EN · हिं" : "हिं · EN"}</button>
      </header>

      <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-5">
        {msgs.map((m) => (
          <div key={m.id} className={`flex animate-fade-up gap-2.5 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "bot" && <MitraMascot size={34} float={false} className="mt-1 shrink-0" />}
            <div className={`max-w-[84%] px-4 py-3 text-[14.5px] leading-relaxed ${m.role === "user" ? "rounded-[22px] rounded-br-md bg-gradient-to-br from-navy-600 to-navy-800 font-medium text-white shadow-lg shadow-navy-700/25" : "rounded-[22px] rounded-tl-md bg-white text-slate-700 shadow-sm ring-1 ring-navy-100"}`}>
              {m.role === "bot" ? render(m.text) : m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-2.5">
            <MitraMascot size={34} float={false} className="mt-1 shrink-0" />
            <div className="flex items-center gap-1.5 rounded-[22px] rounded-tl-md bg-white px-4 py-4 ring-1 ring-navy-100">
              {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-dot rounded-full bg-navy-400" style={{ animationDelay: `${i * 0.18}s` }} />)}
            </div>
          </div>
        )}
        <div ref={end} />
      </div>

      <div className="pb-[104px]">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3">
          {CHIPS[lang].map((c) => (
            <button key={c} onClick={() => send(c)} className="press shrink-0 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-navy-700 shadow-sm ring-1 ring-navy-100">{c}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mx-4 flex items-center gap-2 rounded-[22px] bg-white py-1.5 pr-1.5 pl-4 shadow-md ring-1 ring-navy-100 focus-within:ring-2 focus-within:ring-navy-500">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={lang === "hi" ? "प्लान, प्रीमियम, क्लेम के बारे में पूछें…" : "Ask about plans, premiums, claims…"} className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-navy-900 outline-none placeholder:text-slate-400" />
          <button type="button" onClick={() => { setListening(true); setTimeout(() => setListening(false), 1800); }} aria-label="Voice" className={`flex h-10 w-10 items-center justify-center rounded-full ${listening ? "animate-ring bg-saffron-500 text-white" : "text-navy-500"}`}><Mic size={20} /></button>
          <button type="submit" aria-label="Send" disabled={!input.trim()} className="press flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-600 text-white transition-opacity disabled:opacity-40"><ArrowUp size={21} /></button>
        </form>
        {listening && <p className="mt-2 text-center text-xs font-bold text-saffron-600">Listening… (voice demo)</p>}
      </div>
    </div>
  );
}
