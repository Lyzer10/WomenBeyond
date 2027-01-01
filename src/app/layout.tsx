import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./features.css";
import { SITE_URL } from "@/data/site-config";

const title = "Women Beyond Limits | Grow beyond what holds you back";
const description =
  "Women Beyond Limits is a non-profit making organisation (NGO) in Tanzania for women and youth, both young women and young men.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  // Picture and words shown when the link is shared, for example on WhatsApp.
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Women Beyond Limits",
    type: "website",
    images: [{ url: "/assets/share/home.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#352437",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
