"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Check, Mail, MapPin, Send } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "Editorial",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        {/* Header Section */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-5 pt-8 pb-12 md:px-8 md:pt-10 md:pb-16">
            <div className="mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Home / Contact</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Get in Touch
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              Contact Our Team
            </h1>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Editorial Inquiries · Press · Partnerships · Tips
            </p>

            <p className="mt-5 max-w-2xl text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
              Have a story pitch, a confidential news tip, a partnership inquiry, or a technical formulation question? Reach the appropriate desk below.
            </p>
          </div>
        </section>

        {/* Content Section: Form & Contacts */}
        <section className="border-b border-border bg-background py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Contact Form */}
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  Send a Message
                </span>
                <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  Direct inquiry
                </h2>

                {submitted ? (
                  <div className="mt-8 border border-border bg-card p-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-medium text-foreground">
                      Message Received
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Thank you for contacting The Beauty Originals. Our team will review your message and reply promptly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ name: "", email: "", department: "Editorial", message: "" })
                      }}
                      className="mt-6 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-widest text-foreground hover:border-primary hover:text-primary"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                        >
                          Your Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                          placeholder="Elena Rostova"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                          placeholder="elena@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="department"
                        className="block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                      >
                        Department
                      </label>
                      <select
                        id="department"
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-foreground focus:outline-none"
                      >
                        <option value="Editorial">Editorial & Pitch Desk</option>
                        <option value="Partnerships">Commercial & Partnerships</option>
                        <option value="Press">Press & Media Relations</option>
                        <option value="Careers">Careers & Talent</option>
                        <option value="General">General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                        placeholder="Tell us about your inquiry, tip, or collaboration idea..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-xs font-medium uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Department Directory */}
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  Directory
                </span>
                <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  Direct desks
                </h2>

                <div className="mt-8 space-y-6">
                  <div className="border border-border bg-card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Editorial & Submissions
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      editorial@thebeautyoriginals.com
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      For story pitches, review copies, and confidential tips.
                    </p>
                  </div>

                  <div className="border border-border bg-card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Advertising & Partnerships
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      partnerships@thebeautyoriginals.com
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      For sponsorships, co-created content, and media kit inquiries.
                    </p>
                  </div>

                  <div className="border border-border bg-card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Press & Speaking
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      press@thebeautyoriginals.com
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      For media commentary, panel participation, and interview requests.
                    </p>
                  </div>

                  <div className="flex items-start gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0 text-primary" />
                    <span>Editorial bureaux in London, Paris, and New York.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
