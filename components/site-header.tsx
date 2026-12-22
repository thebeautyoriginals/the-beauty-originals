"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Search, X } from "lucide-react"
import { sections } from "@/lib/content"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full max-w-full overflow-x-clip">
      {/* A — Main Header: Completely White #FFFFFF */}
      <div className="w-full max-w-full border-b border-border md:border-b-0 bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <button
            type="button"
            className="flex shrink-0 items-center gap-2 text-[#111111] transition-opacity hover:opacity-75 md:w-40"
            aria-label="Search"
          >
            <Search className="h-[18px] w-[18px] text-[#111111]" strokeWidth={1.5} />
            <span className="hidden text-sm font-medium text-[#111111] md:inline">Search</span>
          </button>

          <Link href="/" className="flex flex-col items-center leading-none text-center">
            <span className="font-serif text-lg font-semibold tracking-tight sm:text-xl md:text-2xl text-[#111111]">
              The Beauty Originals
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.3em] text-[#111111]/70 sm:text-[10px] sm:tracking-[0.35em]">
              The Future of Beauty
            </span>
          </Link>

          <div className="flex shrink-0 items-center justify-end gap-3 md:w-40 md:gap-4">
            <Link
              href="/newsletter"
              className="hidden rounded-full bg-[#800020] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#FFFFFF] transition-opacity hover:opacity-90 lg:inline-block"
            >
              Subscribe
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="text-[#111111] transition-opacity hover:opacity-75"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? (
                <X className="h-5 w-5 text-[#111111]" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5 text-[#111111]" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* C — Navigation Bar: Deep Black #111111 across all screen sizes */}
      <nav className="w-full max-w-full bg-[#111111] overflow-x-auto scrollbar-none">
        <ul className="mx-auto flex max-w-7xl items-center justify-start md:justify-center gap-6 md:gap-8 px-5 md:px-8 py-3 text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap min-w-max md:min-w-0">
          {sections.map((s) => {
            const isActive = pathname === `/sections/${s.id}`
            return (
              <li key={s.id}>
                <Link
                  href={`/sections/${s.id}`}
                  className={`inline-block border-b-2 py-0.5 transition-colors ${
                    isActive
                      ? "border-[#800020] text-[#FFFFFF] font-semibold"
                      : "border-transparent text-[#FFFFFF] hover:border-[#800020]"
                  }`}
                >
                  {s.title}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Full Dropdown / Expanded Navigation Area: Deep Black #111111 with zero white behind or below */}
      {open && (
        <div className="border-t border-[#222222] bg-[#111111] min-h-[calc(100vh-68px)] w-full">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {sections.map((s) => {
              const isActive = pathname === `/sections/${s.id}`
              return (
                <li key={s.id}>
                  <Link
                    href={`/sections/${s.id}`}
                    onClick={() => setOpen(false)}
                    className={`block border-b border-[#222222] py-4 text-sm uppercase tracking-[0.18em] transition-colors last:border-0 ${
                      isActive
                        ? "border-l-2 border-l-[#800020] pl-3 font-semibold text-[#FFFFFF]"
                        : "text-[#FFFFFF] hover:text-[#FFFFFF]/80"
                    }`}
                  >
                    {s.title}
                  </Link>
                </li>
              )
            })}
            <li className="pt-6 pb-4">
              <Link
                href="/newsletter"
                onClick={() => setOpen(false)}
                className="inline-block rounded-full bg-[#800020] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FFFFFF] transition-opacity hover:opacity-90"
              >
                Subscribe
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

