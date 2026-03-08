import { Component, OnInit } from '@angular/core';
import { About } from '../../models/About';
import { AboutService } from '../../services/About.service';

@Component({
  selector: 'app-admin-about',
  templateUrl: './admin-about.component.html',
  styleUrls: ['./admin-about.component.css']
})
export class AdminAboutComponent implements OnInit {

  aboutList: About[] = [];
  isEditMode = false;
  showModal = false;

  selectedAbout: About = {
    shopName: '',
    title: '',
    description: '',
    image: ''
  };

  selectedFile!: File | null;

  constructor(private aboutService: AboutService) { }

  ngOnInit(): void {
    this.loadAbouts();
  }

  openModal(about?: About) {
    this.showModal = true;
    if (about) {
      this.selectedAbout = { ...about };
      this.isEditMode = true;
    } else {
      this.resetForm();
    }
  }

  closeModal() {
    this.showModal = false;
    this.resetForm();
  }

  resetForm() {
    this.selectedAbout = {
      shopName: '',
      title: '',
      description: '',
      image: ''
    };
    this.isEditMode = false;
    this.selectedFile = null;
  }

  loadAbouts() {
    this.aboutService.getAll().subscribe({
      next: (res: About[]) => this.aboutList = res,
      error: err => console.error(err)
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  save() {
    if (this.selectedFile) {
      this.aboutService.uploadMedia(this.selectedFile).subscribe({
        next: (res: any) => {
          this.selectedAbout.image = res.url; // <-- URL from backend
          this.saveAbout();
        },
        error: err => console.error(err)
      });
    } else {
      this.saveAbout();
    }
  }

  saveAbout() {
    if (this.isEditMode) {
      this.aboutService.update(this.selectedAbout).subscribe(() => {
        this.loadAbouts();
        this.closeModal();
      });
    } else {
      this.aboutService.add(this.selectedAbout).subscribe(() => {
        this.loadAbouts();
        this.closeModal();
      });
    }
  }

  edit(about: About) {
    this.openModal(about);
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {
      this.aboutService.delete(id).subscribe(() => {
        this.loadAbouts();
      });
    }
  }
}
