import { X, Clock, MapPin, User, Tag } from "lucide-react";
import type { CampusItem } from "@/lib/items";

interface ItemDetailModalProps {
  item: CampusItem;
  onClose: () => void;
}

export function ItemDetailModal({ item, onClose }: ItemDetailModalProps) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${item.name}`}
    >
      <div
        className="card-raised w-full max-w-md overflow-hidden bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`relative h-40 ${item.color} grid place-items-center overflow-hidden`}>
          {item.image ? (
            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
          ) : (
            <div className="h-20 w-20 rounded-2xl border-2 border-ink bg-white/80 shadow-[3px_3px_0_0_var(--color-ink)]" />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg border-2 border-ink bg-white shadow-[2px_2px_0_0_var(--color-ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xl font-extrabold text-ink">{item.name}</h3>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                item.status === "Lend" ? "bg-sun/30 text-ink" : "bg-mint/40 text-ink"
              }`}
            >
              {item.status}
            </span>
          </div>

          <p className="mt-3 text-sm font-medium text-muted-foreground">
            {item.description}
          </p>

          <div className="mt-4 space-y-2 text-sm font-semibold text-ink">
            <p className="inline-flex w-full items-center gap-2">
              <Tag className="h-4 w-4" /> {item.category}
            </p>
            <p className="inline-flex w-full items-center gap-2">
              <Clock className="h-4 w-4" /> Available for {item.duration}
            </p>
            <p className="inline-flex w-full items-center gap-2">
              <MapPin className="h-4 w-4" /> {item.location}
            </p>
            <p className="inline-flex w-full items-center gap-2">
              <User className="h-4 w-4" /> Shared by {item.owner}
            </p>
          </div>

          <button type="button" onClick={onClose} className="btn-primary mt-5 w-full text-sm">
            Request to {item.status === "Lend" ? "Borrow" : "Use"}
          </button>
        </div>
      </div>
    </div>
  );
}
