import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";

export default function AboutPage() {
  return (
    <Section>
      <Container>
        <h1 className="text-4xl font-bold uppercase tracking-tight mb-8">Our Story</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-xl text-text-secondary leading-relaxed max-w-3xl">
            Crave Wala Bite isn't just about food. It's about that exact moment you realize you need something seriously good to eat, right now. 
            We built this place for the late-night cravings, the sudden snack attacks, and the times when only the best will do.
          </p>
        </div>
      </Container>
    </Section>
  );
}
