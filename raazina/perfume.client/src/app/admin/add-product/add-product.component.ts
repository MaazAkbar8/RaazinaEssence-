import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/products.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent implements OnInit {

  products: Product[] = [];
  showModal = false;
  editMode = false;
  editIndex = -1;

  currentPage = 1;
  pageSize = 6;
  totalPages = 0;
  totalCount = 0;
  loading = true;

  // MEDIA SLOTS
  mediaSlots = [
    { url: '', type: '' },
    { url: '', type: '' },
    { url: '', type: '' },
    { url: '', type: '' }
  ];

  // PRODUCT MODEL
  productModel: Product = {
    id: 0,
    title: '',
    description: '',
    price: null,
    gender: '',
    media1: '',
    media2: '',
    media3: '',
    media4: '',
    averageRating: 0,
    reviewCount: 0
  };

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  // LOAD PRODUCTS
  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts(this.currentPage, this.pageSize)
      .subscribe({
        next: (res) => {
          this.products = res.data ?? [];
          this.totalCount = res.totalCount ?? 0;
          this.totalPages = Math.ceil(this.totalCount / this.pageSize);
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        }
      });
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadProducts();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadProducts();
    }
  }

  // MODAL
  openModal(): void {
    this.showModal = true;
    this.editMode = false;
    this.resetForm();
  }

  closeModal(): void {
    this.showModal = false;
  }

  resetForm(): void {
    this.productModel = {
      id: 0,
      title: '',
      description: '',
      price: null,
      gender: '',
      media1: '',
      media2: '',
      media3: '',
      media4: '',
      averageRating: 0,
      reviewCount: 0
    };

    this.mediaSlots = [
      { url: '', type: '' },
      { url: '', type: '' },
      { url: '', type: '' },
      { url: '', type: '' }
    ];

    this.editMode = false;
    this.editIndex = -1;
  }

  // MEDIA SELECT
  onMediaSelected(event: any, index: number): void {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      const type = file.type.startsWith('video') ? 'video' : 'image';

      this.mediaSlots[index] = { url, type };

      // store base64 temporarily (for upload)
      if (index === 0) this.productModel.media1 = url;
      if (index === 1) this.productModel.media2 = url;
      if (index === 2) this.productModel.media3 = url;
      if (index === 3) this.productModel.media4 = url;
    };
    reader.readAsDataURL(file);
  }

  // SAVE PRODUCT
  saveProduct(): void {
    if (!this.productModel.title || !this.productModel.description || this.productModel.price == null || !this.productModel.gender) {
      alert('Please fill all required fields.');
      return;
    }

    const uploads: Promise<any>[] = [];

    for (let i = 0; i < this.mediaSlots.length; i++) {
      const slot = this.mediaSlots[i];

      // Upload only if it is base64
      if (slot.url && this.isBase64DataUrl(slot.url)) {
        uploads.push(this.uploadAndSave(i));
      }
    }

    // If no upload required, just save
    if (uploads.length === 0) {
      this.saveProductData();
      return;
    }

    // Upload all new media then save
    Promise.all(uploads)
      .then(() => this.saveProductData())
      .catch(err => {
        console.error(err);
        alert('Upload failed');
      });
  }



  uploadAndSave(index: number): Promise<any> {
    const base64 = this.mediaSlots[index].url;
    const folder = 'product';

    return new Promise((resolve, reject) => {
      this.productService.uploadMedia(base64, folder).subscribe({
        next: (res: any) => {
          const url = res.url; // <--- IMPORTANT

          if (index === 0) this.productModel.media1 = url;
          if (index === 1) this.productModel.media2 = url;
          if (index === 2) this.productModel.media3 = url;
          if (index === 3) this.productModel.media4 = url;

          resolve(true);
        },
        error: (err) => reject(err)
      });
    });
  }



  triggerFileInput(index: number, event: Event) {
  event.stopPropagation();
  const input = document.querySelectorAll('input[type="file"]')[index] as HTMLInputElement;
  input.click();
}

  // SAVE TO DB
 /* saveProductData(): void {
    if (this.editMode && this.editIndex >= 0) {
      this.productService.updateProduct(this.productModel.id!, this.productModel)
        .subscribe(res => {
          this.products[this.editIndex] = res;
          this.closeModal();
          this.resetForm();
        });
    } else {
      this.productService.addProduct(this.productModel)
        .subscribe(res => {
          this.products.push(res);
          this.closeModal();
          this.resetForm();
          alert('Product added successfully!');
        });
    }
  }*/

  saveProductData(): void {
    if (this.editMode && this.editIndex >= 0) {

      // 🔥 build partial update object
      const updateData: any = {
        title: this.productModel.title,
        description: this.productModel.description,
        price: this.productModel.price,
        gender: this.productModel.gender
      };

      // ✅ send ONLY media that actually changed (URL, not base64, not empty)
      if (this.productModel.media1 && !this.isBase64DataUrl(this.productModel.media1)) {
        updateData.media1 = this.productModel.media1;
      }

      if (this.productModel.media2 && !this.isBase64DataUrl(this.productModel.media2)) {
        updateData.media2 = this.productModel.media2;
      }

      if (this.productModel.media3 && !this.isBase64DataUrl(this.productModel.media3)) {
        updateData.media3 = this.productModel.media3;
      }

      if (this.productModel.media4 && !this.isBase64DataUrl(this.productModel.media4)) {
        updateData.media4 = this.productModel.media4;
      }

      this.productService.updateProduct(this.productModel.id!, updateData)
        .subscribe(res => {
          this.products[this.editIndex] = res;
          this.closeModal();
          this.resetForm();
        });

    } else {
      // ADD PRODUCT (no change here)
      this.productService.addProduct(this.productModel)
        .subscribe(res => {
          this.products.push(res);
          this.closeModal();
          this.resetForm();
          alert('Product added successfully!');
        });
    }
  }




  isVideo(url: string): boolean {
  return url.toLowerCase().includes('.mp4') || url.toLowerCase().includes('video');
  }

  isBase64DataUrl(url: string): boolean {
    return url.startsWith("data:image") || url.startsWith("data:video");
  }

  // EDIT PRODUCT
  editProduct(product: Product, index: number): void {
    this.editMode = true;
    this.editIndex = index;
    this.productModel = { ...product };

    this.mediaSlots = [
      { url: product.media1 ?? '', type: product.media1?.includes('.mp4') ? 'video' : 'image' },
      { url: product.media2 ?? '', type: product.media2?.includes('.mp4') ? 'video' : 'image' },
      { url: product.media3 ?? '', type: product.media3?.includes('.mp4') ? 'video' : 'image' },
      { url: product.media4 ?? '', type: product.media4?.includes('.mp4') ? 'video' : 'image' }
    ];

    this.showModal = true;
  }

  // DELETE PRODUCT
  deleteProduct(product: Product): void {
    if (!confirm('Are you sure?')) return;

    this.productService.deleteProduct(product.id!)
      .subscribe(() => {
        this.products = this.products.filter(p => p.id !== product.id);
      });
  }
}
