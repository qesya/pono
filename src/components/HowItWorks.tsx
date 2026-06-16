import { content } from "@/lib/content";

export default function HowItWorks() {
  const { steps } = content.howItWorks;

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Titolo */}
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl sm:text-4xl text-pono-text">
            {content.howItWorks.title}
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`animate-fade-up animation-delay-${(i + 1) * 100} flex flex-col gap-4`}
            >
              {/* Numero */}
              <span className="font-display text-5xl text-brand-light select-none">
                {step.number}
              </span>

              {/* Separatore */}
              <div className="h-px w-12 bg-brand" />

              {/* Contenuto */}
              <h3 className="font-display text-xl text-pono-text">
                {step.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
