export type Product = {
  id: number;
  name: string;
  price: string;
  href: string;
  images: string[];
  placeholderColors: string[];
  colors: {
    name: string;
    hex: string;
    images: string[];
    placeholder: string;
  }[];
};