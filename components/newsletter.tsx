"use client"

import { useState } from "react"
import { Check } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section id="newsletter" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-24">
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary-foreground/70">
          The Beauty Originals Newsletter
        </span>
        <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-tight tracking-tight md:text-5xl">
          Your weekly dose of original beauty
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-primary-foreground/80">
          Join founders, investors, and industry leaders reading our essential
          weekly dispatch on the people, ideas, and businesses shaping what
          comes next.
        </p>

        {submitted ? (
          <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 border border-primary-foreground/30 px-6 py-4">
            <Check className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-sm">You&apos;re on the list. Welcome to The Brief.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="min-w-0 flex-1 border border-primary-foreground/30 bg-transparent px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground focus:outline-none"
            />
            <button
              type="submit"
              className="bg-background px-6 py-3 text-xs font-medium uppercase tracking-widest text-foreground transition-opacity hover:opacity-90"
            >
              Subscribe
            </button>
          </form>
        )}
        <p className="mt-4 text-xs text-primary-foreground/60">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
