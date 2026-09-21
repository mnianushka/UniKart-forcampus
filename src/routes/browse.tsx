import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { ItemCard } from "@/components/home/ItemCard";
import { ItemDetailModal } from "@/components/home/ItemDetailModal";
import { categories, type CampusItem } from "@/lib/items";
import { useAllItems } from "@/lib/listings";

export const Route = createFileRoute("/browse")({
  head: () => ({
    meta: [
      { title: "Browse Items — CampusLoop" },
      {
        name: "description",
        content:
          "Browse books, electronics, sports gear, tools, and more shared by students on your campus.",
      },
      { property: "og:title", content: "Browse Items — CampusLoop" },
      {
        property: "og:description",
        content:
          "Browse books, electronics, sports gear, tools, and more shared by students on your campus.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BrowsePage,
});

function BrowsePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<CampusItem | null>(null);
  const allItems = useAllItems();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesQuery = q === "" || item.name.toLowerCase().includes(q);
      const matchesCategory = category === null || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category, allItems]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="section-padding mx-auto w-full max-w-6xl flex-1 py-8 sm:py-12">
        <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">Browse Everything</h1>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          Everything listed by students on your campus.
        </p>

        <div className="card-raised mt-6 flex items-center gap-3 bg-white px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all items..."
            className="w-full bg-transparent text-base font-medium text-ink placeholder:text-muted-foreground focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory(null)}
            className={`rounded-full border-2 border-ink px-3 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)] ${
              category === null ? "bg-mint" : "bg-white"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(category === c ? null : c)}
              className={`rounded-full border-2 border-ink px-3 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)] ${
                category === c ? "bg-mint" : "bg-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="card-raised mt-6 bg-white p-6 text-center text-sm font-semibold text-muted-foreground">
            No items match right now. Try a different search or category.
          </p>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => (
              <ItemCard key={item.id} item={item} onView={setSelectedItem} />
            ))}
          </div>
        )}
      </main>
      <Footer />

      {selectedItem && (
        <ItemDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
}
