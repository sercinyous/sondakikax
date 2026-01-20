import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pusholder Tweet Panel (Demo)",
  description: "X API v2 Bearer token demo via Vercel API route",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial" }}>
        {children}
      </body>
    </html>
  );
}
