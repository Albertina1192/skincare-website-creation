'use client'

import { useState } from 'react'

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="text-xs tracking-[0.3em] text-accent uppercase">The Odette Letter</p>
      <h2 className="mt-3 font-serif text-4xl text-balance md:text-5xl">Early access to new collections</h2>
      <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
        Join for first look at new arrivals, styling notes and 10% off your first order.
      </p>
      {submitted ? (
        <p role="status" className="mt-8 font-serif text-2xl text-accent">
          Thank you — your welcome code is on its way.
        </p>
      ) : (
        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            placeholder="Your email address"
            className="flex-1 border border-input bg-background px-4 py-3 text-sm outline-none focus-visible:border-foreground"
          />
          <button
            type="submit"
            className="bg-primary px-7 py-3 text-xs tracking-[0.2em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            Subscribe
          </button>
        </form>
      )}
    </section>
  )
}
