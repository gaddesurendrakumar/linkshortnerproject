import type { Metadata } from 'next'
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Geist, Geist_Mono } from 'next/font/google'
import { Suspense } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Link2 } from 'lucide-react'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Shortly | Short links. More possibilities.',
  description: 'A little link. A world of possibility. Make your links shorter, cleaner, and ready to share with Shortly.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <header className="landing-container landing-header">
            <Link href="/" className="brand-link">
              <Link2 className="size-6 text-brand" aria-hidden="true" />
              Shortly<span className="text-brand">.</span>
            </Link>
            <nav className="header-navigation" aria-label="Main navigation">
              <Link href="/#features">Features</Link>
              <Link href="/#how-it-works">How it works</Link>
              <Link href="/#faq">FAQ</Link>
            </nav>
            <Suspense>
              <div className="flex items-center gap-2">
                <Show when="signed-out">
                  <SignInButton mode="modal">
                    <Button variant="ghost" className="h-10">Log in</Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button className="h-10 px-4">Get started</Button>
                  </SignUpButton>
                </Show>
                <Show when="signed-in">
                  <Button variant="outline" size="sm" render={<Link href="/dashboard" />}>
                    Dashboard
                  </Button>
                  <UserButton />
                </Show>
              </div>
            </Suspense>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}