import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsappFloat } from "@/components/whatsapp-float"
import { Hero, TrustSection, ServicesSection, CtaSection } from "@/components/home-sections"
import { Faq } from "@/components/faq"
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "@/lib/site"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: "Turkish",
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="pb-20 sm:pb-0">
        <Hero />
        <TrustSection />
        <ServicesSection />
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Sıkça Sorulan Sorular
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">
                Merak ettiğiniz her şey burada. Aradığınızı bulamazsanız bize WhatsApp&apos;tan yazın.
              </p>
            </div>
            <div className="mt-12">
              <Faq />
            </div>
          </div>
        </section>
        <CtaSection />
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </>
  )
}
