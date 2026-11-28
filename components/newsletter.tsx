'use client'

import { useState } from 'react'

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
      <h2 className="text-balance font-serif text-4xl tracking-tight md:text-5xl">Get 15% off your first ritual</h2>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        Join our list for skin tips, early access to new launches, and a welcome gift.
      </p>
      {submitted ? (
        <p role="status" className="mt-8 font-medium text-primary">
          Thank you — check your inbox for your code.
        </p>
      ) : (
        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
        >
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="h-12 flex-1 rounded-full border border-input bg-background px-5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="submit"
            className="h-12 rounded-full bg-accent px-7 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Subscribe
          </button>
        </form>
      )}
    </section>
  )
}
