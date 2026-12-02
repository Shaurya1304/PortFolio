import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "Shaurya Vishwakarma — Developer Portfolio",
  description:
    "Explore the systems, experiments, and selected projects of computer science undergraduate Shaurya Vishwakarma.",
};
export const viewport: Viewport = { themeColor: "#0c0d0c" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
