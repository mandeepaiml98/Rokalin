import "./globals.css";
import { Geist } from "next/font/google";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
const geist = Geist({
  subsets: ["latin"],
});
export const metadata: Metadata = {
  metadataBase: new URL("https://rokalin.ai"),
  title: {
    default: "Rokalin | Regulatory-First Provenance AI",
    template: "%s | Rokalin",
  },
  description:
    "Rokalin turns sensor, clinical and unstructured data into AI that holds up under scrutiny, with the evidence trail built in from the first line of code.",
  openGraph: {
    title: "Rokalin | Regulatory-First Provenance AI",
    description:
      "Provenance on every output, audit-ready to 21 CFR Part 11 and GxP, for pharma, public sector and the NHS.",
    url: "https://rokalin.ai",
    siteName: "Rokalin",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rokalin | Regulatory-First Provenance AI",
    description:
      "Provenance on every output, audit-ready to 21 CFR Part 11 and GxP, for pharma, public sector and the NHS.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
     <body className={`${geist.className} bg-[#FCFCFA] text-slate-900 antialiased`}>
        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}