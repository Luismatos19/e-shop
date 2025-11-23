export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: Image[];
  info: Info[];
  reviews: number;
  rating: number;
  sizes: string[];
  sold: number;
}

export interface Image {
  color: string;
  image_url: string;
}

interface Info {
  title: string;
  description: string;
}
