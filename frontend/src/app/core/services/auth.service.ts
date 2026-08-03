import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthRequest, AuthResponse, RegisterRequest } from '../models/auth.model';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly apiUrl = '/api/v1/auth';
  readonly currentEmail = signal<string | null>(this.tokenService.getEmail());

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/register`, request)
      .pipe(tap((response) => this.storeSession(response)));
  }

  login(request: AuthRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/authenticate`, request)
      .pipe(tap((response) => this.storeSession(response)));
  }

  logout(): void {
    this.tokenService.clear();
    this.currentEmail.set(null);
  }

  isAuthenticated(): boolean {
    return !!this.tokenService.getToken();
  }

  private storeSession(response: AuthResponse): void {
    this.tokenService.setSession(response.token, response.email);
    this.currentEmail.set(response.email);
  }
}
