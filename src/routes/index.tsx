import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { Header } from "@/components/home/Header";
import { SearchHero } from "@/components/home/SearchHero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { NearbyItems } from "@/components/home/NearbyItems";
import { CampusScore } from "@/components/home/CampusScore";
import { QuickActions } from "@/components/home/QuickActions";
import { Footer } from "@/components/home/Footer";
import { ItemDetailModal } from "@/components/home/ItemDetailModal";
import { ListItemModal } from "@/components/home/ListItemModal";
import { type CampusItem } from "@/lib/items";
import { useAllItems } from "@/lib/listings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusLoop — Borrow, Lend & Share on Campus" },
      {
        name: "description",
        content:
          "CampusLoop helps university and hostel students lend, borrow, and share everyday items with people nearby.",
      },
      {
        property: "og:title",
        content: "CampusLoop — Borrow, Lend & Share on Campus",
      },
      {
        property: "og:description",
        content:
          "CampusLoop helps university and hostel students lend, borrow, and share everyday items with people nearby.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<CampusItem | null>(null);
  const [listOpen, setListOpen] = useState(false);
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
      <Header onListSomething={() => setListOpen(true)} />
      <main className="flex-1">
        <SearchHero query={query} onQueryChange={setQuery} />
        <CategoryGrid selected={category} onSelect={setCategory} />
        <NearbyItems items={filtered} onView={setSelectedItem} />
        <CampusScore />
        <QuickActions onListSomething={() => setListOpen(true)} />
      </main>
      <Footer />

      {selectedItem && (
        <ItemDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
      {listOpen && <ListItemModal onClose={() => setListOpen(false)} />}
    </div>
  );
}
