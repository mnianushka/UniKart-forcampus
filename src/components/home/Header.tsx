import { Link } from "@tanstack/react-router";
import { Menu, X, Plus, RefreshCw } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Browse", to: "/browse" },
  { label: "My Stuff", to: "/my-stuff" },
  { label: "Profile", to: "/profile" },
] as const;

interface HeaderProps {
  onListSomething?: () => void;
}

export function Header({ onListSomething }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const listButton = (
    <>
      <Plus className="h-4 w-4" />
      List Something
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-mint">
      <div className="section-padding mx-auto flex h-16 max-w-6xl items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-ink">
          <div className="grid h-9 w-9 place-items-center rounded-xl border-2 border-ink bg-white shadow-[3px_3px_0_0_var(--color-ink)]">
            <RefreshCw className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-extrabold tracking-tight sm:text-xl">CampusLoop</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                activeProps={{ className: "bg-white/60" }}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-white/40"
              >
                {item.label}
              </Link>
            ) : (
              <span
                key={item.label}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-ink/50"
              >
                {item.label}
              </span>
            )
          )}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onListSomething}
            className="btn-primary hidden text-sm sm:inline-flex"
          >
            {listButton}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-lg border-2 border-ink bg-white shadow-[3px_3px_0_0_var(--color-ink)] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t-2 border-ink bg-mint md:hidden">
          <nav className="section-padding mx-auto max-w-6xl space-y-1 py-3">
            {navItems.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-4 py-3 text-base font-semibold text-ink hover:bg-white/40"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  key={item.label}
                  className="block rounded-lg px-4 py-3 text-base font-semibold text-ink/50"
                >
                  {item.label}
                </span>
              )
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onListSomething?.();
              }}
              className="btn-primary mt-3 w-full text-sm"
            >
              {listButton}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
