import type { Metadata } from 'next'
import './globals.css'
import '../styles.css'
import '../workspace.css'

export const metadata: Metadata = {
  title: 'Track my diet',
  description: 'A calm, focused nutrition tracker.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
