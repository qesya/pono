import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import SplashScreen from "@/components/SplashScreen";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pono.it"),
  title: "PONO — Coming Soon",
  description:
    "PONO connette business owner, operatori della ristorazione ed enti certificatori. Iscriviti per essere avvisato al lancio.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "PONO — Coming Soon",
    description:
      "La piattaforma che mette in contatto business owner, operatori della ristorazione ed enti certificatori.",
    type: "website",
    url: "https://pono.it",
    siteName: "PONO",
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "PONO — Coming Soon",
    description:
      "La piattaforma che mette in contatto business owner, operatori della ristorazione ed enti certificatori.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`h-full antialiased ${jakarta.variable} ${inter.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
