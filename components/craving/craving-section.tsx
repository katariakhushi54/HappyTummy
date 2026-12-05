import * as React from "react";
import { Container } from "../layout/container";
import { Section } from "../layout/section";
import { getCravings, getMenuItems } from "@/lib/menu/selectors";
import { CravingMachine } from "./craving-machine";

export function CravingSection() {
  const cravings = getCravings();
  const items = getMenuItems();

  return (
    <Section className="bg-background-secondary border-y border-surface">
      <Container>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            What are you craving?
          </h2>
          <p className="text-lg text-text-muted">
            Don't overthink it. Pick a mood, and we'll handle the rest.
          </p>
        </div>

        <CravingMachine cravings={cravings} items={items} />
      </Container>
    </Section>
  );
}
