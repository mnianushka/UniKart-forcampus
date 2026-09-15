import { RefreshCw } from "lucide-react";

export function Footer() {
  return (
    <footer className="section-padding border-t-2 border-ink bg-cream py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-ink">
          <RefreshCw className="h-5 w-5" strokeWidth={2.5} />
          <span className="font-extrabold">CampusLoop</span>
        </div>
        <p className="text-sm font-medium text-muted-foreground">
          Made for students, by students.
        </p>
      </div>
    </footer>
  );
}
