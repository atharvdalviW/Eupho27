import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Euphoria '27 — Cosmic Elysium",
  description: "Euphoria '27, Cosmic Elysium.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
