import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { ProductDetail } from '../models/productDetail';
import { ProductDetailService } from '../services/productDetail.service';
import { TotalOrderService } from '../admin/services/total-order.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-detailed',
  templateUrl: './product-detailed.component.html',
  styleUrl: './product-detailed.component.css'
})
export class ProductDetailedComponent implements OnInit {

  product!: Product;
  orders: ProductDetail[] = [];
  loading = true;
  showModal = false;
  totalPrice = 0;

  /* ✅ MEDIA */
  mediaList: string[] = [];
  selectedMedia: string = '';

  /*order: ProductDetail = {
    productImage: '',
    name: '',
    email: '',
    contact: '',
    address: '',
    quantity: 1,
    productId: 0,
    productName: undefined,
    unitPrice: undefined,
    totalPrice: undefined
  };*/

  /* ===== ORDER ===== */
  order: ProductDetail & { size: number } = {
    productImage: '',
    name: '',
    email: '',
    contact: '',
    address: '',
    quantity: 1,
    size: 50, // default bottle size 50ML
    productId: 0,
    productName: undefined,
    unitPrice: undefined,
    totalPrice: undefined
  };

  // Bottle sizes dropdown
  sizes = [
    { label: '5ML', value: 5 },
    { label: '10ML', value: 10 },
    { label: '15ML', value: 15 },
    { label: '30ML', value: 30 },
    { label: '50ML', value: 50 },
    { label: '100ML', value: 100 },
  ];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private productDetailService: ProductDetailService,
    private orderService: TotalOrderService
  ) { }

  ngOnInit(): void {
    // ✅ FIX: react to route change
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      if (id) {
        this.loadProduct(id);
      }
    });
  }

  /* =========================
     LOAD PRODUCT (FIXED)
     ========================= */
  loadProduct(id: number): void {
    this.loading = true;
    this.product = undefined as any;
    this.mediaList = [];
    this.selectedMedia = '';

    window.scrollTo({ top: 0, behavior: 'smooth' });

    this.productService.getProductById(id).subscribe({
      next: (res) => {
        this.product = res;
        this.setupMedia();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  /* =========================
     MEDIA FUNCTIONS
     ========================= */

  setupMedia(): void {
    this.mediaList = [
      this.product.media1,
      this.product.media2,
      this.product.media3,
      this.product.media4
    ].filter((m): m is string => !!m);

    this.selectedMedia = this.mediaList.length
      ? this.mediaList[0]
      : 'assets/images/perfume8.jpg';
  }

  selectMedia(media: string): void {
    this.selectedMedia = media;
  }

  isVideo(url: string): boolean {
    const lower = url.toLowerCase();
    return lower.endsWith('.mp4') || lower.includes('video');
  }

  /* =========================
     MODAL / ORDER LOGIC
     ========================= */

  openModal(): void {
    if (!this.product?.id) return;

    this.order.productId = this.product.id;
    this.order.productName = this.product.title;
    this.order.unitPrice = this.product.price ?? 0;
    this.order.productImage = this.selectedMedia;
    this.order.size = 50; // default 50ML
    this.order.quantity = 1;
    this.calculateTotal();
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  calculateTotal(): void {
    const pricePer50ML = this.order.unitPrice ?? 0;
    const qty = this.order.quantity || 1;
    const scaledPrice = (pricePer50ML / 50) * (this.order.size || 50);
    this.order.totalPrice = scaledPrice * qty;
    this.totalPrice = this.order.totalPrice;
  }

  submitOrder(): void {
    if (!this.product) return;

    this.order.productId = this.product.id ?? 0;
    this.order.productName = this.product.title;
    this.order.unitPrice = this.product.price ?? 0;
    this.order.totalPrice = this.totalPrice;

    this.productDetailService.saveOrder(this.order).subscribe({
      next: () => {
        this.orderService.increment();
        alert('Order placed successfully!');
        this.closeModal();

        this.order = {
          productImage: '',
          name: '',
          email: '',
          contact: '',
          address: '',
          quantity: 1,
          size: 50,
          productId: this.product?.id ?? 0,
          productName: undefined,
          unitPrice: undefined,
          totalPrice: undefined
        };

        this.totalPrice = 0;
      },
      error: () => {
        alert('Failed to place order. Please try again.');
      }
    });
  }
}
