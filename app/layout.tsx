import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://recurrly-sub.vercel.app"),
  title: "Recurly | Subscription Tracker",
  description:
    "Track recurring plans, search subscriptions, and review spending and renewal insights with Recurly on iOS and Android.",
  applicationName: "Recurly",
  keywords: [
    "subscription tracker",
    "subscription manager",
    "recurring payments",
    "renewal tracking",
    "spending insights",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Recurly",
    title: "Recurly | Subscription Tracker",
    description:
      "Track subscriptions, manage recurring plans, and review spending and renewal insights in one place.",
    images: [
      {
        url: "/banner.webp",
        width: 1600,
        height: 900,
        alt: "Recurly subscription tracker shown on two phones",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Recurly | Subscription Tracker",
    description:
      "Track subscriptions, manage recurring plans, and review spending and renewal insights in one place.",
    images: ["/banner.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakartaSans.variable} h-full antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
