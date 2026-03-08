import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/Auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {

 

  menuActive = false;
  scrolled = false;

  isLoggedIn = false;
  constructor(
    private router: Router,
    public authService: AuthService,

  ) {
     

  }
  ngOnInit() {
    this.authService.initializeAuth();

    this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });
  }

 
  toggleMenu() {
    this.menuActive = !this.menuActive;
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrolled = window.scrollY > 50;
  }

  scrollTo(event: Event, sectionId: string) {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    this.menuActive = false;
  }

  goToLogin() { this.router.navigate(['/register']); }
  goToSignup() { this.router.navigate(['/register']); }

  logout() {
    this.authService.logout().subscribe(() => {
      this.isLoggedIn = false; 
      alert('Logged out');

      this.router.navigate(['/register']);
      
    });
  }

  scrollOrNavigate(sectionId: string) {
    if (this.router.url === '/') {
      this.scroll(sectionId);
    } else {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => this.scroll(sectionId), 50);
      });
    }
  }

  private scroll(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
