import { Injectable } from '@angular/core';
import {  catchError } from 'rxjs/operators';
import { HttpClient, HttpHeaders } from '@angular/common/http';

 
import { BehaviorSubject, Observable, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  isLoggedIn$ = new BehaviorSubject<boolean>(false);
  private tokenKey = 'authToken';
  
   private apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {
 
  }

  
  

  signup(data: { fullName: string; email: string; password: string }) {
    return this.http.post<{ message: string }>(
      `${this.apiUrl}/register`,
      data,
      { withCredentials: true }
    );
  }




  // Login
  login(loginModel: any) {
    return this.http.post(
      `${this.apiUrl}/login`,
      loginModel,
      { withCredentials: true }   // ✅ correct
    ).pipe(
      tap(() => {
        this.initializeAuth();
      })
    );
  }

 /* login(loginModel: any) {
    return this.http
      .post(`${this.apiUrl}/login`, loginModel, { withCredentials: true })
      .pipe(
        tap(() => this.isLoggedIn$.next(true))
      );
  }

  signup(data: any) {
    return this.http
      .post(`${this.apiUrl}/register`, data, { withCredentials: true })
      .pipe(
        tap(() => this.isLoggedIn$.next(true))
      );
  }*/

  logout() {
    return this.http
      .post(
        `${this.apiUrl}/logout`,
        {},
        { withCredentials: true }   // ✅ correct
      )
      .pipe(
        tap(() => this.isLoggedIn$.next(false))
      );
  }

  initializeAuth() {
    this.http
      .get<{ isLoggedIn: boolean }>(
        `${this.apiUrl}/status`,
        { withCredentials: true }   // ✅ correct
      )
      .subscribe({
        next: res => this.isLoggedIn$.next(res.isLoggedIn),
        error: () => this.isLoggedIn$.next(false)
      });
  }




  forgotPassword(email: string) {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(token: string, newPassword: string) {
    return this.http.post('https://localhost:7287/api/auth/reset-password', {
      token,
      newPassword
    });
  }



}
