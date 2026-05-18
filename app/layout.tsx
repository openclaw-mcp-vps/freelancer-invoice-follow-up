import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceFollow – Automated Invoice Follow-Up for Freelancers',
  description: 'Stop chasing payments. Automatically send polite, escalating follow-up emails for overdue invoices with customizable templates and payment tracking.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e7ee3faf-0dcb-4888-aedb-6e353a8413de"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
