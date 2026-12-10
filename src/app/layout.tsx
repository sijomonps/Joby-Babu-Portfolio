import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/latin-600.css";
import "./globals.css";

const title = "Dr. Jobi Babu | Social Work Research and Teaching";
const description = "Academic portfolio of Dr. Jobi Babu, Assistant Professor of Social Work at Marian College Kuttikkanam, with selected research, teaching, and community work.";
const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const siteUrl = process.env.SITE_URL ?? (deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000");
const shareImage = {
  url: "/assets/share.jpg",
  width: 1200,
  height: 630,
  alt: "Portrait of Dr. Jobi Babu with his role and college affiliation",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  icons: { icon: { url: "/assets/jb-favicon.svg", type: "image/svg+xml" } },
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = { themeColor: "#EDF1EE", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-type="service">
      <body>{children}</body>
    </html>
  );
}
