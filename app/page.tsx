import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { SectionDirectory } from "@/components/section-directory"
import { TboSelects } from "@/components/tbo-selects"
import { Newsletter } from "@/components/newsletter"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <SectionDirectory />
        <TboSelects />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  )
}
