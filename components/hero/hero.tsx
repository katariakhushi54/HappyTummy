import * as React from "react";
import Link from "next/link";
import { Container } from "../layout/container";
import { Section } from "../layout/section";
import { Button } from "../ui/button";

export function Hero() {
  return (
    <Section className="relative min-h-[80vh] flex items-center pt-24 overflow-hidden">
      <Container className="relative z-10 flex flex-col items-start max-w-4xl">
        <span className="text-sm md:text-base font-bold uppercase tracking-widest text-accent-primary mb-6 bg-surface px-4 py-1.5 rounded-full border border-accent-primary/20">
          Open Until 3 AM
        </span>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-8 text-text-primary">
          Crave.<br />
          <span className="text-accent-secondary">Bite.</span><br />
          Repeat.
        </h1>
        
        <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mb-12 leading-relaxed">
          Food for the craving that wouldn't leave you alone. Fast, bold, and exactly what you need right now.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button size="lg" className="text-lg uppercase tracking-wide px-12" asChild>
            <Link href="/menu">Order Now</Link>
          </Button>
          <Button size="lg" variant="outline" className="text-lg uppercase tracking-wide px-12" asChild>
            <Link href="/menu">Explore Menu</Link>
          </Button>
        </div>
      </Container>

      {/* Decorative Background Element */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-accent-primary/5 blur-3xl rounded-full translate-x-1/3 -translate-y-1/4 pointer-events-none" />
    </Section>
  );
}
