import {
  Wallet, FileSearch, HandCoins, RotateCcw, HeartHandshake, BadgePercent, CalendarDays, FileCheck2,
  UserSearch, MapPin, Stethoscope, MessageSquareWarning, Infinity as InfinityIcon, Sun, TrendingUp,
  ShieldCheck, Gift, Baby, Sunset, Users, IdCard, Headset, Building2,
  type LucideIcon,
} from "lucide-react";

export type Tab = "home" | "plans" | "mitra" | "policies" | "profile";
export type Lang = "en" | "hi";
export type Cat = "Endowment" | "Whole Life" | "Term" | "Child" | "Pension";

export interface Plan {
  id: string;
  no: number;
  name: string;
  cat: Cat;
  tag: string;
  blurb: string;
  ageMin: number;
  ageMax: number;
  minAgeLabel: string;
  maxAgeLabel: string;
  term: string;
  benefits: string[];
  base: number; // illustrative rate per ₹1,000 SA
  ageF: number;
  grad: string;
  soft: string;
  icon: LucideIcon;
  bestFor: string;
  match: number;
}

export const PLANS: Plan[] = [
  {
    id: "umang", no: 945, name: "LIC's Jeevan Umang", cat: "Whole Life", tag: "Bestseller",
    blurb: "Lifelong cover with regular survival-benefit income — a whole-life style concept.",
    ageMin: 0, ageMax: 55, minAgeLabel: "90 days", maxAgeLabel: "55 yrs", term: "Till age 100",
    benefits: ["Regular survival income concept", "Whole-life cover till age 100", "Loan facility concept", "Participating (bonus) sample structure"],
    base: 46.5, ageF: 0.88, grad: "from-[#4A5CD0] to-[#141D5C]", soft: "bg-indigo-50 text-indigo-700", icon: InfinityIcon,
    bestFor: "Families wanting lifelong cover plus a steady income stream.", match: 88,
  },
  {
    id: "anand", no: 915, name: "LIC's New Jeevan Anand", cat: "Endowment", tag: "Classic",
    blurb: "Endowment savings with lifelong protection — a timeless two-in-one concept.",
    ageMin: 18, ageMax: 50, minAgeLabel: "18 yrs", maxAgeLabel: "50 yrs", term: "15–35 yrs",
    benefits: ["Maturity benefit concept", "Continued cover after maturity", "Bonus participation sample", "Loan facility concept"],
    base: 62, ageF: 0.9, grad: "from-[#FFC15E] to-[#FF7A00]", soft: "bg-amber-50 text-amber-700", icon: Sun,
    bestFor: "Disciplined savers who want maturity money and cover for life.", match: 79,
  },
  {
    id: "labh", no: 936, name: "LIC's Jeevan Labh", cat: "Endowment", tag: "Limited pay",
    blurb: "Limited premium payment endowment — pay for fewer years, stay covered longer.",
    ageMin: 8, ageMax: 59, minAgeLabel: "8 yrs", maxAgeLabel: "59 yrs", term: "16 / 21 / 25 yrs",
    benefits: ["Pay for fewer years concept", "Lump-sum maturity concept", "Death benefit concept", "Bonus participation sample"],
    base: 54, ageF: 0.95, grad: "from-[#27D69A] to-[#0A7F5A]", soft: "bg-emerald-50 text-emerald-700", icon: TrendingUp,
    bestFor: "Mid-career earners who prefer a shorter premium commitment.", match: 74,
  },
  {
    id: "techterm", no: 954, name: "LIC's New Tech-Term", cat: "Term", tag: "Online only",
    blurb: "Pure protection term insurance — the biggest cover for the smallest premium.",
    ageMin: 18, ageMax: 65, minAgeLabel: "18 yrs", maxAgeLabel: "65 yrs", term: "10–40 yrs",
    benefits: ["High cover at low cost concept", "Pure protection (no maturity)", "Online-only discount concept", "Flexible cover term"],
    base: 0.5, ageF: 0.038, grad: "from-[#3EE0F5] to-[#0369A1]", soft: "bg-sky-50 text-sky-700", icon: ShieldCheck,
    bestFor: "Anyone with dependents — closes your income-protection gap.", match: 96,
  },
  {
    id: "utsav", no: 871, name: "LIC's Jeevan Utsav", cat: "Whole Life", tag: "Guaranteed",
    blurb: "Whole-life income concept with regular or flexi payout options.",
    ageMin: 0, ageMax: 65, minAgeLabel: "90 days", maxAgeLabel: "65 yrs", term: "Till age 100",
    benefits: ["Guaranteed additions concept", "Regular / flexi income options", "Whole-life cover concept", "Loan facility concept"],
    base: 58, ageF: 0.8, grad: "from-[#B79CFF] to-[#6D28D9]", soft: "bg-violet-50 text-violet-700", icon: Gift,
    bestFor: "Planning a guaranteed lifelong income for retirement years.", match: 70,
  },
  {
    id: "amritbaal", no: 874, name: "LIC's Amritbaal", cat: "Child", tag: "For kids",
    blurb: "Child-focused savings & protection for education and milestone goals.",
    ageMin: 0, ageMax: 13, minAgeLabel: "30 days", maxAgeLabel: "13 yrs", term: "Till child is 18–25",
    benefits: ["Guaranteed additions concept", "Education milestone savings", "Parent-waiver style protection", "Maturity at chosen age"],
    base: 52, ageF: 1.6, grad: "from-[#FF9CC0] to-[#D6155E]", soft: "bg-pink-50 text-pink-700", icon: Baby,
    bestFor: "Parents building an education & milestone fund for a child.", match: 82,
  },
  {
    id: "shanti", no: 858, name: "LIC's Jeevan Shanti", cat: "Pension", tag: "Annuity",
    blurb: "Deferred annuity concept that turns savings into a regular retirement pension.",
    ageMin: 30, ageMax: 79, minAgeLabel: "30 yrs", maxAgeLabel: "79 yrs", term: "Deferment 5–20 yrs",
    benefits: ["Lifelong pension concept", "Choice of annuity options", "Deferment period flexibility", "Death benefit concept"],
    base: 44, ageF: 0.7, grad: "from-[#FDC84A] to-[#B45309]", soft: "bg-orange-50 text-orange-700", icon: Sunset,
    bestFor: "Pre-retirees designing a predictable post-retirement income.", match: 66,
  },
];

