import type { Metadata, Viewport } from "next";
import { Geist, Caveat } from "next/font/google";
import Footer from "@/components/Footer";
import RegistrarServiceWorker from "@/components/RegistrarServiceWorker";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "El cuaderno del fiado",
  description:
    "Lleva el control de los fiados de tu tienda, sin papel y sin que se te olvide cobrar.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3b2b20",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${geistSans.variable} ${caveat.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
