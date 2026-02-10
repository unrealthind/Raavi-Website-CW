import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raavi Interactive | Architecture. Technology. Delivery.",
  description:
    "Raavi Interactive sits at the intersection of architecture, technology, and high-end project delivery. Design, permitting, and construction — under one roof.",
  openGraph: {
    title: "Raavi Interactive | Architecture. Technology. Delivery.",
    description:
      "Design, permitting, and construction — under one roof.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
