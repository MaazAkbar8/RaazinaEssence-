
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/Auth.service';


@Component({
  selector: 'app-resit-pass',
  templateUrl: './resit-pass.component.html',  // <-- match actual file name
  styleUrls: ['./resit-pass.component.css']
})
export class ResetPasswordComponent implements OnInit {
  token: string = '';
  newPassword: string = '';
  message: string = '';

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Get token from URL query params
    this.route.queryParams.subscribe(params => {
      this.token = params['token'];
      if (!this.token) {
        this.message = 'Invalid or missing token.';
      }
    });
  }

  submitReset() {
    if (!this.token) {
      this.message = 'Token is missing.';
      return;
    }

    this.authService.resetPassword(this.token, this.newPassword)
      .subscribe({
        next: (res: any) => {
          this.message = res.message || 'Password reset successful!';
          setTimeout(() => this.router.navigate(['/login']), 3000);
        },
        error: err => {
          console.error("Reset password error:", err);
          this.message = err.error || 'Invalid token or something went wrong';
        }
      });
  }
}
