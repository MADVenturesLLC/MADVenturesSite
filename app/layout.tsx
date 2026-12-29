import type { Metadata } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Stage3D } from "@/components/stage-3d";
import { MotionPermission } from "@/components/motion-permission";
import { SITE } from "@/lib/portfolio";
import { entityGraphJson } from "@/lib/structured-data";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-hanken",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),
  title: {
    default: `${SITE.name} | ${SITE.pageTitle}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.mission,
  icons: { icon: "/branding/mad-monogram-titanium.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.pageTitle}`,
    description: SITE.mission,
    url: SITE.origin,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.pageTitle}`,
    description: SITE.mission,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#08090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: entityGraphJson() }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <MotionPermission>
          <Stage3D />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionPermission>
      </body>
    </html>
  );
}
