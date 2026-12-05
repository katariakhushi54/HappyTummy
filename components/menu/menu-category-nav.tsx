import * as React from "react";
import { MenuCategory } from "@/types/menu";

interface MenuCategoryNavProps {
  categories: MenuCategory[];
}

export function MenuCategoryNav({ categories }: MenuCategoryNavProps) {
  return (
    <div className="sticky top-16 z-40 w-full bg-background-primary/95 backdrop-blur supports-[backdrop-filter]:bg-background-primary/60 border-b border-surface overflow-x-auto no-scrollbar">
      <div className="flex items-center px-4 py-4 space-x-6 min-w-max mx-auto max-w-[1440px] md:px-8 lg:px-16">
        {categories.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="text-sm font-bold uppercase tracking-widest text-text-secondary hover:text-accent-primary transition-colors whitespace-nowrap"
          >
            {category.name}
          </a>
        ))}
      </div>
    </div>
  );
}
