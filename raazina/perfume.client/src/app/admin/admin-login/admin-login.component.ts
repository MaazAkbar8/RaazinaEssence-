import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AdminloginService } from '../../services/Adminlogin.service';
 

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css'] // 🔴 MUST exist
})
export class AdminLoginComponent {

  email = '';
  password = '';
  error = '';
  errorMessage: string = '';

  @Output() loginResult = new EventEmitter<boolean>();

  @Output() loginSuccess = new EventEmitter<void>();
  constructor(
    private adminService: AdminloginService,
    private router: Router
  ) { }
  onLogin() {
    console.log('onLogin called', this.email, this.password);

    if (!this.email || !this.password) {
      console.log('Email or password missing');
      this.errorMessage = 'Email and password are required';
      return;
    }

    console.log('Calling auth.login()');
    this.adminService.login(this.email, this.password).subscribe({
      next: (res: any) => { // make sure res type is any
        console.log("Login response received:", res);

        if (res?.message === "Login successful") {
          console.log("Navigating to main site...");
          this.router.navigate(['/admin/site']);
 
        } else {
          console.log("Login failed:", res?.message || "Unknown error");
          this.errorMessage = res?.message || "Login failed";
        }
      },
      error: (err: any) => {
        console.log("Login failed:", err.error?.Message || err.message);
        this.errorMessage = err.error?.Message || "Server error";
      },
      complete: () => {
        console.log("Login Observable complete");
      }
    });
  }

 


  
  



  

}
