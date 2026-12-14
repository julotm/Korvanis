"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useT } from "@/lib/i18n";
import { nowBcn } from "@/lib/util";

type Dir = "to_airport" | "from_airport";
type Org = "santcugat" | "center";

export default function NewTrip() {
  const router = useRouter();
  const { t } = useT();
  const [uid, setUid] = useState<string | null>(null);
  const [dir, setDir] = useState<Dir>("to_airport");
  const [org, setOrg] = useState<Org>("santcugat");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [terminal, setTerminal] = useState<"" | "T1" | "T2">("");
  const [seats, setSeats] = useState(3);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.replace("/login?next=/taxi/new");
      else setUid(data.session.user.id);
    });
    setDate(nowBcn().date);
  }, [router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!date || !time) return setError(t("time_label"));
    setBusy(true);
    const { data, error } = await supabase
      .from("listings")
      .insert({
        user_id: uid,
        category: "taxi",
        kind: "want",
        club: "Taxi",
        event_date: date,
        depart_time: time,
        origin: org,
        direction: dir,
        terminal: terminal || null,
        price_cents: 0,
        quantity: seats,
        note: note.trim() || null,
      })
      .select("id")
      .single();
    setBusy(false);
    if (error) setError(error.message);
    else router.push(`/listing/${data.id}`);
  }

  const place = (o: Org) => (o === "santcugat" ? t("o_santcugat") : t("o_center"));

  return (
    <>
      <section className="pagehead small">
        <p className="kicker">{t("nav_taxi")}</p>
        <h1 className="mega">{t("taxi_new_title")}</h1>
      </section>
      <form onSubmit={submit} className="form">
        <label>{t("direction")}</label>
        <div className="seg big">
          <button type="button" className={dir === "to_airport" ? "on" : ""} onClick={() => setDir("to_airport")}>
            {t("taxi_to")}
          </button>
          <button type="button" className={dir === "from_airport" ? "on" : ""} onClick={() => setDir("from_airport")}>
            {t("taxi_from")}
          </button>
        </div>

        <label>{dir === "to_airport" ? t("origin_from") : t("origin_to")}</label>
        <div className="seg big">
          {(["santcugat", "center"] as Org[]).map((o) => (
            <button type="button" key={o} className={org === o ? "on" : ""} onClick={() => setOrg(o)}>
              {place(o)}
            </button>
          ))}
        </div>

        <div className="row">
          <div>
            <label>{t("date_label")}</label>
            <input type="date" value={date} min={nowBcn().date} onChange={(e) => setDate(e.target.value)} required />
          </div>
          <div>
            <label>{dir === "to_airport" ? t("time_label") : t("lands")}</label>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
          </div>
        </div>

        <label>{t("terminal_label")}</label>
        <div className="seg">
          {(["", "T1", "T2"] as const).map((x) => (
            <button type="button" key={x || "na"} className={terminal === x ? "on" : ""} onClick={() => setTerminal(x)}>
              {x || t("terminal_unknown")}
            </button>
          ))}
        </div>

        <label>{t("seats_label")}</label>
        <div className="seg">
          {[1, 2, 3].map((n) => (
            <button type="button" key={n} className={seats === n ? "on" : ""} onClick={() => setSeats(n)}>
              {n}
            </button>
          ))}
        </div>

        <label>{t("note")}</label>
        <textarea value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} placeholder={t("note_ph_taxi")} />

        {error && <p className="err">{error}</p>}
        <div style={{ marginTop: 22 }}>
          <button className="btn accent block" disabled={busy || !uid}>
            {t("taxi_post")} →
          </button>
        </div>
      </form>
    </>
  );
}
