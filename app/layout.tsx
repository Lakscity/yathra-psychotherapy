import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MedicalBusinessSchema } from "@/components/seo/medical-business-schema";
import { PersonSchema } from "@/components/seo/person-schema";
import { buildMetadata, SITE } from "@/lib/seo";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = buildMetadata({
  title: "Yathra Psychotherapy — Virtual therapy across Ontario",
  description:
    "Culturally responsive, trauma-informed virtual psychotherapy across Ontario with Vaveena Somaskantharajah, Registered Psychotherapist (Qualifying), CRPO.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        <MedicalBusinessSchema />
        <PersonSchema />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

export const viewport = {
  themeColor: SITE.themeColor,
};
