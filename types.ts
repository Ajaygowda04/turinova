export enum TravelVibe {
  RELAXED = 'Relaxed & Spa',
  ADVENTURE = 'Adventure & Hiking',
  CULTURAL = 'History & Culture',
  FOODIE = 'Culinary Exploration',
  BALANCED = 'Balanced Mix'
}

export interface Activity {
  name: string;
  description: string;
  locationName: string;
  type: 'LANDMARK' | 'HIDDEN_GEM' | 'FOOD' | 'HOTEL';
  estimatedCost: string;
  timeSlot: string;
}

export interface DayPlan {
  dayNumber: number;
  theme: string;
  activities: Activity[];
}

export interface TripItinerary {
  destination: string;
  summary: string;
  totalEstimatedCost: string;
  days: DayPlan[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isMapResult?: boolean;
  mapData?: {
    uri: string;
    title: string;
  }[];
}

export interface AppState {
  view: 'LANDING' | 'PLANNER' | 'ITINERARY';
  tripData: TripItinerary | null;
  destinationInput: string;
  daysInput: number;
  budgetInput: string;
  vibeInput: TravelVibe;
}