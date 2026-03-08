import { Component, Renderer2 } from '@angular/core';
import { TotalOrderService } from '../services/total-order.service';
import { ContactService } from '../../services/Contact.service';


@Component({
  selector: 'app-adminsite',
  templateUrl: './adminsite.component.html',
  styleUrl: './adminsite.component.css'
})
export class AdminsiteComponent {
  isCollapsed = false;
  isDarkMode = false;
  unreadCount = 0;
  orderCount = 0;

  constructor(private renderer: Renderer2, private orderService: TotalOrderService, private contactService: ContactService) { }

  ngOnInit(): void {
    // 🔔 MESSAGE BADGE
    this.contactService.unreadCount$
      .subscribe(count => {
        this.unreadCount = count;
      });

    // INITIAL LOAD
    this.contactService.loadMessageCount();

    // 🛒 ORDER BADGE
    this.orderService.orderCount$
      .subscribe(count => {
        this.orderCount = count;
      });

    // 🔥 THIS LINE WAS MISSING / NOT EXECUTING
    this.orderService.loadOrderCount();
  }




  onTotalOrderClick() {
    this.orderService.reset(); // hide badge
  }


  // Called by the menu button in the header
  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
    console.log('toggleSidebar:', this.isCollapsed);
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;

    const wrapper = document.querySelector('.admin-wrapper');
    if (this.isDarkMode) {
      wrapper?.classList.add('dark-mode');
    } else {
      wrapper?.classList.remove('dark-mode');
    }

    console.log('Dark mode toggled:', this.isDarkMode);
  }


  
}
