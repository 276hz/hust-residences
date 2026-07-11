import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { JsonLd } from "@/components/layout/JsonLd";
import { PROJECT_NAME, PROJECT_SHORT_NAME, META_DESCRIPTION, SITE_URL } from "@/constants/site";

const displayFont = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F4EE" },
    { media: "(prefers-color-scheme: dark)", color: "#14120F" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROJECT_NAME} | ${PROJECT_SHORT_NAME}`,
    template: `%s | ${PROJECT_SHORT_NAME}`,
  },
  description: META_DESCRIPTION,
  keywords: ["căn hộ cao cấp", "bất động sản Hà Nội", PROJECT_NAME, PROJECT_SHORT_NAME],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    title: `${PROJECT_NAME} | ${PROJECT_SHORT_NAME}`,
    description: META_DESCRIPTION,
    siteName: PROJECT_SHORT_NAME,
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: PROJECT_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROJECT_NAME} | ${PROJECT_SHORT_NAME}`,
    description: META_DESCRIPTION,
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${displayFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <head>
        <JsonLd />
      </head>
      <body>
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Bỏ qua và đến nội dung chính
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <FloatingContact />
        </ThemeProvider>
      </body>
    </html>
  );
}
