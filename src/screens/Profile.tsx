import { ChevronRight, QrCode, Users, IdCard, Languages, Fingerprint, BellRing, Headset, Building2, LogOut, BadgeCheck, type LucideIcon } from "lucide-react";
import type { Lang } from "../data";
import { Toggle, LicEmblem } from "../ui";

interface Props {
  lang: Lang;
  setLang: (l: Lang) => void;
  biometric: boolean;
  setBiometric: (v: boolean) => void;
  reminders: boolean;
  setReminders: (v: boolean) => void;
  onInfo: (k: string) => void;
  onToast: (m: string) => void;
}

export default function Profile({ lang, setLang, biometric, setBiometric, reminders, setReminders, onInfo, onToast }: Props) {
  const Row = ({ icon: Icon, label, right, onClick, tint }: { icon: LucideIcon; label: string; right?: React.ReactNode; onClick?: () => void; tint: string }) => (
    <div onClick={onClick} className={`flex items-center gap-4 px-4 py-3.5 ${onClick ? "press cursor-pointer" : ""}`}>
      <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tint}`}><Icon size={21} /></span>
      <span className="flex-1 text-[15.5px] font-bold text-navy-900">{label}</span>
      {right}
    </div>
  );
  const val = (s: string) => <span className="flex items-center gap-1 text-sm text-slate-500">{s} <ChevronRight size={17} className="text-navy-300" /></span>;

  return (
    <div className="pb-36">
      <header className="px-5 pt-6">
        <p className="text-[13px] font-medium text-slate-500">Manage your account</p>
        <h1 className="text-[28px] font-extrabold tracking-tight text-navy-800">Profile</h1>
      </header>

      <div className="relative mx-4 mt-5 overflow-hidden rounded-[28px] bg-gradient-to-br from-navy-600 to-navy-900 p-5 text-white shadow-xl shadow-navy-800/30">
        <span className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-saffron-500/30 blur-2xl" />
        <div className="relative flex items-center gap-4">
          <div className="relative">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-400 to-saffron-600 text-xl font-extrabold text-navy-900 shadow-lg">YO</div>
            <span className="absolute -right-1.5 -bottom-1.5 rounded-full bg-white p-0.5"><LicEmblem size={20} /></span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xl font-extrabold">yogikarena7</p>
            <p className="truncate text-xs text-navy-200">yogikarena7@gmail.com</p>
            <p className="mt-1 flex items-center gap-1 text-[11px] font-bold text-emerald-300"><BadgeCheck size={13} /> ID DEMO-7F6D20D0 · Demo</p>
          </div>
          <button onClick={() => onToast("Digital policyholder ID (demo QR)")} aria-label="QR" className="press glass flex h-12 w-12 items-center justify-center rounded-2xl"><QrCode size={24} /></button>
        </div>
      </div>

      <div className="mx-4 mt-5 divide-y divide-navy-50 overflow-hidden rounded-[28px] bg-white shadow-[0_10px_30px_-14px_rgba(20,29,92,0.3)] ring-1 ring-navy-100">
        <Row icon={Users} label="Nominees" tint="bg-indigo-50 text-indigo-600" right={val("2 added")} onClick={() => onInfo("nominees")} />
        <Row icon={IdCard} label="KYC & documents" tint="bg-emerald-50 text-emerald-600" right={val("Demo Profile")} onClick={() => onInfo("kyc")} />
        <Row icon={Languages} label="Language" tint="bg-sky-50 text-sky-600" right={
          <div className="flex rounded-full bg-navy-50 p-1">
            {(["en", "hi"] as Lang[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${lang === l ? "bg-navy-700 text-white shadow" : "text-navy-600"}`}>{l === "en" ? "English" : "हिंदी"}</button>
            ))}
          </div>
        } />
        <Row icon={Fingerprint} label="Biometric login" tint="bg-violet-50 text-violet-600" right={<Toggle on={biometric} onChange={(v) => { setBiometric(v); onToast(v ? "Biometric login enabled (demo)" : "Biometric login disabled"); }} />} />
        <Row icon={BellRing} label="Premium reminders" tint="bg-amber-50 text-amber-600" right={<Toggle on={reminders} onChange={(v) => { setReminders(v); onToast(v ? "Reminders on — 7 days before due" : "Reminders off"); }} />} />
        <Row icon={Headset} label="Help & grievance" tint="bg-pink-50 text-pink-600" right={val("Info")} onClick={() => onInfo("help")} />
        <Row icon={Building2} label="Find an agent / branch" tint="bg-teal-50 text-teal-600" right={<ChevronRight size={17} className="text-navy-300" />} onClick={() => onInfo("findbranch")} />
      </div>

      <button onClick={() => onToast("This is a demo session — nothing to log out of")} className="press mx-4 mt-5 flex w-[calc(100%-2rem)] items-center justify-center gap-2 rounded-[22px] bg-rose-50 py-4 text-lg font-extrabold text-rose-600 ring-1 ring-rose-200">
        <LogOut size={20} /> Log out
      </button>

      <p className="mx-7 mt-6 text-center text-[11px] leading-relaxed text-slate-400">
        Insurance is the subject matter of solicitation. Real insurance issuance, bonus announcements and payments occur only through official LIC of India channels.
      </p>
      <p className="mx-7 mt-2 text-center text-[11px] leading-relaxed text-slate-500">Independent academic prototype · BCA Semester 6 · Synthetic demonstration data · Not affiliated with LIC.</p>
    </div>
  );
}
