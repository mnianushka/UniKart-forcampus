import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Trophy,
  Package,
  Clock,
  Star,
  MapPin,
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
} from "lucide-react";

import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { useUserListings } from "@/lib/listings";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — UniKart" },
      {
        name: "description",
        content: "Your UniKart profile: campus score, sharing activity, and the items you've listed.",
      },
      { property: "og:title", content: "Profile — UniKart" },
      {
        property: "og:description",
        content: "Your UniKart profile: campus score, sharing activity, and the items you've listed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const mine = useUserListings();

  const borrowed = [
    { name: "Scientific Calculator", from: "Priya S.", when: "Returned · last week" },
    { name: "HDMI Cable", from: "Dev P.", when: "Returned · 2 weeks ago" },
    { name: "Badminton Racket", from: "Arjun T.", when: "Borrowed · due in 2 days" },
  ];

  const lent = [
    { name: "Lab Coat", to: "Rahul M.", when: "Returned · last month" },
    { name: "Screwdriver Set", to: "Meera J.", when: "Out now · back on Friday" },
  ];

  const listedPoints = mine.length * 10;
  const lendPoints = lent.length * 10;
  const returnPoints = borrowed.filter((b) => b.when.startsWith("Returned")).length * 5;
  const ratingPoints = 30;
  const welcomePoints = 60;
  const score = welcomePoints + listedPoints + lendPoints + returnPoints + ratingPoints;

  const pointRows = [
    { label: "Welcome bonus", value: welcomePoints, icon: Trophy },
    { label: "Items you listed", value: listedPoints, icon: Plus },
    { label: "Things you lent out", value: lendPoints, icon: ArrowUpRight },
    { label: "Returned on time", value: returnPoints, icon: Clock },
    { label: "Good ratings received", value: ratingPoints, icon: Star },
  ];

  const stats = [
    { label: "Items listed", value: String(mine.length), icon: Package },
    { label: "Times borrowed", value: String(borrowed.length), icon: ArrowDownLeft },
    { label: "Times lent", value: String(lent.length), icon: ArrowUpRight },
    { label: "Average rating", value: "4.8", icon: Star },
  ];


  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="section-padding mx-auto w-full max-w-4xl flex-1 py-8 sm:py-12">
        <div className="card-raised bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full border-2 border-ink bg-mint text-xl font-extrabold text-ink shadow-[3px_3px_0_0_var(--color-ink)]">
              A
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-ink">Anushka</h1>
              <p className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Hostel B, Main Campus
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border-2 border-ink bg-cream p-5 text-center shadow-[3px_3px_0_0_var(--color-ink)]">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sun/30 text-ink">
              <Trophy className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-bold text-ink">Your Campus Score</p>
            <p className="text-4xl font-extrabold text-ink">{score} points</p>
            <span className="mt-2 inline-block rounded-full bg-mint/40 px-3 py-1 text-sm font-bold text-ink">
              Trusted Sharer
            </span>
          </div>

          <div className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-4">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-xl border-2 border-ink bg-white p-4 text-center shadow-[3px_3px_0_0_var(--color-ink)]"
                >
                  <Icon className="mx-auto h-5 w-5 text-ink" />
                  <p className="mt-2 text-xl font-extrabold text-ink">{s.value}</p>
                  <p className="text-xs font-semibold text-muted-foreground">{s.label}</p>
                </div>
              );
            })}
          </div>

          <h2 className="mt-8 text-lg font-extrabold text-ink">Activity summary</h2>

          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border-2 border-ink bg-white p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
              <p className="flex items-center gap-2 text-sm font-extrabold text-ink">
                <Package className="h-4 w-4" /> Items you listed
              </p>
              <ul className="mt-3 space-y-2">
                {mine.length === 0 && (
                  <li className="text-sm font-medium text-muted-foreground">
                    You haven't listed anything yet.
                  </li>
                )}
                {mine.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-lg bg-cream px-3 py-2"
                  >
                    <span className="text-sm font-bold text-ink">{item.name}</span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {item.status} · {item.duration}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-ink bg-white p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
              <p className="flex items-center gap-2 text-sm font-extrabold text-ink">
                <Trophy className="h-4 w-4" /> Campus Score points earned
              </p>
              <ul className="mt-3 space-y-2">
                {pointRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <li
                      key={row.label}
                      className="flex items-center justify-between gap-3 rounded-lg bg-cream px-3 py-2"
                    >
                      <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <Icon className="h-4 w-4" />
                        {row.label}
                      </span>
                      <span className="text-sm font-extrabold text-ink">+{row.value}</span>
                    </li>
                  );
                })}
                <li className="flex items-center justify-between gap-3 rounded-lg bg-mint/40 px-3 py-2">
                  <span className="text-sm font-extrabold text-ink">Total</span>
                  <span className="text-sm font-extrabold text-ink">{score} points</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border-2 border-ink bg-white p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
              <p className="flex items-center gap-2 text-sm font-extrabold text-ink">
                <ArrowDownLeft className="h-4 w-4" /> Borrowing history
              </p>
              <ul className="mt-3 space-y-2">
                {borrowed.map((b) => (
                  <li key={b.name} className="rounded-lg bg-cream px-3 py-2">
                    <p className="text-sm font-bold text-ink">{b.name}</p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      From {b.from} · {b.when}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-ink bg-white p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
              <p className="flex items-center gap-2 text-sm font-extrabold text-ink">
                <ArrowUpRight className="h-4 w-4" /> Lending history
              </p>
              <ul className="mt-3 space-y-2">
                {lent.map((l) => (
                  <li key={l.name} className="rounded-lg bg-cream px-3 py-2">
                    <p className="text-sm font-bold text-ink">{l.name}</p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      To {l.to} · {l.when}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/my-stuff" className="btn-primary text-sm">
              View my listings
            </Link>
            <Link to="/browse" className="btn-secondary text-sm">
              Browse campus items
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
