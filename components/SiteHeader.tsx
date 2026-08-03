"use client";

import Link from "next/link";
import { useLang, LangSwitcher } from "./LanguageProvider";

export function SiteHeader() {
  const { t } = useLang();
  return (
    <header className="header">
      <Link href="/" className="logo">
        Zena
      </Link>
      <nav className="nav">
        <a href="#services">{t("nav.services")}</a>
        <a href="#therapists">{t("nav.therapists")}</a>
        <Link href="/therapist">{t("nav.therapists")}</Link>
        <LangSwitcher />
        <Link href="/#book" className="btn">
          {t("nav.book")}
        </Link>
      </nav>
    </header>
  );
}
