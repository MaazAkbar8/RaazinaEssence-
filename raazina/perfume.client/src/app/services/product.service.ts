import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { ProductsResponse } from '../models/product-response';
import { Product } from '../models/product';
import { PagedResponse } from '../admin/models/paged-response.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  addProduct(updated: { id: number | undefined; image: string; title: string; description: string; gender: string; price: number | null; }) {
    throw new Error('Method not implemented.');
  }
  private apiUrl = `${environment.apiUrl}/Products`;

  constructor(private http: HttpClient) { }

  getPublicProducts(
    gender: string,
    page: number,
    pageSize: number
  ): Observable<PagedResponse<Product>> {

    const url =
      `${this.apiUrl}/Public?gender=${gender}&page=${page}&pageSize=${pageSize}`;

    console.log('Calling PUBLIC API 👉', url);

    return this.http.get<PagedResponse<Product>>(url);
  }








  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }
}
