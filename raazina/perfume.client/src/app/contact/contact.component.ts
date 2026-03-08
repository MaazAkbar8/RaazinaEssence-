import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ContactService } from '../services/Contact.service';
import { Contact } from '../models/Contact';
 

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  constructor(private contactService: ContactService) { }

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    const contact: Contact = {
      fullName: form.value.name,
      email: form.value.email,
      subject: form.value.subject,
      message: form.value.message
    };

    this.contactService.sendMessage(contact).subscribe({
      next: () => {
        alert('Message sent successfully');
        form.resetForm();
      },
      error: (err) => {
        console.error('Server Error:', err);
        alert('Failed to send message. Check console for details.');
      }
    });
  }

}
