import type { Metadata } from 'next'
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Geist, Geist_Mono } from 'next/font/google'
import { Suspense } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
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
  title: 'Shortly — Short links. Clear results.',
  description: 'Create short, branded links and understand every click.',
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
          <header className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                ↗
              </span>
              Shortly
            </Link>
            <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex" aria-label="Main navigation">
              <Link href="#features" className="transition-colors hover:text-foreground">Features</Link>
              <Link href="#how-it-works" className="transition-colors hover:text-foreground">How it works</Link>
              <Link href="#pricing" className="transition-colors hover:text-foreground">Pricing</Link>
            </nav>
            <Suspense>
              <div className="flex items-center gap-2">
                <Show when="signed-out">
                  <SignInButton mode="modal">
                    <Button variant="ghost" size="sm">Log in</Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button size="sm">Start for free</Button>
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