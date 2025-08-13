import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "UPM eCenter - Your Government, One Click Away",
  description: "Official public services portal for the United Pingdom of MINET. Safe. Simple. Secure.",
  generator: "UPM Digital Trust Office",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: Arial, Verdana, sans-serif;
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
