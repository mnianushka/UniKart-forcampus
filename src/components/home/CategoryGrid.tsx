import {
  BookOpen,
  Cpu,
  Dumbbell,
  Wrench,
  Shirt,
  Backpack,
  type LucideIcon,
} from "lucide-react";

interface Category {
  name: string;
  icon: LucideIcon;
}

const categoryList: Category[] = [
  { name: "Books", icon: BookOpen },
  { name: "Electronics", icon: Cpu },
  { name: "Sports", icon: Dumbbell },
  { name: "Tools", icon: Wrench },
  { name: "Clothes", icon: Shirt },
  { name: "College Stuff", icon: Backpack },
];

interface CategoryGridProps {
  selected: string | null;
  onSelect: (category: string | null) => void;
}

export function CategoryGrid({ selected, onSelect }: CategoryGridProps) {
  return (
    <section className="section-padding mx-auto max-w-6xl py-8 sm:py-12">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold text-ink sm:text-2xl">Browse Categories</h2>
        {selected && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="rounded-lg border-2 border-ink bg-white px-3 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)]"
          >
            Clear filter
          </button>
        )}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
        {categoryList.map((category) => {
          const Icon = category.icon;
          const isActive = selected === category.name;
          return (
            <button
              key={category.name}
              type="button"
              onClick={() => onSelect(isActive ? null : category.name)}
              aria-pressed={isActive}
              className={`card-raised card-raised-hover group flex flex-col items-center justify-center gap-3 p-5 text-center ${
                isActive ? "bg-mint" : "bg-white"
              }`}
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-full text-ink transition-colors ${
                  isActive ? "bg-white" : "bg-mint/30 group-hover:bg-mint"
                }`}
              >
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <span className="text-sm font-bold text-ink sm:text-base">{category.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
