import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Team } from '../models/Addteam.models';
import { PagedResponse } from '../models/paged-response.model';
import { environment } from '../../../environments/environment';


interface DeleteResponse {
  message: string;
}
@Injectable({
  providedIn: 'root'
}) 
export class AddTeamService {

  private apiUrl = `${environment.apiUrl}/Team`; // Matches your controller route
   
  constructor(private http: HttpClient) { }
 
  
  // Get all team members
   

  getTeams(page: number, pageSize: number): Observable<PagedResponse<Team>> {
    const url = `${this.apiUrl}?page=${page}&pageSize=${pageSize}`;
    console.log('Calling API:', url);

    return this.http.get<PagedResponse<Team>>(url);
  }

  getTeamMemberById(id: number): Observable<Team> {
    return this.http.get<Team>(`${this.apiUrl}/${id}`);
  }

  // Add a new team member
  addTeamMember(member: Team): Observable<Team> {
    return this.http.post<Team>(this.apiUrl, member);
  }

  // Update a team member
  updateTeamMember(id: number, team: Team): Observable<Team> {
    return this.http.put<Team>(`${this.apiUrl}/${id}`, team);
  }


  
  // Delete a team member
  deleteTeamMember(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // ✅ NEW: Upload media (image/video)
  uploadMedia(media: string, folder: string) {
    return this.http.post<any>(`${this.apiUrl}/upload-media`, { media, folder });
  }
}
