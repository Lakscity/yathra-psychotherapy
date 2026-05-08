import Link from "next/link";
import { TreeMark } from "@/components/tree-mark";
import { SITE } from "@/lib/seo";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Book & Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-charcoal"
          aria-label="Yathra Psychotherapy — home"
        >
          <TreeMark className="h-7 w-7 text-sage" />
          <span className="font-serif text-xl tracking-wide">Yathra</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-charcoal/80">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-charcoal"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={SITE.bookingUrl}
          target="_blank"
          rel="noopener"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-terracotta/90"
        >
          Book a session
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  );
}
