import type { Metadata } from "next";
import { Poppins } from 'next/font/google'

import "./globals.css";

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
    variable: '--font-poppins',
})

const siteUrl = "https://store-it-aditya.vercel.app";
const title = "StoreIt - Secure Cloud Storage & File Management";
const description =
  "Upload, organize, and share documents, images, and media effortlessly with passwordless OTP login and real-time storage analytics.";
const imageUrl = "/assets/screenshots/home.png";
const imageAlt = "StoreIt cloud storage dashboard showing file categories and storage analytics";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "StoreIt",
    type: "website",
    images: [
      {
        url: imageUrl,
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: imageUrl,
        alt: imageAlt,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-poppins antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
