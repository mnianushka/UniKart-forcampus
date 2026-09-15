import { Clock, MapPin, ArrowRight } from "lucide-react";

interface Item {
  name: string;
  status: "Borrow" | "Lend";
  duration: string;
  distance: string;
  color: string;
}

const items: Item[] = [
  { name: "Scientific Calculator", status: "Borrow", duration: "2 weeks", distance: "120 m", color: "bg-sky-100" },
  { name: "Lab Coat", status: "Lend", duration: "1 week", distance: "80 m", color: "bg-rose-100" },
  { name: "Arduino Kit", status: "Borrow", duration: "3 days", distance: "250 m", color: "bg-amber-100" },
  { name: "HDMI Cable", status: "Borrow", duration: "1 day", distance: "45 m", color: "bg-emerald-100" },
];

export function NearbyItems() {
  return (
    <section className="section-padding mx-auto max-w-6xl py-8 sm:py-12">
      <h2 className="text-xl font-extrabold text-ink sm:text-2xl">Available Around You</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.name}
            className="card-raised flex flex-col overflow-hidden bg-white"
          >
            {/* Placeholder image block */}
            <div className={`h-36 w-full ${item.color} grid place-items-center`}>
              <div className="h-16 w-16 rounded-2xl border-2 border-ink bg-white/80 shadow-[3px_3px_0_0_var(--color-ink)]" />
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-ink">{item.name}</h3>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
                    item.status === "Lend"
                      ? "bg-sun/30 text-ink"
                      : "bg-mint/40 text-ink"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {item.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {item.distance}
                </span>
              </div>

              <a
                href="#"
                className="btn-secondary mt-4 w-full text-sm"
              >
                View
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
