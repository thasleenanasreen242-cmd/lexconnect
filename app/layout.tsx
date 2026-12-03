import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LexConnect | Legal assistance, made more accessible",
  description: "Find advocate information in Malappuram, Manjeri and Kozhikode.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}