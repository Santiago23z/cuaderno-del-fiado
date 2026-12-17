import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Patrick_Hand } from "next/font/google";
import Footer from "@/components/Footer";
import RegistrarServiceWorker from "@/components/RegistrarServiceWorker";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "El cuaderno del fiado",
  description: "Anota quién te debe y cuánto, como en el cuaderno de la tienda. Sin papel y sin que se te olvide cobrar.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e3a8a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${atkinson.variable} ${patrickHand.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
