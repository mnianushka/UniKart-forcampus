import { Search, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";

interface QuickActionsProps {
  onListSomething: () => void;
}

export function QuickActions({ onListSomething }: QuickActionsProps) {
  return (
    <section className="section-padding mx-auto max-w-4xl py-8 sm:py-12">
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/browse"
          className="card-raised card-raised-hover flex items-center justify-between bg-white p-6"
        >
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Looking for something?</p>
            <p className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">Need Something?</p>
          </div>
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mint/40 text-ink">
            <Search className="h-6 w-6" />
          </div>
        </Link>

        <button
          type="button"
          onClick={onListSomething}
          className="card-raised card-raised-hover flex items-center justify-between bg-sun/30 p-6 text-left"
        >
          <div>
            <p className="text-sm font-semibold text-ink/70">Share with campus</p>
            <p className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">List Something</p>
          </div>
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink">
            <Plus className="h-6 w-6" />
          </div>
        </button>
      </div>
    </section>
  );
}
