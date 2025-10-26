export interface Airport {
  skyId: string;
  entityId: string;
  presentation: {
    title: string;
    suggestionTitle: string;
    subtitle: string;
  };
  navigation: {
    entityId: string;
    entityType: string;
    localizedName: string;
    relevantFlightParams: {
      skyId: string;
      entityId: string;
      flightPlaceType: string;
      localizedName: string;
    };
  };
}

export interface FlightSearchParams {
  origin: Airport | null;
  destination: Airport | null;
  date: string;
  returnDate?: string;
  passengers: number;
}

export interface FlightLeg {
  origin: {
    name: string;
    city: string;
  };
  destination: {
    name: string;
    city: string;
  };
  departure: string;
  arrival: string;
  duration: number;
  carriers: Array<{
    name: string;
  }>;
}

export interface FlightItinerary {
  id: string;
  price: {
    amount: string;
    currency: string;
  };
  legs: FlightLeg[];
}

export interface ApiResponse<T> {
  status: boolean;
  timestamp: number;
  data: T;
}
