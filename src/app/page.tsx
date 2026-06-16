import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";
import HowItWorks from "@/components/HowItWorks";
import EmailCapture from "@/components/EmailCapture";
import Footer from "@/components/Footer";
import { content } from "@/lib/content";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        {/* 1 — Hero (include CTA sopra la piega) */}
        <Hero />

        {/* 2 — Value Propositions per le 3 categorie */}
        <ValueProps />

        {/* 3 — Come funziona */}
        <HowItWorks />

        {/* 4 — Form raccolta email (sezione dedicata) */}
        <section
          id="iscriviti"
          className="px-6 py-20 bg-surface border-t border-border scroll-mt-8"
          aria-labelledby="email-section-title"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="email-section-title"
              className="font-display text-3xl sm:text-4xl text-pono-text mb-3"
            >
              {content.emailCapture.title}
            </h2>
            <p className="text-muted mb-10 text-lg">
              {content.emailCapture.subtitle}
            </p>
            <EmailCapture />
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
