import type { Metadata } from 'next'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'ContractBeacon',
    template: '%s | ContractBeacon',
  },
  description:
    'Contract lifecycle management for Lantern Community Services. Track, manage, and approve contracts in one place.',
  keywords: [
    'contract management',
    'contract tracking',
    'procurement',
    'approvals',
    'Lantern Community Services',
  ],
  authors: [{ name: 'Lantern Community Services' }],
  creator: 'Lantern Community Services',
  metadataBase: new URL('https://contractbeacon.netlify.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://contractbeacon.netlify.app',
    siteName: 'ContractBeacon',
    title: 'ContractBeacon',
    description:
      'Contract lifecycle management for Lantern Community Services.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ContractBeacon',
    description:
      'Contract lifecycle management for Lantern Community Services.',
  },
  robots: {
    index: false,
    follow: false,
  },
  themeColor: '#534AB7',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
          {children}
        </TooltipProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}
