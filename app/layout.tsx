import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zkrcompany.com"),
  title: {
    default: "ZKR Company",
    template: "%s | ZKR Company",
  },
  description:
    "ZKR Company is an independent technology and software development brand building digital products and web experiences.",
  applicationName: "ZKR Company",
  authors: [{ name: "Zakariaa Adli" }],
  icons: {
    icon: [
      { url: "/logo/zkr-icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/logo/zkr-icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo/zkr-icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/logo/zkr-icon-96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/logo/zkr-icon-180.png",
  },
  openGraph: {
    type: "website",
    siteName: "ZKR Company",
    title: "ZKR Company",
    description:
      "Independent technology and software development brand building digital products and web experiences.",
    images: [{ url: "/assets/hero.jpg", width: 4608, height: 3290, alt: "ZKR Company" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZKR Company",
    description:
      "Independent technology and software development brand building digital products and web experiences.",
    images: ["/assets/hero.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
