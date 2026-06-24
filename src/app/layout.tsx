import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADECLUP Manager Pro Enterprise",
  description: "Sistema Integral de Gestión Deportiva — Academia ADECLUP Pichanaki, Perú",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ADECLUP",
  },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: "ADECLUP Manager Pro",
    title: "ADECLUP Manager Pro Enterprise",
    description: "Sistema Integral de Gestión Deportiva",
  },
  icons: {
    shortcut: "/icons/icon-96x96.png",
    apple: [{ url: "/icons/icon-192x192.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B3D8F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <meta name="application-name" content="ADECLUP" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="ADECLUP" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#0B3D8F" />
        <meta name="msapplication-tap-highlight" content="no" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-96x96.png" />
      </head>
      <body style={{ margin: 0, padding: 0, fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
