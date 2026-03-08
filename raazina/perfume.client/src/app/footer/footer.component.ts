import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  sendEmail() {
    // This opens the email client in a new tab/window reliably
    window.open("mailto:raazina7@gmail.com");
  }


   
}
