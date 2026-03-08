import { Component, OnInit } from '@angular/core';
import { About } from '../models/About';
import { AboutService } from '../services/About.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {

  aboutList: About[] = [];

  constructor(private aboutService: AboutService) { }

  ngOnInit(): void {
    this.loadAbouts();
  }

  loadAbouts() {
    this.aboutService.getAll().subscribe({
      next: (res: About[]) => this.aboutList = res,
      error: err => console.error('Error loading About items', err)
    });
  }

}
