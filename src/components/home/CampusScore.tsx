import { Trophy, Plus, Clock, Star } from "lucide-react";

const scoreActions = [
  { label: "Lend something", points: 10, icon: Plus },
  { label: "Return on time", points: 5, icon: Clock },
  { label: "Get a good rating", points: 5, icon: Star },
];

export function CampusScore() {
  return (
    <section className="section-padding mx-auto max-w-6xl py-8 sm:py-12">
      <div className="card-raised mx-auto max-w-2xl bg-white p-6 text-center sm:p-8">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sun/30 text-ink">
          <Trophy className="h-7 w-7" strokeWidth={2} />
        </div>
        <h2 className="mt-4 text-xl font-extrabold text-ink sm:text-2xl">Your Campus Score</h2>
        <p className="mt-1 text-4xl font-extrabold text-ink sm:text-5xl">120 points</p>
        <span className="mt-2 inline-block rounded-full bg-mint/40 px-3 py-1 text-sm font-bold text-ink">
          Trusted Sharer
        </span>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {scoreActions.map((action) => {
            const Icon = action.icon;
            return (
              <div
                key={action.label}
                className="flex items-center gap-2 rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm font-semibold text-ink shadow-[3px_3px_0_0_var(--color-ink)]"
              >
                <Icon className="h-4 w-4" />
                <span>+{action.points}</span>
                <span className="text-muted-foreground">{action.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
