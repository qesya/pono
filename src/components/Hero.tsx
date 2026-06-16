import { content } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 py-20 text-center overflow-hidden">
      {/* Sfondo decorativo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, #DCFCE7 0%, #E0F2FE 50%, transparent 80%)",
        }}
      />

      {/* Badge */}
      <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-light px-4 py-1.5 text-sm font-medium text-brand-dark tracking-wide mb-8">
        <span className="h-1.5 w-1.5 rounded-full bg-brand inline-block" />
        {content.hero.badge}
      </span>

      {/* Headline */}
      <h1 className="animate-fade-up animation-delay-100 font-display max-w-3xl text-4xl sm:text-5xl md:text-6xl leading-tight text-pono-text">
        {content.hero.headline.split("\n").map((line, i) => (
          <span key={i} className={i === 1 ? "text-brand" : undefined}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </h1>

      {/* Sottotitolo */}
      <p className="animate-fade-up animation-delay-200 mt-6 max-w-2xl text-lg text-muted leading-relaxed">
        {content.hero.subheadline}
      </p>

      {/* Freccia CTA */}
      <a
        href="#iscriviti"
        className="animate-fade-up animation-delay-300 mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-brand-dark hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {content.hero.cta}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </a>

      {/* Scroll hint */}
      <div className="animate-fade-up animation-delay-400 absolute bottom-8 flex flex-col items-center gap-2 text-xs text-muted">
        <span>{content.hero.scrollHint}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="animate-bounce"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}
