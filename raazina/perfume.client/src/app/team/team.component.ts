import { Component, NgZone, OnDestroy, OnInit } from '@angular/core';
import { Team } from '../admin/models/Addteam.models';
import { AddTeamService } from '../admin/services/addteam.service';
import { Router } from '@angular/router';
import { AuthService } from '../services/Auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrl: './team.component.css'
})
export class TeamComponent implements OnInit, OnDestroy {
  teamMembers: Team[] = [];
  loading = true;
  error = '';

  isLoggedIn = false;
  private authSub!: Subscription;


  currentPage = 1;
  pageSize = 4;
  totalCount = 0;
  totalPages = 0;

   
  constructor(private teamService: AddTeamService, private authService: AuthService, private ngZone: NgZone, private router: Router,) { }

  ngOnInit(): void {
     
    this.authService.initializeAuth();

    // listen to login state
    this.authSub = this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });
    this.loadTeams();
  }

  // Load team members from API
  loadTeams(): void {
    console.log('🔵 LOAD TEAMS START');
    console.log('🔵 Page:', this.currentPage);

    this.loading = true;

    this.teamService.getTeams(this.currentPage, this.pageSize)
      .subscribe({
        next: (res) => {
          console.log('🟢 RAW TEAM RESPONSE 👉', res);

          // ✅ THIS IS THE FIX
          this.teamMembers = res.data ?? [];
          this.totalCount = res.totalCount ?? 0;

          this.totalPages = Math.ceil(this.totalCount / this.pageSize);

          console.log('🟢 Teams Loaded 👉', this.teamMembers.length);
          console.log('🟢 Total Records 👉', this.totalCount);

          this.loading = false;
        },
        error: (err) => {
          console.error('🔴 TEAM API ERROR', err);
          this.teamMembers = [];
          this.loading = false;
        }
      });
  }



  isImage(url?: string): boolean {
    if (!url) return false;

    url = url.toLowerCase();

    if (url.startsWith('data:image')) return true;
    return url.match(/\.(jpeg|jpg|png|webp|gif|bmp)$/) != null;
  }

  isVideo(url?: string): boolean {
    if (!url) return false;

    url = url.toLowerCase();

    if (url.startsWith('data:video')) return true;
    return url.match(/\.(mp4|webm|ogg)$/) != null;
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadTeams();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadTeams();
    }
  }

  onViewTeam(teamId?: number) {
    if (this.isLoggedIn) {
      this.router.navigate(['/team', teamId]);
    } else {
      this.router.navigate(['/register']);
    }
  }

  ngOnDestroy(): void {
    this.authSub.unsubscribe();
  }

}
