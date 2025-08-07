import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { user } from '../../models/user.model';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  providers: [AuthService],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  user = new user()
  email: string = '';
  password: string = '';
  name: string = '';
  birthday: string = '';

  constructor(private authService: AuthService) { }
  register() {
    this.authService.register({ fullname: this.name, email: this.email, password: this.password, birthday: this.birthday }).subscribe(response => {
      console.log(response)
    })
  }
}
