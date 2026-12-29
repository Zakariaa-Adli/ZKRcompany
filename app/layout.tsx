import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SilkCanvas } from "@/components/brand/SilkCanvas";

const sans = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
const mono = localFont({
  src: [
    { path: "./fonts/dm-mono-400.woff2", weight: "400" },
    { path: "./fonts/dm-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-mono",
  display: "swap",
});

const themeScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem("zkr-theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}d.classList.toggle("dark",t==="dark")}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://zkrcompany.com"),
  title: { default: "ZKR Company — Creative Software Development", template: "%s | ZKR Company" },
  description:
    "ZKR Company designs and builds websites, web applications and custom software — from first idea to deployed product.",
  other: { "color-scheme": "dark light" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} dark`} suppressHydrationWarning>
      <body className="min-h-screen">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-satin focus:px-4 focus:py-3 focus:font-semibold focus:text-fg">
          Skip to content
        </a>
        <SilkCanvas />
        {children}
      </body>
    </html>
  );
}
