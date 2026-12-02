import React, { Suspense, lazy, useState } from "react"
import { Navigation } from "./components/Navigation"
import { HeroSection } from "./components/HeroSection"

const EditorialPortfolioBoard = lazy(() =>
  import("./components/EditorialPortfolioBoard").then((m) => ({
    default: m.EditorialPortfolioBoard,
  }))
)
const CvModal = lazy(() =>
  import("./components/CvModal").then((m) => ({ default: m.CvModal }))
)
const ContactModal = lazy(() =>
  import("./components/ContactModal").then((m) => ({ default: m.ContactModal }))
)

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false)
  const [contactModalOpen, setContactModalOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-[#F9EAE6] text-[#211D1D] selection:bg-[#CB7885] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Editorial Navigation */}
      <Navigation
        onOpenCvModal={() => setCvModalOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      <main>
        {/* SECTION 1: Full-Width Hero / Portfolio Cover with Botanical Bloom & Butterfly */}
        <HeroSection
          onOpenCvModal={() => setCvModalOpen(true)}
          onOpenContactModal={() => setContactModalOpen(true)}
        />

        {/* SECTIONS 2–8: Editorial Portfolio Board (Lazy-loaded for fast initial paint) */}
        <Suspense fallback={<div className="min-h-screen bg-[#F9EAE6]" />}>
          <EditorialPortfolioBoard
            onOpenCvModal={() => setCvModalOpen(true)}
            onOpenContactModal={() => setContactModalOpen(true)}
          />
        </Suspense>
      </main>

      {/* Interactive Modals */}
      <Suspense fallback={null}>
        {cvModalOpen && (
          <CvModal
            isOpen={cvModalOpen}
            onClose={() => setCvModalOpen(false)}
          />
        )}

        {contactModalOpen && (
          <ContactModal
            isOpen={contactModalOpen}
            onClose={() => setContactModalOpen(false)}
          />
        )}
      </Suspense>
    </div>
  )
}
