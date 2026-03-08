import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { About } from '../models/About';
import { environment } from '../../environments/environment';
 // Make sure path is correct

@Injectable({
  providedIn: 'root' // ✅ makes it available app-wide
})
export class AboutService {
  private apiUrl = `${environment.apiUrl}/About`;;
  

  constructor(private http: HttpClient) {
    console.log("Angular App Origin:", window.location.origin);
    console.log("API URL:", this.apiUrl);
}

  getAll(): Observable<About[]> {
    return this.http.get<About[]>(this.apiUrl);
  }

  add(about: About): Observable<About> {
    return this.http.post<About>(this.apiUrl, about);
  }

  update(about: About): Observable<About> {
    return this.http.put<About>(`${this.apiUrl}/${about.id}`, about);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  uploadMedia(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<any>(`${this.apiUrl}/upload`, formData);
  }

}
