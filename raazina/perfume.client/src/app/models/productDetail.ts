export interface ProductDetail {
  id?: number;           // optional, will be set by backend
  name: string;
  email: string;
  contact: string;
  address: string;
  quantity: number;
  productId: number;
  productName?: string;  // optional
  unitPrice?: number;    // optional
  totalPrice?: number;   // optional
  productImage: string;
}
