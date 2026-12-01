import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-mono",
});

const schibstedGrotesk = Schibsted_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-schibsted",
});

export const metadata: Metadata = {
  title: "Memory Homes | Residential Framing & Construction",
  description:
    "Memory Homes specializes in high-quality residential wood framing, custom home construction, foundations, and excavation in Pickering, Ontario.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${ibmPlexMono.variable} ${schibstedGrotesk.variable}`}
      style={{ background: "#F4F3EF" }}
    >
      <body
        style={{
          margin: 0,
          background: "#F4F3EF",
          color: "#15181A",
          fontFamily: "var(--font-schibsted), system-ui, sans-serif",
          fontSize: "17px",
          lineHeight: "1.55",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        {children}
      </body>
    </html>
  );
}
