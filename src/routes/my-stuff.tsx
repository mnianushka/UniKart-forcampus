import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { ItemCard } from "@/components/home/ItemCard";
import { ItemDetailModal } from "@/components/home/ItemDetailModal";
import { ListItemModal } from "@/components/home/ListItemModal";
import { removeListing, useUserListings } from "@/lib/listings";
import type { CampusItem } from "@/lib/items";

export const Route = createFileRoute("/my-stuff")({
  head: () => ({
    meta: [
      { title: "My Stuff — CampusLoop" },
      {
        name: "description",
        content: "Everything you've listed on CampusLoop, ready to lend or share with students nearby.",
      },
      { property: "og:title", content: "My Stuff — CampusLoop" },
      {
        property: "og:description",
        content: "Everything you've listed on CampusLoop, ready to lend or share with students nearby.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyStuffPage,
});

function MyStuffPage() {
  const mine = useUserListings();
  const [selectedItem, setSelectedItem] = useState<CampusItem | null>(null);
  const [listOpen, setListOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header onListSomething={() => setListOpen(true)} />
      <main className="section-padding mx-auto w-full max-w-6xl flex-1 py-8 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">My Stuff</h1>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              {mine.length === 0
                ? "You haven't listed anything yet."
                : `${mine.length} item${mine.length === 1 ? "" : "s"} you're sharing with campus.`}
            </p>
          </div>
          <button type="button" onClick={() => setListOpen(true)} className="btn-primary text-sm">
            <Plus className="h-4 w-4" />
            List Something
          </button>
        </div>

        {mine.length === 0 ? (
          <p className="card-raised mt-6 bg-white p-8 text-center text-sm font-semibold text-muted-foreground">
            Your listings will show up here — and stay here even after you refresh.
          </p>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mine.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <ItemCard item={item} onView={setSelectedItem} />
                <button
                  type="button"
                  onClick={() => removeListing(item.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-ink bg-white px-3 py-2 text-xs font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove listing
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />

      {selectedItem && (
        <ItemDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
      {listOpen && <ListItemModal onClose={() => setListOpen(false)} />}
    </div>
  );
}
