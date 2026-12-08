import { useEffect, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import type { Plan } from "./data";

/* ---------- LIC-style brand marks (original SVG recreation for academic demo) ---------- */
export function LicEmblem({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="LIC emblem">
      <defs>
        <radialGradient id="emb" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#2F5BD0" />
          <stop offset="100%" stopColor="#12307E" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#emb)" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".9" />
      <circle cx="50" cy="50" r="45" fill="none" stroke="#fff" strokeWidth="2.4" strokeDasharray="1.2 3.2" opacity=".8" />
      {/* flame */}
      <path d="M50 18 C58 29 62 36 56 45 C54 41 52 40 50 41 C48 40 46 41 44 45 C38 36 42 29 50 18Z" fill="#FFC53D" />
      <path d="M50 29 C54 34 55 38 52 42 C51 41 49 41 48 42 C45 38 46 34 50 29Z" fill="#fff" />
      {/* cupped hands */}
      <path d="M20 50 C30 47 40 52 50 63 C60 52 70 47 80 50 C77 68 65 78 50 80 C35 78 23 68 20 50Z" fill="#fff" />
      <path d="M50 63 C42 56 34 52 27 53 C31 64 39 72 50 75 C61 72 69 64 73 53 C66 52 58 56 50 63Z" fill="#12307E" opacity=".12" />
    </svg>
  );
}

export function LicWordmark({ h = 28 }: { h?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[5px] font-black leading-none tracking-tight"
      style={{ height: h, padding: `0 ${h * 0.22}px`, fontSize: h * 0.82, background: "#F9B000", color: "#12307E", fontFamily: "Arial Black, Impact, sans-serif" }}
    >
      LIC
    </span>
  );
}

export function LicLockup({ scale = 1 }: { scale?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-2xl bg-white p-1.5 pr-2 shadow-lg shadow-navy-950/30 ring-1 ring-white/60">
      <LicEmblem size={36 * scale} />
      <LicWordmark h={30 * scale} />
    </span>
  );
}

/* ---------- Mitra mascot ---------- */
export function MitraMascot({ size = 64, className = "", float = true }: { size?: number; className?: string; float?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={`${float ? "animate-float" : ""} ${className}`} aria-label="Mitra mascot">
      <defs>
        <linearGradient id="mflame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE08A" />
          <stop offset="55%" stopColor="#FFB020" />
          <stop offset="100%" stopColor="#FF7A00" />
        </linearGradient>
        <linearGradient id="mhalo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4A5CD0" />
          <stop offset="100%" stopColor="#141D5C" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="62" r="54" fill="url(#mhalo)" />
      <circle cx="60" cy="62" r="54" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2" />
      <path d="M60 14 C73 33 92 45 92 71 C92 90 77 102 60 102 C43 102 28 90 28 71 C28 45 47 33 60 14Z" fill="url(#mflame)" />
      <path d="M60 36 C66 46 74 52 74 66" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
      <g className="blink-eye">
        <ellipse cx="48" cy="72" rx="6.5" ry="8" fill="#fff" />
        <ellipse cx="72" cy="72" rx="6.5" ry="8" fill="#fff" />
        <circle cx="49" cy="73" r="3.8" fill="#141D5C" />
        <circle cx="73" cy="73" r="3.8" fill="#141D5C" />
        <circle cx="50.2" cy="71.4" r="1.2" fill="#fff" />
        <circle cx="74.2" cy="71.4" r="1.2" fill="#fff" />
      </g>
      <path d="M50 85 Q60 95 70 85" fill="none" stroke="#141D5C" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="40" cy="83" r="4.5" fill="#FF5D73" opacity=".45" />
      <circle cx="80" cy="83" r="4.5" fill="#FF5D73" opacity=".45" />
      <path d="M100 14 L103 23 L112 26 L103 29 L100 38 L97 29 L88 26 L97 23Z" fill="#fff" />
      <path d="M14 40 L16 46 L22 48 L16 50 L14 56 L12 50 L6 48 L12 46Z" fill="#FFD66B" />
    </svg>
  );
}

/* ---------- Family under a shield ---------- */
export function FamilyShield({ className = "" }: { className?: string }) {
  const person = (x: number, headY: number, r: number, w: number, h: number, color: string, delay: string) => (
    <g key={x} className="animate-bob" style={{ animationDelay: delay }}>
      <circle cx={x} cy={headY} r={r} fill={color} />
      <rect x={x - w / 2} y={headY + r + 2} width={w} height={h} rx={w / 2} fill={color} />
    </g>
  );
  return (
    <svg viewBox="0 0 200 160" className={className} aria-label="Protected family">
      <defs>
        <linearGradient id="shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity=".28" />
          <stop offset="100%" stopColor="#fff" stopOpacity=".04" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="82" r="72" fill="#FFB547" opacity=".12" />
      <path d="M100 8 L170 30 V76 C170 112 140 136 100 150 C60 136 30 112 30 76 V30Z" fill="url(#shield)" stroke="#fff" strokeOpacity=".55" strokeWidth="2.2" />
      <path d="M100 18 L160 37 V76 C160 106 134 127 100 139" fill="none" stroke="#FFB547" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="3 5" />
      {person(66, 62, 10, 22, 44, "#FFB547", "0s")}
      {person(134, 62, 10, 22, 44, "#3EE0F5", ".4s")}
      {person(92, 88, 7, 15, 24, "#FF8FB1", ".2s")}
      {person(110, 90, 6, 13, 22, "#B79CFF", ".6s")}
      <path d="M100 48 c-6 -8 -18 -2 -10 7 l10 9 l10 -9 c8 -9 -4 -15 -10 -7z" fill="#FF5D73" className="animate-bob" />
    </svg>
  );
}

/* ---------- Plan policy badge ---------- */
export function PlanBadge({ plan, size = 56 }: { plan: Plan; size?: number }) {
  const Icon = plan.icon;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${plan.grad} shadow-lg ring-1 ring-white/40`}
        style={{ borderRadius: size * 0.3 }}
      >
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent" />
        <div className="absolute -right-3 -bottom-3 h-1/2 w-1/2 rounded-full bg-white/20" />
        <Icon className="relative text-white drop-shadow" size={size * 0.5} strokeWidth={2.2} />
      </div>
      {size >= 44 && (
        <span className="absolute -right-1 -bottom-1 rounded-full bg-white p-[2px] shadow-md">
          <LicEmblem size={size * 0.3} />
        </span>
      )}
    </div>
  );
}

/* ---------- Layout helpers ---------- */
export function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-[3px]" onClick={onClose} />
      <div className="no-scrollbar relative z-10 max-h-[92%] w-full animate-slide-up overflow-y-auto rounded-t-[32px] bg-white pb-6 shadow-2xl">
        <div className="sticky top-0 z-10 flex justify-center bg-white/90 pt-3 pb-1 backdrop-blur">
          <span className="h-1.5 w-12 rounded-full bg-navy-100" />
        </div>
        {children}
      </div>
    </div>
  );
}

export function CloseBtn({ onClick, dark }: { onClick: () => void; dark?: boolean }) {
  return (
    <button onClick={onClick} aria-label="Close" className={`press flex h-10 w-10 items-center justify-center rounded-full ${dark ? "bg-white/20 text-white" : "bg-navy-50 text-navy-700"}`}>
      <X size={20} />
    </button>
  );
}

export function useCountUp(target: number, ms = 1300) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export function Ring({ value, size = 84, stroke = 9, color = "#FFB547", track = "#E6E9FA", children }: { value: number; size?: number; stroke?: number; color?: string; track?: string; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(100, Math.max(0, value)) / 100)}
          style={{ transition: "stroke-dashoffset .9s cubic-bezier(.2,.9,.3,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

export function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch" aria-checked={on} onClick={() => onChange(!on)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? "bg-emerald-500" : "bg-navy-200"}`}
    >
      <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
    </button>
  );
}
