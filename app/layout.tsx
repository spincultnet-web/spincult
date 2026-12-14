import type { Metadata } from "next";
import Link from "next/link";
import Tracking from "./Tracking";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://spincult.net"),
  title: {
    default: "SPINCULT | Free spinning wheels and decision tools",
    template: "%s | SPINCULT",
  },
  description:
    "Spin a wheel, flip a coin, roll dice or build your own random picker. Free and unlimited, with no registration.",
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : undefined,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="site">
          {children}
          <footer>
            <Link href="/">© 2026 SPINCULT</Link>
            {["About", "Contact", "Privacy", "Terms"].map((x) => (
              <Link key={x} href={"/" + x.toLowerCase()}>
                {x}
              </Link>
            ))}
            <Tracking />
          </footer>
        </div>
      </body>
    </html>
  );
}
