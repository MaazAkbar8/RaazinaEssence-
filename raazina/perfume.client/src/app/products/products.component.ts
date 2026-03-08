import { Component, OnDestroy, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/Auth.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Product } from '../models/product';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit, OnDestroy {

  products: Product[] = [];

  loading = true;
  error = '';

  filter = 'All';

  // ✅ Pagination
  currentPage = 1;
  pageSize = 4;
  totalCount = 0;
  totalPages = 0;

  private authSub!: Subscription;
  isLoggedIn = false;

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.authService.initializeAuth();

    this.authSub = this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });

    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;

    this.productService
      .getPublicProducts(this.filter, this.currentPage, this.pageSize)
      .subscribe({
        next: (res) => {
          this.products = res.data ?? [];
          this.totalCount = res.totalCount ?? 0;
          this.totalPages = Math.ceil(this.totalCount / this.pageSize);
          this.loading = false;
        },
        error: () => {
          this.products = [];
          this.loading = false;
        }
      });
  }

  applyFilter(gender: string): void {
    this.filter = gender;
    this.currentPage = 1;
    this.loadProducts();
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadProducts();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadProducts();
    }
  }

  onBuyNow(productId?: number) {
    if (this.isLoggedIn) {
      this.router.navigate(['/product-detail', productId]);
    } else {
      this.router.navigate(['/product-detail', productId]);
    }
  }

  ngOnDestroy(): void {
    this.authSub?.unsubscribe();
  }

  // =====================================================
  // ✅ ADD ONLY THIS PART (MEDIA FIX)
  // =====================================================

  getCardImage(p: Product): string {
    const medias = [p.media1, p.media2, p.media3, p.media4];

    for (let m of medias) {
      if (m && this.isImage(m)) {
        return m; // ✅ image only
      }
    }

    return 'assets/images/perfume8.jpg'; // fallback
  }

  isImage(url: string): boolean {
    const lower = url.toLowerCase();
    return (
      lower.endsWith('.jpg') ||
      lower.endsWith('.jpeg') ||
      lower.endsWith('.png') ||
      lower.endsWith('.webp')
    );
  }
}
