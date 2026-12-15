import type { Metadata } from "next";
import {  Toaster } from "sonner";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {Montserrat} from 'next/font/google';
import Footer from "@/componentes/Footer/Footer";
import Header from "@/componentes/Header/Header";

const montserrat = Montserrat({ subsets: ['latin']});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini-BID",
  description: "Sistema acadêmico de gerenciamento de elencos de futebol",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={montserrat.className}>
      <body>
      <Header />
        {children}
      <Footer /> 
      <Toaster/> 
      </body>
    </html>
  );
}
