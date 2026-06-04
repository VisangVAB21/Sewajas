import { Header } from "@/components/landing/Header"
import { Hero } from "@/components/landing/Hero"
import { Features } from "@/components/landing/Features"
import { Steps } from "@/components/landing/Steps"
import { Collection } from "@/components/landing/Collection"
import { Promo } from "@/components/landing/Promo"
import { Pricing } from "@/components/landing/Pricing"
import { Testimonials } from "@/components/landing/Testimonials"
import { Faq } from "@/components/landing/Faq"
import { Footer } from "@/components/landing/Footer"

// 🔥 FIX DI SINI
import { FloatingWhatsApp, StickyMobileCTA } from "@/components/landing/WhatsAppButton"

function App() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <Hero />
      <Features />
      <Steps />
      <Collection />
      <Promo />
      <Pricing />
      <Testimonials />
      <Faq />

      <Footer />

      <FloatingWhatsApp />
      <StickyMobileCTA />
    </main>
  )
}

export default App