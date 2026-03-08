import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface AuthResponse{
  token:string,
  user: {
    username: string,
    id: string
  }
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API = 'http://localhost:3000/api/auth'

  constructor(private http: HttpClient){}

  register(username: string, password: string): Observable<void>{
    return this.http.post<void>(`${this.API}/register`, {username, password})
  }

  login(username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API}/login`, { username, password });
  }
}
