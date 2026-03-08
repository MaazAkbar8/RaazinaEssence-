export interface Product {
  id?: number;
  title: string;
  description: string;
  gender: string;
  price: number | null;
  media1?: string;
  media2?: string;
  media3?: string;
  media4?: string;
  averageRating: number;
  reviewCount: number;

}
