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

const categories: Category[] = [
  { name: "Books", icon: BookOpen },
  { name: "Electronics", icon: Cpu },
  { name: "Sports", icon: Dumbbell },
  { name: "Tools", icon: Wrench },
  { name: "Clothes", icon: Shirt },
  { name: "College Stuff", icon: Backpack },
];

export function CategoryGrid() {
  return (
    <section className="section-padding mx-auto max-w-6xl py-8 sm:py-12">
      <h2 className="text-xl font-extrabold text-ink sm:text-2xl">Browse Categories</h2>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <a
              key={category.name}
              href="#"
              className="card-raised card-raised-hover group flex flex-col items-center justify-center gap-3 bg-white p-5 text-center"
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-mint/30 text-ink transition-colors group-hover:bg-mint">
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <span className="text-sm font-bold text-ink sm:text-base">{category.name}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
