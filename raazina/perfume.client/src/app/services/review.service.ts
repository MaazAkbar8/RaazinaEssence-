import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Review } from '../models/Review';
import { environment } from '../../environments/environment';


@Injectable({ providedIn: 'root' })
export class ReviewService {

  private apiUrl = `${environment.apiUrl}/review` ;  

  constructor(private http: HttpClient) { }

  getReviews(productId: number): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/product/${productId}`);
  }

  addReview(review: Review): Observable<any> {
    return this.http.post(this.apiUrl, review);
  }
}
