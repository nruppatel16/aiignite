import type { Metadata, Viewport } from "next";

/**
 * Holding page: every route renders a full, plain white screen.
 * The real site lives on `main`; this branch is what production serves.
 */
export const metadata: Metadata = {
  title: "AI Ignite",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout(
  _props: Readonly<{ children: React.ReactNode }>,
) {
  return (
    <html lang="en" style={{ background: "#fff" }}>
      <body style={{ margin: 0, minHeight: "100vh", background: "#fff" }} />
    </html>
  );
}
