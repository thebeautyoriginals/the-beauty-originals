import Link from "next/link"
import { sections } from "@/lib/content"

type FooterLink = {
  label: string
  href: string
  isExternal?: boolean
}

type FooterGroup = {
  title: string
  links: FooterLink[]
}

export function SiteFooter() {
  const footerGroups: FooterGroup[] = [
    {
      title: "Sections",
      links: sections.map((s) => ({
        label: s.title,
        href: `/sections/${s.id}`,
      })),
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Editorial Team", href: "/editorial-team" },
        { label: "Contribute", href: "/contribute" },
        { label: "Advertise", href: "/advertise" },
        { label: "Careers", href: "/careers" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Newsletter", href: "/newsletter" },
        {
          label: "Instagram",
          href: "https://instagram.com",
          isExternal: true,
        },
        {
          label: "LinkedIn",
          href: "https://linkedin.com",
          isExternal: true,
        },
        {
          label: "X / Twitter",
          href: "https://x.com",
          isExternal: true,
        },
        { label: "Contact", href: "/contact" },
      ],
    },
  ]

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-block">
              <p className="font-serif text-xl font-semibold tracking-tight text-foreground">
                The Beauty Originals
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                The Future of Beauty
              </p>
            </Link>
            <p className="mt-5 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              A global media brand exploring the people, ideas, and businesses
              shaping the future of the beauty industry.
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-foreground">
                {group.title}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.isExternal ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} The Beauty Originals. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-primary">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-primary">
              Terms
            </Link>
            <Link href="/cookies" className="transition-colors hover:text-primary">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
