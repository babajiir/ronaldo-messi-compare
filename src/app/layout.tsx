import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "CR7 vs Messi — The Ultimate Comparison",
  description: "The greatest debate, settled in data. Compare Ronaldo and Messi across every metric.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased" style={{ background: "#121212", color: "#fff", fontFamily: "Inter, sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
