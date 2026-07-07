import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Layers3,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { type FormEvent, useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const features = [
  {
    icon: Layers3,
    title: 'One operating layer',
    copy: 'Briefs, launches, approvals, and customer signals sit in the same calm workspace instead of scattered tabs.',
  },
  {
    icon: BarChart3,
    title: 'Readable momentum',
    copy: 'Track adoption, blocker age, and launch quality with reports designed for decisions, not dashboard theater.',
  },
  {
    icon: ShieldCheck,
    title: 'Governance by default',
    copy: 'Role-aware review paths, audit trails, and release notes keep teams fast without making compliance a side quest.',
  },
]

const testimonials = [
  {
    quote:
      'Northstar replaced three status rituals in our launch process. We now see risk before it becomes a meeting.',
    name: 'Mara Voss',
    role: 'VP Product, Kestrel Labs',
  },
  {
    quote:
      'The product team finally has a source of truth that executives can read without translation.',
    name: 'Theo Ramsey',
    role: 'COO, Rillworks',
  },
  {
    quote:
      'It feels rigorous without feeling heavy. That is rare for planning software.',
    name: 'Anika Bell',
    role: 'Head of Growth, Calder Health',
  },
]

function HomePage() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  async function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const encodedData = new URLSearchParams(
        Array.from(formData.entries()).map(([key, value]) => [key, String(value)]),
      )

      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodedData.toString(),
      })

      if (!response.ok) {
        throw new Error('Newsletter signup failed')
      }

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f3ea] text-[#22201c]">
      <section className="relative min-h-[92vh] px-5 py-6 sm:px-8 lg:px-12">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(247,243,234,0.96)_0%,rgba(247,243,234,0.72)_43%,rgba(34,32,28,0.16)_100%)]" />
        <div className="absolute right-0 top-0 h-full w-[47%] bg-[url('/placeholder.png')] bg-cover bg-center opacity-90 mix-blend-multiply max-lg:opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_26%,rgba(188,86,62,0.18),transparent_28%),linear-gradient(rgba(34,32,28,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(34,32,28,0.055)_1px,transparent_1px)] bg-[auto,48px_48px,48px_48px]" />

        <div className="relative z-10 mx-auto flex min-h-[calc(92vh-3rem)] max-w-7xl flex-col">
          <header className="flex items-center justify-between border-b border-[#22201c]/15 pb-5">
            <a href="/" className="text-lg font-semibold tracking-[0.22em]">
              NORTHSTAR
            </a>
            <nav className="hidden items-center gap-7 text-sm font-medium text-[#4f4a41] md:flex">
              <a href="#features" className="transition hover:text-[#bc563e]">
                Features
              </a>
              <a href="#customers" className="transition hover:text-[#bc563e]">
                Customers
              </a>
              <a href="#newsletter" className="transition hover:text-[#bc563e]">
                Updates
              </a>
            </nav>
            <a
              href="#cta"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#22201c] px-5 text-sm font-semibold text-[#f7f3ea] shadow-[0_16px_40px_rgba(34,32,28,0.16)] transition hover:-translate-y-0.5 hover:bg-[#bc563e] focus:outline-none focus:ring-2 focus:ring-[#bc563e] focus:ring-offset-2 focus:ring-offset-[#f7f3ea]"
            >
              Book demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </header>

          <div className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
            <div className="max-w-4xl">
              <div className="mb-6 inline-flex items-center gap-2 border border-[#22201c]/15 bg-[#f7f3ea]/80 px-4 py-2 text-sm font-semibold text-[#615a4f] backdrop-blur">
                <Sparkles className="h-4 w-4 text-[#bc563e]" aria-hidden="true" />
                Product command center for exacting teams
              </div>
              <h1 className="max-w-5xl text-[clamp(3rem,8vw,8.6rem)] font-black leading-[0.9] tracking-normal text-[#22201c]">
                Ship the work that matters.
              </h1>
              <p className="mt-7 max-w-2xl text-xl leading-8 text-[#4f4a41]">
                Northstar gives product leaders a crisp operating system for
                strategy, launches, customer feedback, and executive visibility.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#cta"
                  className="inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-full bg-[#bc563e] px-7 text-base font-bold text-white shadow-[0_20px_45px_rgba(188,86,62,0.24)] transition hover:-translate-y-0.5 hover:bg-[#a94936] focus:outline-none focus:ring-2 focus:ring-[#bc563e] focus:ring-offset-2 focus:ring-offset-[#f7f3ea]"
                >
                  Start with a guided demo
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="#features"
                  className="inline-flex h-[3.25rem] items-center justify-center border border-[#22201c]/20 bg-[#f7f3ea]/80 px-7 text-base font-bold text-[#22201c] backdrop-blur transition hover:border-[#bc563e] hover:text-[#bc563e] focus:outline-none focus:ring-2 focus:ring-[#bc563e] focus:ring-offset-2 focus:ring-offset-[#f7f3ea]"
                >
                  Explore features
                </a>
              </div>
            </div>

            <aside className="justify-self-end border border-[#22201c]/15 bg-[#f7f3ea]/85 p-5 shadow-[18px_18px_0_rgba(34,32,28,0.08)] backdrop-blur md:max-w-md">
              <div className="border-b border-[#22201c]/15 pb-5">
                <p className="text-sm font-bold uppercase tracking-[0.26em] text-[#bc563e]">
                  This week
                </p>
                <p className="mt-3 text-4xl font-black">47.2% less launch drag</p>
              </div>
              <div className="grid gap-4 pt-5">
                {['Security review unblocked', 'Beta feedback clustered', 'Exec narrative approved'].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-[#5f7f57]" aria-hidden="true" />
                      <span className="font-semibold text-[#36322c]">{item}</span>
                    </div>
                  ),
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.26em] text-[#bc563e]">
                Feature Highlights
              </p>
              <h2 className="mt-4 text-5xl font-black leading-tight">
                Built for teams that have outgrown status theater.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <article
                    key={feature.title}
                    className={`border border-[#22201c]/15 bg-white/60 p-7 shadow-[0_18px_45px_rgba(34,32,28,0.07)] ${
                      index === 0 ? 'md:row-span-2 md:flex md:flex-col md:justify-end' : ''
                    }`}
                  >
                    <Icon className="h-9 w-9 text-[#bc563e]" aria-hidden="true" />
                    <h3 className="mt-6 text-2xl font-black">{feature.title}</h3>
                    <p className="mt-3 text-base leading-7 text-[#5a544a]">{feature.copy}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="customers" className="bg-[#25231f] px-5 py-24 text-[#f7f3ea] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.26em] text-[#d98b73]">
                Testimonials
              </p>
              <h2 className="mt-4 max-w-3xl text-5xl font-black leading-tight">
                Product leaders use Northstar when the roadmap gets serious.
              </h2>
            </div>
            <div className="flex items-center gap-2 text-[#d8cfc0]">
              <Clock3 className="h-5 w-5 text-[#d98b73]" aria-hidden="true" />
              <span>Average team onboarding: 11 days</span>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="border border-white/14 bg-white/[0.06] p-7">
                <blockquote className="text-xl font-semibold leading-8">
                  "{testimonial.quote}"
                </blockquote>
                <figcaption className="mt-8 border-t border-white/14 pt-5">
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="mt-1 text-sm text-[#cbbfad]">{testimonial.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 border-y border-[#22201c]/15 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <h2 className="text-5xl font-black leading-tight">
            Give every launch a sharper plan and a calmer room.
          </h2>
          <div>
            <p className="text-lg leading-8 text-[#5a544a]">
              Bring the team's current planning process. We'll map it into Northstar
              and show the first three operating improvements.
            </p>
            <a
              href="mailto:sales@example.com"
              className="mt-7 inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-full bg-[#22201c] px-7 text-base font-bold text-[#f7f3ea] transition hover:-translate-y-0.5 hover:bg-[#bc563e] focus:outline-none focus:ring-2 focus:ring-[#bc563e] focus:ring-offset-2 focus:ring-offset-[#f7f3ea]"
            >
              Schedule the walkthrough
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <footer id="newsletter" className="bg-[#eee4d2] px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <div className="text-lg font-semibold tracking-[0.22em]">NORTHSTAR</div>
            <p className="mt-4 max-w-md leading-7 text-[#5a544a]">
              A monthly field note on product operations, launch quality, and useful executive visibility.
            </p>
          </div>
          <form
            name="newsletter"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleNewsletterSubmit}
            className="grid gap-3 sm:grid-cols-[1fr_auto]"
          >
            <input type="hidden" name="form-name" value="newsletter" />
            <p className="hidden">
              <label>
                Do not fill this out: <input name="bot-field" />
              </label>
            </p>
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8d806f]" aria-hidden="true" />
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder="product.lead@company.com"
                className="h-14 w-full border border-[#22201c]/15 bg-[#f7f3ea] pl-12 pr-4 text-base font-semibold text-[#22201c] outline-none transition placeholder:text-[#8d806f] focus:border-[#bc563e] focus:ring-2 focus:ring-[#bc563e]/25"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-14 items-center justify-center rounded-full bg-[#bc563e] px-7 font-bold text-white transition hover:bg-[#a94936] focus:outline-none focus:ring-2 focus:ring-[#bc563e] focus:ring-offset-2 focus:ring-offset-[#eee4d2]"
            >
              Subscribe
            </button>
            <div className="min-h-6 text-sm font-semibold sm:col-span-2">
              {status === 'success' && (
                <p className="text-[#476b41]">You are on the list.</p>
              )}
              {status === 'error' && (
                <p className="text-[#a94936]">Something went wrong. Please try again.</p>
              )}
            </div>
          </form>
        </div>
      </footer>
    </main>
  )
}
