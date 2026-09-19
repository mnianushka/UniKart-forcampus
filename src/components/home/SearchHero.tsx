import { Search, MapPin } from "lucide-react";

interface SearchHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export function SearchHero({ query, onQueryChange }: SearchHeroProps) {
  return (
    <section className="section-padding mx-auto max-w-4xl pt-10 pb-6 text-center sm:pt-16 sm:pb-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
        What do you need today?
      </h1>

      <div className="mt-6 sm:mt-8">
        <div className="card-raised card-raised-hover mx-auto flex max-w-2xl items-center gap-3 bg-white px-4 py-3 sm:px-6 sm:py-4">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground sm:h-6 sm:w-6" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search for books, calculators, chargers..."
            className="w-full bg-transparent text-base font-medium text-ink placeholder:text-muted-foreground focus:outline-none sm:text-lg"
          />
        </div>
      </div>

      <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-mint/40 px-3 py-1 text-sm font-medium text-ink">
        <MapPin className="h-4 w-4" />
        Available on your campus
      </p>
    </section>
  );
}
