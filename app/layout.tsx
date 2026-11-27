import type { Metadata } from "next";
import "./globals.css";
import SidebarWrapper from "@/components/SidebarWrapper";

export const metadata: Metadata = {
  title: "Swapnil's Studio",
  description: "Azure + AI course slides, scripts and YouTube assets",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased h-screen overflow-hidden" style={{ background: "var(--canvas)" }}>
        <SidebarWrapper>{children}</SidebarWrapper>
      </body>
    </html>
  );
}
