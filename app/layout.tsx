import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frame & Forever Studio | Wedding & Portrait Photography",
  description: "Timeless wedding, pre-wedding and portrait photography. Tell us your story.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}