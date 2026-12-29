import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { CONTENT } from "../data/content";
import SmoothScroll from "../components/SmoothScroll";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chatbot from "../components/DeferredChatbot";
import VeroLoader from "../components/VeroLoader";
import ScrollReveal from "../components/ScrollReveal";
import CustomCursor from "../components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const azonix = localFont({
  src: "./fonts/Azonix.otf",
  variable: "--font-azonix",
  display: "swap",
});

const homeSeo = CONTENT.seo.find((s) => s.route === "/") ?? CONTENT.seo[0];

export const metadata: Metadata = {
  // TODO: Set NEXT_PUBLIC_SITE_URL once production domain is confirmed.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: homeSeo.title,
  description: homeSeo.description,
  openGraph: {
    title: homeSeo.title,
    description: homeSeo.description,
    images: [{ url: homeSeo.ogImage, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeSeo.title,
    description: homeSeo.description,
    images: [homeSeo.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmMono.variable} ${azonix.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          SKIP TO CONTENT
        </a>
        <VeroLoader />
        <SmoothScroll />
        <ScrollReveal />
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
