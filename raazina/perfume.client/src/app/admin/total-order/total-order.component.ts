import { Component, OnInit } from '@angular/core';
import { ProductDetail } from '../../models/productDetail';
import { TotalOrderService } from '../services/total-order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-total-order',
  templateUrl: './total-order.component.html',
  styleUrl: './total-order.component.css'
})
export class TotalOrderComponent implements OnInit {

  orders: ProductDetail[] = [];
  
  currentPage = 1;
  pageSize = 6;
  totalCount = 0;
  totalPages = 0;

  loading = false;

  constructor(private orderService: TotalOrderService, private router: Router) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    console.log('🔵 LOAD ORDERS START');
    console.log('🔵 Page:', this.currentPage);

    this.loading = true;

    this.orderService
      .getOrders(this.currentPage, this.pageSize)
      .subscribe({
        next: (res) => {
          console.log('🟢 RAW API RESPONSE 👉', res);

          this.orders = res.data ?? [];
          this.totalCount = res.totalCount ?? 0;
          this.totalPages = Math.ceil(this.totalCount / this.pageSize);

          console.log('🟢 Orders Loaded 👉', this.orders.length);
          console.log('🟢 Total Orders 👉', this.totalCount);

          this.loading = false;
        },
        error: (err) => {
          console.error('🔴 Failed to load orders:', err);
          this.orders = [];
          this.loading = false;
        }
      });
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadOrders();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadOrders();
    }
  }

   

  deleteOrder(id?: number): void {
    if (!id) return;

    const confirmed = confirm('Are you sure you want to delete this order?');
    if (!confirmed) return;

    this.orderService.deleteOrder(id).subscribe({
      next: () => {
        alert('Order successfully deleted');
        this.orders = this.orders.filter(o => o.id !== id);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to delete order');
      }
    });
  }
  // view button clike to naviagte to order detailed component 
  viewOrder(orderId: number, orderNumber: number) {
    if (!orderId) return;

    this.router.navigate(
      ['/admin/site/order-detail', orderId],
      { queryParams: { no: orderNumber } }
    );
  }


}
