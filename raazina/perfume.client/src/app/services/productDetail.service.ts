import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductDetail } from '../models/productDetail';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductDetailService {

  private apiUrl =`${environment.apiUrl}/ProductDetail`;
   

  constructor(private http: HttpClient) { }

  saveOrder(order: ProductDetail): Observable<ProductDetail> {
    return this.http.post<ProductDetail>(this.apiUrl, order);
  }

  getOrders(): Observable<ProductDetail[]> {
    return this.http.get<ProductDetail[]>(this.apiUrl);
  }





  getOrderById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // ---------------- GET ALL ORDERS (optional, for admin panel)
 /* getOrders(): Observable<ProductDetail[]> {
    return this.http.get<ProductDetail[]>(this.apiUrl);
  }

  // ---------------- GET ORDER BY ID (optional)
  getOrderById(id: number): Observable<ProductDetail> {
    return this.http.get<ProductDetail>(`${this.apiUrl}/${id}`);
  }

  // ---------------- UPDATE ORDER (optional)
  updateOrder(id: number, order: ProductDetail): Observable<ProductDetail> {
    return this.http.put<ProductDetail>(`${this.apiUrl}/${id}`, order);
  }

  // ---------------- DELETE ORDER (optional)
  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }*/
}
