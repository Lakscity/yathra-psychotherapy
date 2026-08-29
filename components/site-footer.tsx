import { PsychologyTodayBadge } from "@/components/psychology-today-badge";
import { TreeMark } from "@/components/tree-mark";
import { SITE } from "@/lib/seo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-taupe/30 mt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-md flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <div className="flex items-center gap-2">
              <TreeMark className="h-6 w-6 text-sage" />
              <span className="font-serif text-lg">Yathra Psychotherapy</span>
            </div>
            <PsychologyTodayBadge className="shrink-0" />
          </div>
          <p className="text-sm text-charcoal/70">
            Virtual psychotherapy across Ontario. Culturally responsive,
            trauma-informed, anti-oppressive practice.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-charcoal/70">
          <p>
            <span className="font-medium text-charcoal">Vaveena Somaskantharajah</span>
            <br />
            Registered Psychotherapist (Qualifying), CRPO Ontario
          </p>
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener"
            className="text-terracotta hover:underline"
          >
            Book on Jane →
          </a>
        </div>
      </div>

      <div className="border-t border-taupe/30">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-charcoal/60 md:flex-row md:justify-between">
          <p>© {year} Yathra Psychotherapy. All rights reserved.</p>
          <p>Yathra · யாத்ரா · A journey.</p>
        </div>
      </div>
    </footer>
  );
}
