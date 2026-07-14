import type { Metadata } from "next";
import { Poppins, Outfit } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Emaan Abbasi | Software Developer & UI/UX Designer",
  description: "Portfolio of Emaan Abbasi, Software Developer & UI/UX Designer. Graduate of Air University. Showcasing designs, interactive code, and proof-backed professional projects.",
  keywords: [
    "Emaan Abbasi", 
    "Software Developer", 
    "UI/UX Designer", 
    "Air University", 
    "Portfolio", 
    "React", 
    "Next.js", 
    "Figma", 
    "UI/UX", 
    "Web Developer"
  ],
  authors: [{ name: "Emaan Abbasi" }],
  openGraph: {
    title: "Emaan Abbasi | Software Developer & UI/UX Designer",
    description: "Portfolio of Emaan Abbasi, Air University Graduate. Explore proof-backed software engineering and modern UI/UX design projects.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emaan Abbasi | Software Developer & UI/UX Designer",
    description: "Portfolio of Emaan Abbasi. Software Developer & UI/UX Designer.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${outfit.variable}`}>
      <body>
        {/* Ambient Glowing Blobs */}
        <div className="ambient-glow-container">
          <div className="glow-blob glow-1"></div>
          <div className="glow-blob glow-2"></div>
          <div className="glow-blob glow-3"></div>
        </div>
        {children}
      </body>
    </html>
  );
}
