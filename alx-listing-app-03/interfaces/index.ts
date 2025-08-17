export interface Address {
  city: string;
  country: string;
}

export interface Review {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string; // ISO string
}

export interface PropertyProps {
  name: string;
  rating: number;
  address: Address;
  image: string;
  images: string[];
  description: string;
  category: string[];
  pricePerNight: number;
  reviews: Review[];
  host?: {
    name: string;
    avatar: string;
    about: string;
  };
}
