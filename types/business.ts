export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface OrderingDestination {
  platform: 'zomato' | 'swiggy' | 'direct' | 'other';
  url: string;
  isPrimary?: boolean;
}

export interface BusinessHours {
  open: string;
  close: string;
  days: string[];
}

export interface SocialProfile {
  platform: 'instagram' | 'facebook' | 'twitter' | 'other';
  url: string;
  handle: string;
}

export interface Business {
  name: string;
  address: string;
  locality: string;
  city: string;
  phone: string;
  hours: BusinessHours[];
  mapsUrl: string;
  orderingDestinations: OrderingDestination[];
  socialProfiles: SocialProfile[];
}
