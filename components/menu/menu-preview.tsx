import * as React from "react";
import Link from "next/link";
import { Container } from "../layout/container";
import { Section } from "../layout/section";
import { getVisibleCategories } from "@/lib/menu/selectors";

export function MenuPreview() {
  const categories = getVisibleCategories();

  return (
    <Section className="bg-background-secondary border-t border-surface">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
            Pick Your Crave
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {categories.map(category => (
            <Link 
              key={category.id} 
              href={`/menu#${category.id}`}
              className="group flex flex-col items-center p-8 border border-surface bg-background-primary rounded-xl hover:border-accent-primary transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-full bg-surface mb-6 flex items-center justify-center group-hover:bg-accent-primary/10 transition-colors">
                {/* Icon placeholder */}
                <div className="w-8 h-8 rounded bg-text-muted/20" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-widest text-center group-hover:text-accent-primary transition-colors">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
