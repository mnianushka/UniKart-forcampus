import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/home/Header";
import { SearchHero } from "@/components/home/SearchHero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { NearbyItems } from "@/components/home/NearbyItems";
import { CampusScore } from "@/components/home/CampusScore";
import { QuickActions } from "@/components/home/QuickActions";
import { Footer } from "@/components/home/Footer";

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
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <SearchHero />
        <CategoryGrid />
        <NearbyItems />
        <CampusScore />
        <QuickActions />
      </main>
      <Footer />
    </div>
  );
}
