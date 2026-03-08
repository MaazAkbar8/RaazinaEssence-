import { Component, OnInit } from '@angular/core';
import { AddTeamService } from '../services/addteam.service';
import { Team } from '../models/Addteam.models';

 

@Component({
  selector: 'app-add-team',
  templateUrl: './add-team.component.html',
  styleUrl: './add-team.component.css'
})
export class AddTeamComponent implements OnInit {

  teamMembers: Team[] = [];
  showModal: boolean = false;
  editMode: boolean = false;
  editIndex: number = -1;


  currentPage = 1;
  pageSize = 6;
  totalCount = 0;
  totalPages = 0;

  loading = false;

  // Model for the form
  teamModel: Team = {
    id: 0,
    image: '',
    title: '',
    description: ''
  };

  selectedFile: File | null = null;

  constructor(private teamService: AddTeamService) { }

  ngOnInit(): void {
    this.loadTeams();
  }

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


 

  openModal(): void {
    this.editMode = false;

    this.teamModel = {
      id: 0,
      title: '',
      description: '',
      image: ''
    };

    this.showModal = true;
  }

  // Close modal
  closeModal(): void {
    this.showModal = false;
  }

  // Reset form
  resetForm(): void {
    this.teamModel = {
      id: 0,
      image: '',
      title: '',
      description: ''
    };
    this.selectedFile = null;
  }

  // Handle file selection
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.teamModel.image = reader.result as string;
    };

    reader.readAsDataURL(file);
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
  // Save team member (add or edit)
  saveTeamMember(): void {
    if (!this.teamModel.title || !this.teamModel.description) {
      alert('Please fill all required fields.');
      return;
    }

    if (this.teamModel.image.startsWith('data:')) {
      this.teamService.uploadMedia(this.teamModel.image, 'team')
        .subscribe({
          next: (res: any) => {
            this.teamModel.image = res.url; // save URL only
            this.saveTeamMemberToDb();
          },
          error: (err) => {
            console.error(err);
            alert('Upload failed');
          }
        });
    } else {
      this.saveTeamMemberToDb();
    }
  }


  saveTeamMemberToDb(): void {
    if (this.editMode) {
      this.teamService.updateTeamMember(this.teamModel.id, this.teamModel)
        .subscribe(res => {
          alert('Updated Successfully');
          this.closeModal();
          this.loadTeams();
        });
    } else {
      this.teamService.addTeamMember(this.teamModel)
        .subscribe(res => {
          alert('Saved Successfully');
          this.closeModal();
          this.loadTeams();
        });
    }
  }

  // Edit member
  editTeamMember(team: Team, index: number): void {
    this.editMode = true;
    this.editIndex = index;
    this.teamModel = { ...team };
    this.showModal = true;
  }


  deleteTeamMember(member: Team | null): void {
    if (!member || member.id == null) {
      alert('Invalid team member');
      return;
    }

    if (!confirm('Are you sure you want to delete?')) return;

    this.teamService.deleteTeamMember(member.id).subscribe({
      next: () => {  // no res object
        this.teamMembers = this.teamMembers.filter(m => m.id !== member.id);
        console.log('Team member deleted successfully');
      },
      error: (err) => {
        console.error('Delete failed', err);
        alert('Failed to delete team member');
      }
    });
  }






}
