import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Grass Crew Landscaping | Premium Landscape Design & Maintenance',
  description: 'Transform your outdoor space with Grass Crew Landscaping. Expert design, installation, and maintenance for beautiful, thriving lawns and gardens.',
  keywords: ["landscaping, landscape design, garden maintenance, lawn care, outdoor living, hardscaping, irrigation, Grass Crew Landscaping"],
  openGraph: {
    "title": "Grass Crew Landscaping | Premium Landscape Design & Maintenance",
    "description": "Transform your outdoor space with Grass Crew Landscaping. Expert design, installation, and maintenance for beautiful, thriving lawns and gardens.",
    "url": "https://www.grasscrewlandscaping.com",
    "siteName": "Grass Crew Landscaping",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/alpine-meadow_1398-3949.jpg",
        "alt": "Lush, well-maintained garden with a modern patio"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Grass Crew Landscaping | Premium Landscape Design & Maintenance",
    "description": "Transform your outdoor space with Grass Crew Landscaping. Expert design, installation, and maintenance for beautiful, thriving lawns and gardens.",
    "images": [
      "http://img.b2bpic.net/free-photo/alpine-meadow_1398-3949.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
