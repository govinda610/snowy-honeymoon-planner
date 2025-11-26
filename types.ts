export interface ImageAsset {
  title: string;
  source_page: string;
  filename: string;
}

export interface DayItinerary {
  day: string;
  title: string;
  details: string;
  image?: string; // filename from public/images
}

export interface Activity {
  title: string;
  cost: number;
  description: string;
}

export interface Accommodation {
  name: string;
  type: 'Hotel' | 'Resort' | 'Homestay' | 'Boutique';
  rating: string; // e.g. "4.5/5"
  costPerNight: number;
  description: string;
}

export interface GranularCosts {
  flightEstimate: number; // Round trip per person from Delhi
  visa: number; // Total visa cost
  dailyFood: number; // Per person per day
  dailyTransport: number; // Per couple per day (shared)
  dailyAccommodation: number; // Per room per night (shared)
  dailySDF?: number; // Special Daily Fee (Bhutan)
}

export interface VegetarianInfo {
  score: number; // 1-5 scale
  description: string;
  availability: string; // "High", "Medium", "Low"
}

export interface Costs {
  // Legacy string fields for display cards
  flights: string;
  accommodation: string;
  transport: string;
  food: string;
  activities: string;
  visa?: string;
  total: string;
  minTotal: number;
  maxTotal: number;
  // New granular data
  granular: GranularCosts;
}

export interface Destination {
  id: string;
  name: string;
  flag: string;
  region: string; // "Central Asia", "Northeast India", "Himalayas"
  isHub: boolean; // True if it's a major entry point (e.g., Guwahati, Almaty)
  locationIndex: number; // Geographical sort order (West -> East)
  subtitle: string;
  snowProbability: string;
  snowDescription: string;
  temperature: string;
  visaStatus: string;
  visaDetails: string;
  highlights: string[];
  description: string;
  itinerary: DayItinerary[]; // Static 1-week sample
  activitiesPool: Activity[]; // For dynamic builder
  accommodationOptions: Accommodation[]; // Recommended stays
  costs: Costs;
  foodInfo: VegetarianInfo;
  safety: string;
  images: ImageAsset[];
}

export interface PlannedItem {
  id: string;
  destinationId: string;
  days: number;
  startDate?: string;
}