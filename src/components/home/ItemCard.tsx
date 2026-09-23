import { Clock, MapPin, ArrowRight } from "lucide-react";
import type { CampusItem } from "@/lib/items";

interface ItemCardProps {
  item: CampusItem;
  onView: (item: CampusItem) => void;
}

export function ItemCard({ item, onView }: ItemCardProps) {
  return (
    <div className="card-raised flex flex-col overflow-hidden bg-white">
      <div className={`h-36 w-full ${item.color} grid place-items-center overflow-hidden`}>
        {item.image ? (
          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        ) : (
          <div className="h-16 w-16 rounded-2xl border-2 border-ink bg-white/80 shadow-[3px_3px_0_0_var(--color-ink)]" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold text-ink">{item.name}</h3>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
              item.status === "Lend" ? "bg-sun/30 text-ink" : "bg-mint/40 text-ink"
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
            {item.location}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onView(item)}
          className="btn-secondary mt-4 w-full text-sm"
        >
          View Item
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
