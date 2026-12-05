import * as React from "react";
import Link from "next/link";
import { Container } from "../layout/container";
import { Section } from "../layout/section";
import { Button } from "../ui/button";
import { getFeaturedItems } from "@/lib/menu/selectors";

export function FeaturedFood() {
  const featured = getFeaturedItems();

  if (!featured.length) return null;

  return (
    <Section>
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
              The Crave List
            </h2>
            <p className="text-lg text-text-muted">
              The stuff we keep thinking about. You're going to want this.
            </p>
          </div>
          <Button variant="outline" asChild className="hidden md:inline-flex">
            <Link href="/menu">See Full Menu</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map(item => (
            <div key={item.id} className="group relative flex flex-col border border-surface bg-background-secondary rounded-xl overflow-hidden hover:border-accent-primary transition-colors">
              <div className="aspect-[4/3] bg-surface relative">
                {/* Image placeholder */}
                <div className="absolute inset-0 flex items-center justify-center text-text-muted">
                  [FOOD IMAGE]
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="text-xl font-bold uppercase tracking-tight">{item.name}</h3>
                  <span className="text-xl font-black text-accent-primary shrink-0">₹{item.price}</span>
                </div>
                <p className="text-text-secondary mb-8 flex-1">
                  {item.description}
                </p>
                <Button className="w-full uppercase tracking-wider font-bold" asChild>
                  <Link href="/menu">Crave This</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="w-full uppercase" asChild>
            <Link href="/menu">See Full Menu</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
