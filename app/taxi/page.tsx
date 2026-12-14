"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { fmtDate, Listing, mins, nowBcn } from "@/lib/util";
import { useT } from "@/lib/i18n";
import TaxiCard from "@/components/TaxiCard";

type Dir = "" | "to_airport" | "from_airport";
type Org = "" | "santcugat" | "center";

export default function Taxi() {
  const { t, lang } = useT();
  const [items, setItems] = useState<Listing[] | null>(null);
  const [error, setError] = useState("");
  const [dir, setDir] = useState<Dir>("");
  const [org, setOrg] = useState<Org>("");

  useEffect(() => {
    const { date } = nowBcn();
    supabase
      .from("listings")
      .select("*, profiles(pseudo)")
      .eq("category", "taxi")
      .eq("status", "open")
      .gte("event_date", date)
      .order("event_date", { ascending: true })
      .order("depart_time", { ascending: true })
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setItems(data as unknown as Listing[]);
      });
  }, []);

  const shown = useMemo(() => {
    const now = nowBcn();
    return (items || []).filter(
      (l) =>
        // on cache les départs d'aujourd'hui déjà passés depuis plus d'une heure
        !(l.event_date === now.date && mins(l.depart_time) < now.min - 60) &&
        (!dir || l.direction === dir) &&
        (!org || l.origin === org)
    );
  }, [items, dir, org]);

  const byDay = useMemo(() => {
    const m = new Map<string, Listing[]>();
    shown.forEach((l) => m.set(l.event_date, [...(m.get(l.event_date) || []), l]));
    return Array.from(m.entries());
  }, [shown]);

  let i = 0;
  return (
    <>
      <section className="pagehead">
        <p className="kicker">{t("hub_kicker")}</p>
        <h1 className="mega">{t("taxi_title")}</h1>
        <p className="lede">{t("taxi_sub")}</p>
        <Link href="/taxi/new" className="btn accent">
          {t("taxi_post")} →
        </Link>
      </section>

      <div className="filters">
        <div className="seg">
          {(["", "to_airport", "from_airport"] as Dir[]).map((d) => (
            <button key={d || "all"} className={dir === d ? "on" : ""} onClick={() => setDir(d)}>
              {d === "" ? t("taxi_any") : d === "to_airport" ? t("taxi_to") : t("taxi_from")}
            </button>
          ))}
        </div>
        <div className="seg">
          {(["", "santcugat", "center"] as Org[]).map((o) => (
            <button key={o || "all"} className={org === o ? "on" : ""} onClick={() => setOrg(o)}>
              {o === "" ? t("taxi_any") : o === "santcugat" ? "Sant Cugat" : t("o_center")}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="err">{error}</p>}
      {items === null && !error && <p className="empty">{t("loading")}</p>}
      {items && shown.length === 0 && (
        <div className="emptybox">
          <div className="big">{t("taxi_empty")}</div>
          <p>{t("taxi_empty_sub")}</p>
          <Link href="/taxi/new" className="btn">
            {t("taxi_post")}
          </Link>
        </div>
      )}
      {byDay.map(([day, rows]) => (
        <section key={day} className="day">
          <h2 className="dayhead">{fmtDate(day, lang)}</h2>
          {rows.map((l) => (
            <TaxiCard key={l.id} l={l} i={i++} />
          ))}
        </section>
      ))}
    </>
  );
}
