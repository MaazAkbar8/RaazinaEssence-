import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminloginService {
  private apiUrl =  `${environment.apiUrl}/Admin`
  ;
  private _sessionActive = false;
  // BehaviorSubject to store login state
  private loggedIn = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor(private http: HttpClient) { }

  // Call backend to check email/password
  login(email: string, password: string): Observable<{ success: boolean, message?: string }> {
    return this.http.post<{ success: boolean, message?: string }>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        tap(res => {
          if (res.success) {
            this.loggedIn.next(true); // update loggedIn when login successful
          }
        })
      );
  }


  sessionActive(): boolean {
    return this._sessionActive;
  }
}
