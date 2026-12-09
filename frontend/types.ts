export interface Movie {
  id: number;
  title: string;
  year: number;
  genres: string[];
  rating: number;
  duration: number;
  age: string;
  country: string;
  director: string;
  cast: string[];
  description: string;
  posterPath: string;
  isNew?: boolean;
  featured?: boolean;
  trending?: number;
}

export interface Plan {
  id: string;
  months: number;
  price: number;
  label: string;
  badge?: string;
  perks: string[];
}
