"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import { fmtDate, hhmm, Listing } from "@/lib/util";
import { useRoute } from "./TaxiRoute";

export default function TaxiCard({ l, i = 0 }: { l: Listing; i?: number }) {
  const { t, lang } = useT();
  const route = useRoute();
  const [a, b] = route(l);
  return (
    <Link href={`/listing/${l.id}`} className="ride" style={{ ["--i" as string]: i }}>
      <div className="ride-time">{hhmm(l.depart_time)}</div>
      <div className="ride-main">
        <div className="ride-route">
          <span>{a}</span>
          <i aria-hidden>→</i>
          <span>{b}</span>
        </div>
        <div className="ride-meta">
          {fmtDate(l.event_date, lang)} · {t(l.quantity > 1 ? "seats_many" : "seats_one", { n: l.quantity })} ·{" "}
          {l.profiles?.pseudo ?? "—"}
        </div>
      </div>
      <div className="ride-go" aria-hidden>
        ↗
      </div>
    </Link>
  );
}
