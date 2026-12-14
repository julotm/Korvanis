import { LOCALES, Lang } from "./i18n";

export const eur = (cents: number) =>
  (cents / 100).toLocaleString("en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  });

export const fmtDate = (d: string, lang: Lang = "en") =>
  new Date(d + "T12:00:00").toLocaleDateString(LOCALES[lang], {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

export const dayNum = (d: string) => new Date(d + "T12:00:00").getDate();
export const monthShort = (d: string, lang: Lang = "en") =>
  new Date(d + "T12:00:00").toLocaleDateString(LOCALES[lang], { month: "short" });

export type Listing = {
  id: string;
  user_id: string;
  kind: "sell" | "want";
  club: string;
  event_name: string | null;
  event_date: string;
  price_cents: number;
  face_cents: number | null;
  quantity: number;
  note: string | null;
  status: "open" | "closed";
  created_at: string;
  category?: "club" | "taxi";
  origin?: "santcugat" | "center" | null;
  direction?: "to_airport" | "from_airport" | null;
  depart_time?: string | null;
  terminal?: "T1" | "T2" | null;
  profiles?: { pseudo: string } | null;
};

export function daysUntil(d: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(d + "T00:00:00");
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

// Couleur de bracelet stable pour chaque club (0 à 4)
export function clubColor(club: string): number {
  let h = 0;
  for (const ch of club) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return h % 5;
}

// "14:30:00" -> "14:30"
export const hhmm = (t?: string | null) => (t ? t.slice(0, 5) : "");

// Minutes depuis minuit pour comparer des heures
export const mins = (t?: string | null) => {
  if (!t) return 0;
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

// Date du jour à Barcelone (YYYY-MM-DD) et heure actuelle en minutes
export function nowBcn() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const g = (k: string) => parts.find((p) => p.type === k)?.value || "00";
  return { date: `${g("year")}-${g("month")}-${g("day")}`, min: Number(g("hour")) * 60 + Number(g("minute")) };
}
