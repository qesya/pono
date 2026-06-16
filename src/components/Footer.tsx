import { content } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-muted">
        {/* Marchio + tagline */}
        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-display text-lg text-pono-text tracking-tight">
            PONO
          </span>
          <span>{content.footer.tagline}</span>
        </div>

        {/* Link */}
        <nav aria-label="Footer navigation">
          <ul className="flex gap-6">
            <li>
              <a
                href="/privacy-policy"
                className="hover:text-brand transition-colors"
              >
                {content.footer.links.privacy}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${content.footer.contactEmail}`}
                className="hover:text-brand transition-colors"
              >
                {content.footer.links.contact}
              </a>
            </li>
          </ul>
        </nav>

        {/* Social + copyright */}
        <div className="flex flex-col items-center sm:items-end gap-2">
          <div className="flex gap-4">
            <a
              href={content.footer.social.linkedin}
              aria-label="LinkedIn"
              className="hover:text-brand transition-colors"
            >
              {/* LinkedIn icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href={content.footer.social.instagram}
              aria-label="Instagram"
              className="hover:text-brand transition-colors"
            >
              {/* Instagram icon */}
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
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
          <p>© {year} PONO. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
}
