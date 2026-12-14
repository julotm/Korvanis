"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/config";
import Logo from "./Logo";

export default function Footer() {
  const { t } = useT();
  return (
    <footer>
      <div className="foot-in">
        <div>
          <div className="foot-logo">
            <Logo size={64} />
          </div>
          <p>{t("footer")}</p>
        </div>
        <div className="foot-links">
          <Link href="/taxi">{t("nav_taxi")}</Link>
          <Link href="/soirees">{t("nav_party")}</Link>
          <Link href="/faq">{t("footer_faq")}</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>{t("footer_contact")}</a>
        </div>
        <p className="colophon">{t("colophon")}</p>
      </div>
    </footer>
  );
}
