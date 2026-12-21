import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Link2, MousePointer2, Send, Sparkles } from 'lucide-react'
import { SignUpButton } from '@clerk/nextjs'
import { Button, buttonVariants } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'

const features = [
  { icon: Link2, title: 'Less link. More impact.', description: 'Long URLs get in the way. A short, tidy link keeps the attention on what you have to share.', label: 'KEEP IT SIMPLE', color: 'mint' },
  { icon: MousePointer2, title: 'Made to be remembered.', description: 'Give your next idea a link that looks at home in a bio, a message, or your next big campaign.', label: 'MAKE IT YOURS', color: 'peach' },
  { icon: Send, title: 'Good things travel.', description: 'From a new project to a useful discovery, make it easier to pass something great along.', label: 'SHARE IT ANYWHERE', color: 'lilac' },
]

const questions = [
  { question: 'What is a URL shortener?', answer: 'A URL shortener turns a long web address into a compact link. When someone opens the short link, they are redirected to the original destination.' },
  { question: 'Where can I use a short link?', answer: 'Anywhere you would share a regular URL: social profiles, emails, messages, presentations, and printed materials. A shorter address is easier to read and pass along.' },
  { question: 'Does a short link change my original page?', answer: 'No. A short link is another way to reach the original address. It does not change the destination page or its content.' },
  { question: 'How do I get started?', answer: 'Use any Get started button to create your Shortly account, or log in if you already have one.' },
]

export default function Home() {
  return (
    <>
      <main id="main-content">
        <section className="landing-hero" aria-labelledby="hero-title">
          <Image src="/workspace.jpg" alt="" fill sizes="100vw" preload className="hero-photo" />
          <div className="hero-wash" />
          <div className="landing-container hero-content">
            <p className="eyebrow flex items-center gap-2"><Sparkles className="size-4" aria-hidden="true" /> SMALL LINKS. OPEN POSSIBILITIES.</p>
            <h1 id="hero-title">Shortly<span className="text-brand">.</span></h1>
            <p className="hero-tagline">A little link.<br />A world of possibility.</p>
            <p className="hero-description">Your ideas deserve to go places. Make your links shorter, cleaner, and ready for whatever comes next.</p>
            <div className="flex flex-wrap items-center gap-3">
              <SignUpButton mode="modal">
                <Button size="lg" className="h-12 px-6">Get started <ArrowUpRight data-icon="inline-end" /></Button>
              </SignUpButton>
              <a href="#how-it-works" className={buttonVariants({ variant: 'outline', size: 'lg', className: 'h-12 px-6' })}>Meet your shorter link <ArrowDown data-icon="inline-end" /></a>
            </div>
            <p className="hero-note"><Check className="size-4" aria-hidden="true" /> Less clutter. More connection.</p>
          </div>
          <div className="hero-caption"><span className="caption-line" /> BIG IDEAS START WITH A SMALL CONNECTION.</div>
        </section>

        <section className="link-ribbon" aria-label="An example of a shortened link">
          <div className="landing-container ribbon-content">
            <div><p className="eyebrow">SAME DESTINATION. BETTER JOURNEY.</p><p className="ribbon-original">example.com/your-next-big-idea?source=social</p></div>
            <ArrowRight className="ribbon-arrow" aria-hidden="true" />
            <div className="ribbon-result"><Link2 className="size-6" aria-hidden="true" /><span>short.ly/big-idea</span><span className="ribbon-example">EXAMPLE</span></div>
          </div>
        </section>

        <section id="features" className="landing-container section-space" aria-labelledby="features-title">
          <div className="section-heading"><div><p className="eyebrow">A SHORTER WAY FORWARD</p><h2 id="features-title">Small detail.<br />Big difference.</h2></div><p>A cleaner link goes a long way.<br />For the things you make, and the people you share them with.</p></div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, description, label, color }) => (
              <article key={title} className="feature-item">
                <div className={`feature-icon feature-icon-${color}`}><Icon className="size-6" aria-hidden="true" /></div>
                <p className="eyebrow">{label}</p>
                <h3>{title}</h3>
                <p className="feature-description">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="steps-section section-space" aria-labelledby="steps-title">
          <div className="landing-container">
            <div className="section-heading"><div><p className="eyebrow">FROM LONG TO LET&apos;S GO</p><h2 id="steps-title">One link. Three little steps.</h2></div><ArrowDownRight className="size-12 text-brand" aria-hidden="true" /></div>
            <ol className="steps-grid">
              <li><span className="step-number">01</span><Separator /><h3>Start with a destination.</h3><p>Your latest work. A new collection. Something worth sharing. It all starts with a URL.</p></li>
              <li><span className="step-number">02</span><Separator /><h3>Keep it short.</h3><p>Turn that long address into a clean, compact link that puts your message first.</p></li>
              <li><span className="step-number">03</span><Separator /><h3>Send it out into the world.</h3><p>Drop it in your bio, send it to a friend, or add it to your next campaign. Connection starts here.</p></li>
            </ol>
          </div>
        </section>

        <section id="faq" className="landing-container section-space faq-layout" aria-labelledby="faq-title">
          <div><p className="eyebrow">A FEW SHORT ANSWERS</p><h2 id="faq-title">Glad you asked.</h2><p className="mt-5 text-muted-foreground">The little things you might be wondering.</p></div>
          <Accordion defaultValue={['question-0']}>
            {questions.map(({ question, answer }, index) => (
              <AccordionItem key={question} value={`question-${index}`}>
                <AccordionTrigger className="py-5">{question}</AccordionTrigger>
                <AccordionContent className="pb-5"><p className="max-w-xl leading-7 text-muted-foreground">{answer}</p></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="closing-section" aria-labelledby="closing-title">
          <div className="landing-container closing-content"><div><p className="eyebrow">GO ON. PASS IT ALONG.</p><h2 id="closing-title">Your next big thing.<br />One short link away.</h2></div><SignUpButton mode="modal"><Button size="lg" className="h-12 px-6">Get started with Shortly <ArrowUpRight data-icon="inline-end" /></Button></SignUpButton></div>
        </section>
      </main>
      <footer className="landing-container landing-footer">
        <Link href="/" className="brand-link"><Link2 className="size-5" aria-hidden="true" /> Shortly<span className="text-brand">.</span></Link>
        <p>Short links. More possibilities.</p>
        <nav aria-label="Footer navigation" className="flex gap-6"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a></nav>
      </footer>
    </>
  )
}
