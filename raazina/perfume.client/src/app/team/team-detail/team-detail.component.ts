import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Team } from '../../admin/models/Addteam.models';
import { AddTeamService } from '../../admin/services/addteam.service';

@Component({
  selector: 'app-team-detail',
  templateUrl: './team-detail.component.html',
  styleUrl: './team-detail.component.css'
})
export class TeamDetailComponent implements OnInit {

  member!: Team;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private teamService: AddTeamService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.getMember(id);
  }

 /* getMember(id: number): void {
    this.teamService.getTeamMemberById(id)
      .subscribe(res => this.member = res);
  }*/
  getMember(id: number): void {
    this.loading = true;

    this.teamService.getTeamMemberById(id).subscribe({
      next: (res) => {
        this.member = res;
        this.loading = false;   // ✅ stop spinner
      },
      error: () => {
        this.loading = false;   // ✅ stop spinner even on error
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


}
