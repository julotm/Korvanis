"use client";
import { useT } from "@/lib/i18n";
import { Listing } from "@/lib/util";

// "Esade Sant Cugat → Aéroport" ou "Aéroport → Centre de Barcelone"
export function useRoute() {
  const { t } = useT();
  return (l: Pick<Listing, "origin" | "direction" | "terminal">) => {
    const place = l.origin === "santcugat" ? t("o_santcugat") : t("o_center");
    const ap = t("airport") + (l.terminal ? ` ${l.terminal}` : "");
    return l.direction === "from_airport" ? [ap, place] : [place, ap];
  };
}
