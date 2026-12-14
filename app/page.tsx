"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useT } from "@/lib/i18n";
import { nowBcn } from "@/lib/util";
import Faq from "@/components/Faq";

export default function Home() {
  const { t } = useT();
  const [n, setN] = useState<{ taxi: number; club: number } | null>(null);

  useEffect(() => {
    const { date } = nowBcn();
    supabase
      .from("listings")
      .select("category")
      .eq("status", "open")
      .gte("event_date", date)
      .then(({ data }) => {
        const rows = (data || []) as { category: string }[];
        setN({
          taxi: rows.filter((r) => r.category === "taxi").length,
          club: rows.filter((r) => r.category !== "taxi").length,
        });
      });
  }, []);

  return (
    <>
      <section className="hub-hero">
        <p className="kicker">{t("hub_kicker")}</p>
        <h1 className="giant">{t("hub_title")}</h1>
        <p className="lede">{t("hub_sub")}</p>
      </section>

      <div className="tiles">
        <Link href="/taxi" className="tile hot">
          <span className="tile-no">01</span>
          <span className="tile-count">{n ? t("hub_live", { n: n.taxi }) : t("loading")}</span>
          <h2>{t("nav_taxi")}</h2>
          <p>{t("hub_taxi_d")}</p>
          <span className="tile-arrow" aria-hidden>
            →
          </span>
        </Link>
        <Link href="/soirees" className="tile">
          <span className="tile-no">02</span>
          <span className="tile-count">{n ? t("hub_live", { n: n.club }) : t("loading")}</span>
          <h2>{t("nav_party")}</h2>
          <p>{t("hub_party_d")}</p>
          <span className="tile-arrow" aria-hidden>
            →
          </span>
        </Link>
        <div className="tile soon">
          <span className="tile-no">03</span>
          <span className="tile-count">{t("hub_soon")}</span>
          <h2>+</h2>
          <p>{t("hub_soon_d")}</p>
        </div>
      </div>

      <div className="ticker" aria-hidden>
        <div>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              {t("stk1")} ● {t("stk3")} ● {t("hub_kicker")} ● {t("nav_taxi")} ● {t("nav_party")} ●{" "}
            </span>
          ))}
        </div>
      </div>

      <details className="faqbox">
        <summary>{t("faq_toggle")}</summary>
        <Faq showTitle={false} />
      </details>
    </>
  );
}
