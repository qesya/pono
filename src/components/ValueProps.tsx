import { content } from "@/lib/content";

export default function ValueProps() {
  const { items } = content.valueProps;

  return (
    <section className="px-6 py-20 bg-surface">
      <div className="mx-auto max-w-6xl">
        {/* Titolo sezione */}
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl sm:text-4xl text-pono-text">
            {content.valueProps.title}
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {items.map((item, i) => (
            <article
              key={item.id}
              className={`animate-fade-up animation-delay-${(i + 1) * 100} flex flex-col gap-4 rounded-2xl border border-border bg-bg p-8 transition-shadow hover:shadow-md`}
            >
              {/* Icona */}
              <span
                className="text-3xl"
                role="img"
                aria-label={item.title}
              >
                {item.icon}
              </span>

              {/* Tag categoria */}
              <span className="text-xs font-medium uppercase tracking-widest text-brand">
                {item.tag}
              </span>

              {/* Titolo */}
              <h3 className="font-display text-xl text-pono-text">
                {item.title}
              </h3>

              {/* Descrizione */}
              <p className="text-muted leading-relaxed text-sm">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
