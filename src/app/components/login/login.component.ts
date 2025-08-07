import { Component } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  providers: [AuthService],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login() {

    this.authService.login({ email: this.email, password: this.password }).subscribe(response => {
      console.log(response)
      localStorage.setItem('token', response.token);
      this.router.navigate(['/profile']);
    })
  }
}
