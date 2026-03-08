import { Component } from '@angular/core';
import { slider } from '../models/Addslider.models';

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css'
})
export class SliderComponent {
  sliderImages: slider[] = [];
  showModal: boolean = false;
  editMode: boolean = false;
  editIndex: number | null = null;

  productModel: slider = { image: '' };
  selectedFileName: string = '';

  // Open modal for adding
  openModal() {
    this.showModal = true;
    this.editMode = false;
    this.productModel = { image: '' };
    this.selectedFileName = '';
  }

  // Edit existing image
  editImage(index: number) {
    this.editMode = true;
    this.editIndex = index;
    this.productModel = { ...this.sliderImages[index] };
    this.selectedFileName = '';
    this.showModal = true;
  }

  // Delete image
  deleteImage(index: number) {
    this.sliderImages.splice(index, 1);
  }

  // Handle file selection
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFileName = file.name;
      const reader = new FileReader();
      reader.onload = () => this.productModel.image = reader.result as string;
      reader.readAsDataURL(file);
    }

    if (!this.editMode) {
      event.target.value = null;
    }
  }

  // Save image
  saveProduct() {
    if (this.editMode && this.editIndex !== null) {
      this.sliderImages[this.editIndex] = { ...this.productModel };
    } else {
      this.sliderImages.push({ ...this.productModel });
    }
    this.closeModal();
  }

  // Close modal
  closeModal() {
    this.showModal = false;
    this.productModel = { image: '' };
    this.selectedFileName = '';
    this.editIndex = null;
    this.editMode = false;
  }

}
