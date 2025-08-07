import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/auth'
  constructor(
    private http: HttpClient
  ) { }
  login(credentials: { email: string, password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials)
  }

  register(user: { fullname: string, email: string, password: string, birthday: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, user);
  }
}
