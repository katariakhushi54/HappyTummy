import { Business } from '../types/business';

export const businessData: Business = {
  name: "Crave Wala Bite",
  address: "Shop No.GC-25, Ground Floor, Galaxy Diamond Plaza, Sector-04, Greater Noida West, GB Nagar, U.P.-201018",
  locality: "Greater Noida West",
  city: "Greater Noida",
  phone: "[CONTENT_REQUIRED]",
  hours: [
    {
      open: "11:00 AM", // Placeholder, since hours aren't on the card
      close: "3:00 AM", // Based on the "Open Until 3 AM" from the design spec
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    }
  ],
  mapsUrl: "https://maps.google.com/?q=Galaxy+Diamond+Plaza,+Greater+Noida+West",
  orderingDestinations: [
    {
      platform: 'zomato',
      url: '[CONTENT_REQUIRED]',
      isPrimary: true
    }
  ],
  socialProfiles: [
    {
      platform: 'instagram',
      url: 'https://instagram.com/cravewalabite',
      handle: '@cravewalabite'
    }
  ]
};
