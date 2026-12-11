import "./globals.css";

export const metadata = {
  title: "GREYFRAME PIXEL STUDIO",
  description: "Cinematic shorts, original mini-series and stories by GREYFRAME PIXEL STUDIO.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com")
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}