export const planById = (id: string) => PLANS.find((p) => p.id === id)!;

export interface Policy {
  id: string;
  planId: string;
  sa: number;
  premium: number;
  mode: "Monthly" | "Yearly";
  paid: number;
  total: number;
  due: number; // timestamp
}

const DAY = 86400000;
export const addMonths = (t: number, m: number) => {
  const d = new Date(t);
  d.setMonth(d.getMonth() + m);
  return d.getTime();
};

export const initialPolicies = (): Policy[] => {
  const now = Date.now();
  return [
    { id: "DEMO-UM-7F6D20-02", planId: "umang", sa: 500000, premium: 2240, mode: "Monthly", paid: 48, total: 180, due: now + 91 * DAY },
    { id: "DEMO-TT-7F6D20-03", planId: "techterm", sa: 6000000, premium: 9876, mode: "Yearly", paid: 3, total: 30, due: now + 92 * DAY },
    { id: "DEMO-AN-7F6D20-01", planId: "anand", sa: 1000000, premium: 18450, mode: "Yearly", paid: 10, total: 21, due: now + 376 * DAY },
  ];
};

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const short = (n: number) =>
  n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${+(n / 1e5).toFixed(1)} L` : inr(n);
export const fmtDate = (t: number) =>
  new Date(t).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
export const daysUntil = (t: number) => Math.max(0, Math.round((t - Date.now()) / DAY));

export interface Service {
  key: string;
  label: string;
  hi: string;
  icon: LucideIcon;
  grad: string;
}

export const SERVICES: Service[] = [
  { key: "pay", label: "Pay Premium", hi: "प्रीमियम भरें", icon: Wallet, grad: "from-[#4A5CD0] to-[#1E2A78]" },
  { key: "status", label: "Policy Status", hi: "पॉलिसी स्थिति", icon: FileSearch, grad: "from-[#27D69A] to-[#0A7F5A]" },
  { key: "loan", label: "Policy Loan", hi: "पॉलिसी ऋण", icon: HandCoins, grad: "from-[#FFC15E] to-[#F08000]" },
  { key: "revival", label: "Revival Quote", hi: "पुनर्जीवन", icon: RotateCcw, grad: "from-[#B79CFF] to-[#6D28D9]" },
  { key: "claim", label: "Claim Status", hi: "दावा स्थिति", icon: HeartHandshake, grad: "from-[#FF9CC0] to-[#D6155E]" },
  { key: "bonus", label: "Bonus Status", hi: "बोनस स्थिति", icon: BadgePercent, grad: "from-[#3EE0F5] to-[#0369A1]" },
  { key: "calendar", label: "Premium Calendar", hi: "प्रीमियम कैलेंडर", icon: CalendarDays, grad: "from-[#FF8A6B] to-[#D9381E]" },
  { key: "certificate", label: "Paid Certificate", hi: "प्रमाणपत्र", icon: FileCheck2, grad: "from-[#7DD87F] to-[#2E8B3A]" },
  { key: "agent", label: "Agent Locator", hi: "एजेंट खोजें", icon: UserSearch, grad: "from-[#6FA8FF] to-[#1D4ED8]" },
  { key: "branch", label: "Branch Locator", hi: "शाखा खोजें", icon: MapPin, grad: "from-[#FF7B9C] to-[#C2185B]" },
  { key: "doctor", label: "Doctor Locator", hi: "डॉक्टर खोजें", icon: Stethoscope, grad: "from-[#2DD4BF] to-[#0F766E]" },
  { key: "complaint", label: "Complaint", hi: "शिकायत", icon: MessageSquareWarning, grad: "from-[#FBBF24] to-[#B45309]" },
];

export interface Info {
  title: string;
  sub: string;
  icon: LucideIcon;
  grad: string;
  desc: string;
  rows: [string, string][];
  action?: string;
  ask?: string;
}

export const getInfo = (key: string, policies: Policy[]): Info => {
  const um = policies[0];
  const map: Record<string, Info> = {
    status: {
      title: "Policy Status", sub: "All policies at a glance", icon: FileSearch, grad: "from-[#27D69A] to-[#0A7F5A]",
      desc: "Every demo policy is currently In Force. No lapse risk detected.",
      rows: policies.map((p) => [planById(p.planId).name, "In Force ✓"] as [string, string]),
      action: "View my policies",
    },
    loan: {
      title: "Policy Loan", sub: "Sample eligibility (demo)", icon: HandCoins, grad: "from-[#FFC15E] to-[#F08000]",
      desc: "Plans with surrender value can offer a loan against the policy. Figures below are illustrative.",
      rows: [["Eligible policy", "Jeevan Umang"], ["Indicative loan (≈ 70% of SV)", inr((um?.sa ?? 500000) * 0.11)], ["Interest", "Sample 9.5% p.a."], ["Repayment", "Flexible"]],
      action: "Start demo loan request", ask: "How does a policy loan work?",
    },
    revival: {
      title: "Revival Quote", sub: "For lapsed policies", icon: RotateCcw, grad: "from-[#B79CFF] to-[#6D28D9]",
      desc: "Great news — you have no lapsed policies, so there is nothing to revive. Keep auto-pay on to stay that way.",
      rows: [["Lapsed policies", "0"], ["Grace period (sample)", "15–30 days"], ["Revival window (sample)", "Up to 5 yrs"]],
      action: "Ask Mitra about revival", ask: "What happens if my policy lapses?",
    },
    claim: {
      title: "Claim Status", sub: "Track any claim", icon: HeartHandshake, grad: "from-[#FF9CC0] to-[#D6155E]",
      desc: "You have no open claims. If you ever need to file one, nominees can start from here.",
      rows: [["Open claims", "None"], ["Nominees on record", "2"], ["Documents needed", "Claim form, ID, certificate"]],
      action: "Ask Mitra about claims", ask: "How do I file a claim?",
    },
    bonus: {
      title: "Bonus Status", sub: "Participating policies (sample)", icon: BadgePercent, grad: "from-[#3EE0F5] to-[#0369A1]",
      desc: "Illustrative bonus accrual on your participating plans. Real bonus is declared only by LIC.",
      rows: [["Jeevan Umang", "₹ 38,500 accrued"], ["New Jeevan Anand", "₹ 61,200 accrued"], ["Tech-Term", "Not applicable"]],
    },
    calendar: {
      title: "Premium Calendar", sub: "Upcoming dues", icon: CalendarDays, grad: "from-[#FF8A6B] to-[#D9381E]",
      desc: "Never miss a date — your next premiums, sorted by urgency.",
      rows: [...policies].sort((a, b) => a.due - b.due).map((p) => [`${planById(p.planId).name}`, `${fmtDate(p.due)} · ${inr(p.premium)}`] as [string, string]),
      action: "Add reminders (demo)",
    },
    certificate: {
      title: "Paid Premium Certificate", sub: "For tax filing", icon: FileCheck2, grad: "from-[#7DD87F] to-[#2E8B3A]",
      desc: "Download the year-wise premium paid certificate for each policy (demo).",
      rows: policies.map((p) => [planById(p.planId).name, "FY 2025-26 · PDF"] as [string, string]),
      action: "Download all (demo)",
    },
    agent: {
      title: "Agent Locator", sub: "Sample directory", icon: UserSearch, grad: "from-[#6FA8FF] to-[#1D4ED8]",
      desc: "Find an authorised advisor near you. Sample entries shown.",
      rows: [["Advisor A. Sharma", "1.2 km · Mumbai"], ["Advisor R. Iyer", "2.4 km · Mumbai"], ["Advisor S. Khan", "3.1 km · Mumbai"]],
      action: "Call advisor (demo)",
    },
    branch: {
      title: "Branch Locator", sub: "Nearest offices (sample)", icon: MapPin, grad: "from-[#FF7B9C] to-[#C2185B]",
      desc: "Visit a branch for in-person assistance. Sample locations only.",
      rows: [["Satellite Branch", "1.8 km · Open till 5 PM"], ["Divisional Office", "4.5 km · Open till 5 PM"], ["Customer Zone", "6.0 km · Open till 4 PM"]],
      action: "Get directions (demo)",
    },
    doctor: {
      title: "Doctor Locator", sub: "Medical examiners (sample)", icon: Stethoscope, grad: "from-[#2DD4BF] to-[#0F766E]",
      desc: "Empanelled doctors for policy medical exams. Sample entries only.",
      rows: [["Dr. M. Kulkarni", "General Physician · 1.5 km"], ["Dr. P. Nair", "Cardiology · 2.9 km"], ["City Diagnostics", "Lab · 3.4 km"]],
      action: "Book exam slot (demo)",
    },
    complaint: {
      title: "Help & Grievance", sub: "We're here to help", icon: MessageSquareWarning, grad: "from-[#FBBF24] to-[#B45309]",
      desc: "Raise a concern and track it. For real grievances use official LIC channels or the IRDAI Bima Bharosa portal.",
      rows: [["Step 1", "Contact your branch"], ["Step 2", "Escalate to Grievance Cell"], ["Step 3", "IRDAI Bima Bharosa"]],
      action: "Raise demo complaint",
    },
    nominees: {
      title: "Nominees", sub: "2 added", icon: Users, grad: "from-[#4A5CD0] to-[#1E2A78]",
      desc: "People who receive benefits on your behalf. Keep these up to date after life events.",
      rows: [["Spouse (sample)", "60% share"], ["Child (sample)", "40% share"]],
      action: "Add nominee (demo)",
    },
    kyc: {
      title: "KYC & Documents", sub: "Demo profile", icon: IdCard, grad: "from-[#27D69A] to-[#0A7F5A]",
      desc: "Your synthetic KYC documents for the demo profile.",
      rows: [["Identity proof", "Verified (demo)"], ["Address proof", "Verified (demo)"], ["PAN", "XXXXX1234X"]],
      action: "Upload document (demo)",
    },
    help: {
      title: "Help & Grievance", sub: "Information", icon: Headset, grad: "from-[#FBBF24] to-[#B45309]",
      desc: "Reach official channels for real assistance. This prototype does not connect to LIC.",
      rows: [["Website", "licindia.in"], ["IRDAI grievances", "Bima Bharosa portal"], ["Ombudsman", "Insurance Ombudsman"]],
    },
    findbranch: {
      title: "Agent / Branch", sub: "Find help nearby", icon: Building2, grad: "from-[#FF7B9C] to-[#C2185B]",
      desc: "Locate an advisor or a branch close to you (sample data).",
      rows: [["Nearest branch", "1.8 km"], ["Nearest advisor", "1.2 km"]],
      action: "Open branch locator",
    },
  };
  return map[key] ?? map.status;
};
