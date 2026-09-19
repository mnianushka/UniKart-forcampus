import type { CampusItem } from "@/lib/items";
import { ItemCard } from "./ItemCard";

interface NearbyItemsProps {
  items?: CampusItem[];
  onView: (item: CampusItem) => void;
}

export function NearbyItems({ items = [], onView }: NearbyItemsProps) {
  return (
    <section className="section-padding mx-auto max-w-6xl py-8 sm:py-12">
      <h2 className="text-xl font-extrabold text-ink sm:text-2xl">Available Around You</h2>
      {items.length === 0 ? (
        <p className="card-raised mt-5 bg-white p-6 text-center text-sm font-semibold text-muted-foreground">
          No items match right now. Try a different search or category.
        </p>
      ) : (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} onView={onView} />
          ))}
        </div>
      )}
    </section>
  );
}
