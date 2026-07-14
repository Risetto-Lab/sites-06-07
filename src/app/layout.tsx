import type { Metadata, Viewport } from "next";
import { Fredoka, Quicksand } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Little Brave Hearts — Free Colouring Pages & Friends",
  description:
    "Download free printable colouring pages of Milo, Nia, and Theo — then meet the friends behind the Little Brave Hearts picture-book series.",
  openGraph: {
    title: "Little Brave Hearts — Free Colouring Pages & Friends",
    description:
      "Free printable colouring pages of Milo the fox, Nia the rabbit, and Theo the badger, plus a character hub for the Little Brave Hearts series.",
    url: SITE_URL,
    siteName: "Little Brave Hearts",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Little Brave Hearts — free colouring pages of Milo, Nia, and Theo on a craft table",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Little Brave Hearts — Free Colouring Pages & Friends",
    description:
      "Free printable colouring pages of Milo, Nia, and Theo, plus a character hub for the Little Brave Hearts series.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F5F2",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${quicksand.variable}`}>
      <body className="font-body antialiased selection:bg-milo selection:text-white flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-md focus:bg-milo focus:px-4 focus:py-2 focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main" className="flex flex-grow flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
