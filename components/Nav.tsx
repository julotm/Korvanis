"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { LANGS, Lang, useT } from "@/lib/i18n";
import Logo from "./Logo";

export default function Nav() {
  const [logged, setLogged] = useState<boolean | null>(null);
  const { t, lang, setLang } = useT();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setLogged(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) =>
      setLogged(!!s)
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <header className="masthead">
      <div className="nav-in">
        <Link href="/" className="nav-logo" aria-label="Mitad">
          <Logo />
        </Link>
        <nav className="nav-links">
          <Link href="/taxi">{t("nav_taxi")}</Link>
          <Link href="/soirees">{t("nav_party")}</Link>
          {logged ? (
            <>
              <Link href="/inbox">{t("nav_messages")}</Link>
              <button className="link" onClick={() => supabase.auth.signOut()}>
                {t("logout")}
              </button>
            </>
          ) : logged === false ? (
            <Link href="/login">{t("login")}</Link>
          ) : null}
          <select
            className="langsel"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            aria-label="Language"
          >
            {LANGS.map((l) => (
              <option key={l} value={l}>
                {l.toUpperCase()}
              </option>
            ))}
          </select>
        </nav>
      </div>
    </header>
  );
}
