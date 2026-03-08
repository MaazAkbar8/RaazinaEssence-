import { Component, Input, OnInit } from '@angular/core';
import { ReviewService } from '../services/review.service';
 
import { Review } from '../models/Review';

@Component({
  selector: 'app-review',
  templateUrl: './review.component.html',
  styleUrl: './review.component.css'
})
export class ReviewComponent implements OnInit {

  @Input() productId!: number;
  showComments: boolean = false; // toggle flag
  
  reviews: Review[] = [];
  model: Review = {
    productId: 0,
    userName: '',
    rating: 0,
    comment: ''
  };

  constructor(private reviewService: ReviewService) { }
  ngOnInit(): void {
    // Make sure productId is available
    if (this.productId) {
      this.model.productId = this.productId;
      this.loadReviews();
    }
  }

  loadReviews() {
    this.reviewService.getReviews(this.productId)
      .subscribe(res => this.reviews = res);
  }


  round(value: number): number {
    return Math.round(value);
  }

setRating(value: number) {
  this.model.rating = value;
}
  submitReview() {
    if (!this.model.productId) {
      console.error('ProductId missing', this.model);
      return;
    }

    this.reviewService.addReview(this.model).subscribe(() => {
      this.model.userName = '';
      this.model.comment = '';
      this.model.rating = 5;
      this.loadReviews();
    });
  }

}
