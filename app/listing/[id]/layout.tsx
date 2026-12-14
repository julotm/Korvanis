import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";

const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://opiqfohikszbjxvuwaee.supabase.co";
const key =
  process.env.NEXT_PUBLIC_SUPABASE_KEY ||
  "sb_publishable_SWQvM1TYS4_4cdqYgQKsMQ_f6y-s7x7";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const sb = createClient(url, key);
    const { data } = await sb
      .from("listings")
      .select("club, event_name, event_date, price_cents, kind, category, origin, direction, depart_time")
      .eq("id", id)
      .maybeSingle();
    if (!data) return {};
    const price = (data.price_cents / 100).toLocaleString("en-GB", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 2,
    });
    const date = new Date(data.event_date + "T12:00:00").toLocaleDateString(
      "en-GB",
      { weekday: "short", day: "numeric", month: "short" }
    );
    if (data.category === "taxi") {
      const place = data.origin === "santcugat" ? "Esade Sant Cugat" : "Barcelona centre";
      const route = data.direction === "from_airport" ? `Airport → ${place}` : `${place} → Airport`;
      const title = `Shared taxi: ${route} · ${date} ${String(data.depart_time).slice(0, 5)}`;
      const description = "Split the taxi fare between Esade students on Mitad.";
      return { title, description, openGraph: { title, description, images: ["/og.png"] } };
    }
    const title = `${data.kind === "sell" ? "For sale" : "Wanted"}: ${data.event_name ? data.event_name + " · " : ""}${data.club} · ${date} · ${price}`;
    const description = "Club tickets between students on Mitad. No commission.";
    return {
      title,
      description,
      openGraph: { title, description, images: ["/og.png"] },
    };
  } catch {
    return {};
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
