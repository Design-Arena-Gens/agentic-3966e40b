import type { Metadata } from "next";
import "./globals.css";
import { Crimson_Text, Playfair_Display } from "next/font/google";

const crimson = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-serif",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "The Secret - हिन्दी सारांश",
  description: "रॉन्डा बर्न की पुस्तक 'The Secret' का प्रेरक हिन्दी सारांश, आकर्षक डिजिटल पुस्तक शैली में",
  openGraph: {
    title: "The Secret - हिन्दी सारांश",
    description:
      "रॉन्डा बर्न की पुस्तक 'The Secret' का प्रेरक हिन्दी सारांश, आकर्षक डिजिटल पुस्तक शैली और डाउनलोड करने योग्य PDF के साथ।",
    url: "https://agentic-3966e40b.vercel.app",
    siteName: "The Secret सारांश",
    locale: "hi_IN",
    type: "website",
  },
  metadataBase: new URL("https://agentic-3966e40b.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" className={`smooth-scroll ${crimson.variable} ${playfair.variable}`}>
      <body className="min-h-screen antialiased font-serif">
        {children}
      </body>
    </html>
  );
}
