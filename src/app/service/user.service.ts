import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/user'
  constructor(
    private http: HttpClient
  ) { }
  getUserProfile(): Observable<any> {
    const token = localStorage.getItem('token'); // Asegúrate de almacenar el token de autenticación en el localStorage después de iniciar sesión
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`${this.apiUrl}/profile`, { headers })
  }
}
