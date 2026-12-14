"use client";
import { useT } from "@/lib/i18n";
import { daysUntil, fmtDate, hhmm, Listing } from "@/lib/util";
import { useRoute } from "./TaxiRoute";

export default function TaxiTicket({ l }: { l: Listing }) {
  const { t, lang } = useT();
  const route = useRoute();
  const [a, b] = route(l);
  const d = daysUntil(l.event_date);
  const when =
    d < 0 ? t("tk_past") : d === 0 ? t("tk_today") : d === 1 ? t("tk_tomorrow") : t("tk_days", { n: d });
  return (
    <div className="board">
      <div className="board-top">
        <span>{fmtDate(l.event_date, lang)}</span>
        <span>{when}</span>
      </div>
      <div className="board-time">{hhmm(l.depart_time)}</div>
      <div className="board-route">
        <div>
          <small>{t("origin_from")}</small>
          <b>{a}</b>
        </div>
        <div>
          <small>{t("origin_to")}</small>
          <b>{b}</b>
        </div>
      </div>
      <div className="board-seats">
        {t(l.quantity > 1 ? "seats_many" : "seats_one", { n: l.quantity })}
      </div>
    </div>
  );
}
