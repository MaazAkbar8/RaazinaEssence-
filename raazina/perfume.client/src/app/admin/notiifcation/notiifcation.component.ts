import { Component, OnInit } from '@angular/core';
import { Contact } from '../../models/Contact';
import { ContactService } from '../../services/Contact.service';

@Component({
  selector: 'app-notiifcation',
  templateUrl: './notiifcation.component.html',
  styleUrl: './notiifcation.component.css'
})
export class NotiifcationComponent implements OnInit {

  messages: Contact[] = [];
  
  error = '';


  currentPage = 1;
  pageSize = 6;
  totalCount = 0;
  totalPages = 0;

  loading = false;
  constructor(private contactService: ContactService) { }

  ngOnInit(): void {
    this.loadMessages();
  }

  


  loadMessages(): void {
    console.log('🔵 LOAD TEAMS START');
    console.log('🔵 Page:', this.currentPage);

    this.loading = true;

    this.contactService.getAllMessages(this.currentPage, this.pageSize)
      .subscribe({
        next: (res) => {
          console.log('🟢 RAW TEAM RESPONSE 👉', res);

          // ✅ THIS IS THE FIX
          this.messages= res.data ?? [];
          this.totalCount = res.totalCount ?? 0;

          this.totalPages = Math.ceil(this.totalCount / this.pageSize);

          console.log('🟢 Teams Loaded 👉', this.messages.length);
          console.log('🟢 Total Records 👉', this.totalCount);

          this.loading = false;
        },
        error: (err) => {
          console.error('🔴 TEAM API ERROR', err);
          this.messages = [];
          this.loading = false;
        }
      });
  }


  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadMessages();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadMessages();
    }
  }


  deleteMessage(id: number, index: number) {
    if (!confirm("Are you sure you want to delete this message?")) return;

    this.contactService.deleteMessage(id).subscribe({
      next: () => {
        // remove row instantly
        this.messages.splice(index, 1);

        // 🔥 reload unread badge count from API
        this.contactService.loadMessageCount();

        alert("Message deleted successfully");
      },
      error: (err) => {
        console.error(err);
        alert("Failed to delete message");
      }
    });
  }

}
