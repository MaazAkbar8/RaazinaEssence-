import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductDetailService } from '../../services/productDetail.service';
import { ProductDetail } from '../../models/productDetail';
import { TotalOrderService } from '../services/total-order.service';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.css'
})
export class OrderDetailComponent implements OnInit {

  order: any;
  loading = true;
  orderNumber!: number;
  orders: ProductDetail[] = [];
  constructor(
    private route: ActivatedRoute,
    private orderService: ProductDetailService,
    private orderServicey: TotalOrderService,
  ) { }


  // detail view  and data  dispaly 
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.orderNumber = Number(this.route.snapshot.queryParamMap.get('no'));

    this.orderService.getOrderById(id).subscribe(res => {
      this.order = res;
    });
  }



 /* deleteOrder(id?: number): void {
    if (!id) return; // skip if id is undefined
    if (!confirm('Are you sure?')) return;

    this.orderServicey.deleteOrder(id).subscribe({
      next: () => {
        this.orders = this.orders.filter(o => o.id !== id);
      },
      error: (err) => console.error(err)
    });
  }*/

  deleteOrder(id?: number): void {
    if (!id) return;
    if (!confirm('Are you sure? to submit order')) return;

    this.orderServicey.deleteOrder(id).subscribe({
      next: () => {
        alert('your order is submitted');
      },
      error: (err) => console.error(err)
    });
  }


}
