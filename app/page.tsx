import { ArrowRight, BarChart3, Link2, ShieldCheck, Zap } from 'lucide-react'
import { SignUpButton } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6">
      <section className="grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[1fr_0.82fr] lg:py-20">
        <div className="flex flex-col items-start gap-7">
          <div className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium">
            Built for modern teams
          </div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
            Make every link
            <span className="block text-muted-foreground">work harder.</span>
          </h1>
          <p className="max-w-xl text-lg leading-8 text-muted-foreground">
            Shorten, share, and measure your links in one simple workspace.
            Turn every click into a clearer signal.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <SignUpButton mode="modal">
              <Button size="lg">
                Get started free
                <ArrowRight data-icon="inline-end" />
              </Button>
            </SignUpButton>
            <Button variant="outline" size="lg" render={<a href="#how-it-works" />}>
              See how it works
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">No credit card required · Free plan included</p>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]" id="shorten">
          <div className="absolute -inset-8 -z-10 rounded-[32px] bg-muted/70 blur-2xl" />
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.28)]">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Link2 />
                </div>
                <span className="font-medium">Create a short link</span>
              </div>
              <span className="text-xs text-muted-foreground">Live preview</span>
            </div>

            <div className="flex flex-col gap-5 py-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium" htmlFor="destination">Destination</label>
                <div className="flex h-11 items-center rounded-lg border border-input bg-background px-3 text-sm text-muted-foreground">
                  https://yourcompany.com/campaign
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Domain</span>
                  <div className="flex h-11 items-center rounded-lg border border-input bg-background px-3 text-sm">short.ly</div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Custom back-half</span>
                  <div className="flex h-11 items-center rounded-lg border border-input bg-background px-3 text-sm text-muted-foreground">spring-launch</div>
                </div>
              </div>
              <Button className="w-full" size="lg">Create short link</Button>
            </div>

            <div className="rounded-xl bg-muted p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">Your new link</span>
                  <span className="font-medium">short.ly/spring-launch</span>
                </div>
                <Button variant="outline" size="sm">Copy</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-border py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <article className="flex flex-col gap-3">
            <Zap className="text-foreground" />
            <h2 className="text-xl font-semibold">Create in seconds</h2>
            <p className="leading-7 text-muted-foreground">Paste a link, add a memorable path, and share it anywhere.</p>
          </article>
          <article className="flex flex-col gap-3">
            <BarChart3 className="text-foreground" />
            <h2 className="text-xl font-semibold">Understand every click</h2>
            <p className="leading-7 text-muted-foreground">See sources, locations, devices, and campaign performance.</p>
          </article>
          <article className="flex flex-col gap-3" id="how-it-works">
            <ShieldCheck className="text-foreground" />
            <h2 className="text-xl font-semibold">Share with confidence</h2>
            <p className="leading-7 text-muted-foreground">Reliable redirects and clear controls keep every campaign on track.</p>
          </article>
        </div>
      </section>

      <section id="pricing" className="border-t border-border py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary px-7 py-8 text-primary-foreground sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2">
            <span className="text-sm opacity-70">Start sharing smarter</span>
            <h2 className="text-3xl font-semibold tracking-tight">Your next great link starts here.</h2>
          </div>
          <SignUpButton mode="modal">
            <Button variant="secondary" size="lg">
              Create your first link
              <ArrowRight data-icon="inline-end" />
            </Button>
          </SignUpButton>
        </div>
      </section>
    </main>
  )
}
