import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { TotalOrder } from '../models/TotalOrder.models';
import { ProductDetail } from '../../models/productDetail';
import { PagedResponse } from '../models/paged-response.model';
import { environment } from '../../../environments/environment';
 
 

@Injectable({
  providedIn: 'root'
})
export class TotalOrderService {

  private apiUrl = `${environment.apiUrl}/ProductDetail`;
  

  private orderCountSource = new BehaviorSubject<number>(0);
  orderCount$ = this.orderCountSource.asObservable();
  setCount(count: number) {
    this.orderCountSource.next(count);
  }
  //badge incriment number
  increment() {
    this.orderCountSource.next(this.orderCountSource.value + 1);
  }
  // bage empty 
  reset() {
    this.orderCountSource.next(0);
  }
  constructor(private http: HttpClient) { }
  // bage count worked
  loadOrderCount(): void {
    this.http.get<number>(`${this.apiUrl}/count`)
      .subscribe(count => this.orderCountSource.next(count));
  }
  // badge count woked
  refreshOrderCount(): void {
    this.loadOrderCount();
  }
  getOrders(page: number, pageSize: number) {
    const url = `${this.apiUrl}?page=${page}&pageSize=${pageSize}`;
    console.log('📡 Calling Orders API 👉', url);
    return this.http.get<PagedResponse<ProductDetail>>(url);
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }



}
