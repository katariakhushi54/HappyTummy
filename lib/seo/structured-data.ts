import { Business } from "@/types/business";

export function generateRestaurantStructuredData(business: Business) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": business.name,
    "image": business.socialProfiles.find(p => p.platform === 'instagram')?.url,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": business.address,
      "addressLocality": business.locality,
      "addressRegion": business.city,
      "addressCountry": "IN"
    },
    "telephone": business.phone,
    "menu": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://cravewalabite.com'}/menu`,
    "servesCuisine": "Indian, Fast Food",
    "openingHours": business.hours.map(h => `${h.days.join(',')}: ${h.open}-${h.close}`).join(' | '),
  };
}
