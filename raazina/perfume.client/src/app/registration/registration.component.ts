import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/Auth.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent implements OnInit {

  issignup = true;
  isLogin = true;
  isForgotPassword: boolean = false;

  signupModel = {
    fullName: '',
    email: '',
    password: ''
  };

  loginModel = {
    email: '',
    password: ''
  };
  // forgot 
  forgotEmail: string = '';
  message: string = '';

  

  isLoggedIn = false;
  constructor(private route: ActivatedRoute, private authService: AuthService, private router: Router) {

    this.authService.isLoggedIn$.subscribe(isLogged => {
      if (isLogged) {
        this.router.navigate(['/']);
      }
    });

   

  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.isLogin = params['type'] === 'login';
    });
  }

  toggleForm(event: Event) {
    event.preventDefault(); // Prevent default link behavior
    this.isLogin = !this.isLogin; // Toggle form
  }


  //forgot password logic

  showLogin(event?: Event) {
    if (event) {
      event.preventDefault();
    }

    this.isLogin = true;
    this.isForgotPassword = false;
  }

  // Show Signup form
  showSignup(event?: Event) {
    if (event) event.preventDefault();
    this.isLogin = false;
    this.isForgotPassword = false;
  }

  showForgotPassword(event: Event) {
    event.preventDefault();          // Prevent page reload
    this.isForgotPassword = true;
  }



  submitForgotPassword() {
    if (!this.forgotEmail) return;

    this.authService.forgotPassword(this.forgotEmail).subscribe({
      next: (res: any) => this.message = res.message,
      error: (err) => this.message = "Something went wrong, please try again later."
    });
  }

 


  backToLogin(event: Event) {
    event.preventDefault();
    this.isForgotPassword = false;
    this.isLogin = true;
  }


  /*onLogin() {
    this.authService.login(this.loginModel).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => alert(err.error?.text || 'Login failed')
    });
  }*/

  onSignup() {
    this.authService.signup(this.signupModel).subscribe({
      next: (res: any) => {
        alert(res.message);   // Registration successful
        this.isLogin = true;
      },
      error: (err) => {
        // 🔥 Handle backend message correctly
        if (err.status === 400) {
          const message =
            typeof err.error === 'string'
              ? err.error
              : err.error?.message || 'Email already exists';

          alert(message);
        } else {
          alert('Something went wrong. Please try again.');
        }
      }
    });
  }


  onLogin() {
    this.authService.login(this.loginModel).subscribe({
      next: (res) => {
        alert('Login successful');

        // refresh whole site after 3 seconds
        setTimeout(() => {
          window.location.reload();
        }, 3000);
      },
      error: (err) => {
        alert(err.error?.message || 'Login failed');
      }
    });
  }


 
   


}
