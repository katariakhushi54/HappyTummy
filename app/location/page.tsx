import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { businessData } from "@/data/business";
import { Button } from "@/components/ui/button";

export default function LocationPage() {
  return (
    <Section>
      <Container>
        <h1 className="text-4xl font-bold uppercase tracking-tight mb-8">Find Us</h1>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold uppercase mb-4">Location</h2>
            <address className="not-italic text-text-secondary space-y-2 mb-8">
              <p className="font-semibold text-text-primary">{businessData.name}</p>
              <p>{businessData.address}</p>
              <p>{businessData.locality}</p>
              <p>{businessData.city}</p>
            </address>
            <Button asChild>
              <a href={businessData.mapsUrl} target="_blank" rel="noreferrer">Get Directions</a>
            </Button>
          </div>
          <div>
            <h2 className="text-2xl font-bold uppercase mb-4">Hours</h2>
            <div className="space-y-4 text-text-secondary">
              {businessData.hours.map((h, i) => (
                <div key={i} className="flex justify-between border-b border-surface pb-2">
                  <span>{h.days.join(', ')}</span>
                  <span className="font-semibold text-text-primary">{h.open} - {h.close}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <h2 className="text-2xl font-bold uppercase mb-4">Contact</h2>
              <a href={`tel:${businessData.phone}`} className="text-xl hover:text-accent-primary transition-colors">
                {businessData.phone}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
