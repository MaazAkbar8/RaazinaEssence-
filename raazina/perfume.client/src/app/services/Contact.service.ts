import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Contact } from '../models/Contact';
 
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PagedResponse } from '../admin/models/paged-response.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private apiUrl = `${environment.apiUrl}/Contact`;

  private unreadCountSubject = new BehaviorSubject<number>(0);
  unreadCount$ = this.unreadCountSubject.asObservable();
   
  constructor(private http: HttpClient) { }

  sendMessage(data: any) {
    return this.http.post(this.apiUrl, data);
  }
 

  // 🔔 LOAD COUNT FOR BADGE
  loadMessageCount() {
    this.http.get<number>(`${this.apiUrl}/count`)
      .subscribe(count => {
        this.unreadCountSubject.next(count);
      });
  }



  getAllMessages(page: number, pageSize: number) {
    return this.http.get<PagedResponse<Contact>>(
      `${this.apiUrl}?page=${page}&pageSize=${pageSize}`
    );
  }




  deleteMessage(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
