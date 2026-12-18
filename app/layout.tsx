import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Bungee, Yellowtail } from "next/font/google";
import RegistrarServiceWorker from "@/components/RegistrarServiceWorker";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const bungee = Bungee({
  variable: "--font-bungee",
  subsets: ["latin"],
  weight: ["400"],
});

const yellowtail = Yellowtail({
  variable: "--font-yellowtail",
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
  themeColor: "#FFCC00",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${atkinson.variable} ${bungee.variable} ${yellowtail.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <div className="flex flex-1 flex-col">{children}</div>
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
