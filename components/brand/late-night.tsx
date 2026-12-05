import * as React from "react";
import { Container } from "../layout/container";
import { Section } from "../layout/section";

export function LateNightSection() {
  return (
    <Section className="bg-accent-primary text-background-primary overflow-hidden relative">
      <Container className="relative z-10 py-12 md:py-24 flex flex-col items-center text-center">
        <h2 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
          Still Awake?
          <br />
          Good.
        </h2>
        <p className="text-xl md:text-3xl font-bold max-w-3xl">
          We're making the food that makes staying up worth it. Open late, serving hot.
        </p>
      </Container>
      
      {/* Decorative text pattern */}
      <div className="absolute inset-0 opacity-10 flex flex-col justify-center select-none pointer-events-none overflow-hidden">
        <div className="text-[20vw] font-black uppercase leading-none whitespace-nowrap -translate-x-1/4">Crave Wala Bite</div>
        <div className="text-[20vw] font-black uppercase leading-none whitespace-nowrap translate-x-1/4">Crave Wala Bite</div>
      </div>
    </Section>
  );
}
