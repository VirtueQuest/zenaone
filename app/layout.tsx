import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Zena — Book Massage & Spa at Home",
  description: "24/7 at-home massage, beauty and spa booking with verified therapists",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <div className="announcement">Zena · Massage & Spa booking, 24/7</div>
          <SiteHeader />
          {children}
          <footer className="footer">
            <strong style={{ color: "var(--zena-green)" }}>Zena</strong>
            <div>Massage & spa, at home, 24/7</div>
            <div style={{ marginTop: "0.5rem" }}>
              <a href="/admin" style={{ color: "var(--zena-muted)" }}>Admin</a>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
