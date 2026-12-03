
import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import CookieConsent from "@/app/components/CookieConsent";

export const metadata: Metadata = {
  title: "CAgriLab | Agricultural Living Labs",
  description:
    "Connecting regenerative agriculture research, Living Labs and evidence across Europe.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  );
}
