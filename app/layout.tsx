import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { LangProvider } from "@/lib/i18n";

const SITE = "https://korvanis-delta.vercel.app";
const DESC =
  "Share an airport taxi, swap party tickets. Between Esade students, no commission.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Mitad — split it in half, between Esade students",
  description: DESC,
  openGraph: {
    title: "Mitad — split it in half, between Esade students",
    description: DESC,
    url: SITE,
    siteName: "Mitad",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f1efe8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LangProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
