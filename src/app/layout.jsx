import { Inconsolata, Handjet, Sarpanch } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { ContactFooter } from "@/components/contact-footer";

const inconsolata = Inconsolata({
  variable: "--font-inconsolata",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const handjet = Handjet({
  variable: "--font-handjet",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

const sarpanch = Sarpanch({
  variable: "--font-sarpanch",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

export const metadata = {
  title: "OK_PETER",
  description: "Photography & Brand Design / Art for Artists",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inconsolata.variable} ${handjet.variable} ${sarpanch.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white font-mono">
        <Nav />
        <main className="flex-1">{children}</main>
        <ContactFooter />
      </body>
    </html>
  );
}
