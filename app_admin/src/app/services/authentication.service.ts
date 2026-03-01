import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from '../services/trip-data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  authResp: AuthResponse = new AuthResponse();

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService
  ) {}

  // Get our token from Storage.
  public getToken(): string {
    let out: string | null;
    out = this.storage.getItem('travlr-token');

    if (!out) {
      return '';
    }

    return out;
  }

  // Save our token to Storage.
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  // Logout and remove JWT from Storage.
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  // Return true only if token exists and has not expired.
  public isLoggedIn(): boolean {
    const token: string = this.getToken();

    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > (Date.now() / 1000);
    }

    return false;
  }

  // Return the current user's identity from token payload.
  public getCurrentUser(): User {
    const token: string = this.getToken();
    const { email, name } = JSON.parse(atob(token.split('.')[1]));
    return { email, name } as User;
  }

  public login(user: User, passwd: string): void {
    this.tripDataService.login(user, passwd).subscribe({
      next: (value: any) => {
        const token = this.extractToken(value);
        if (token) {
          this.authResp.token = token;
          this.saveToken(token);
        }
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
  }

  public register(user: User, passwd: string): void {
    this.tripDataService.register(user, passwd).subscribe({
      next: (value: any) => {
        const token = this.extractToken(value);
        if (token) {
          this.authResp.token = token;
          this.saveToken(token);
        }
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
  }

  private extractToken(value: unknown): string {
    if (!value) {
      return '';
    }

    if (typeof value === 'string') {
      return value;
    }

    if (typeof value === 'object' && value !== null && 'token' in value) {
      const token = (value as { token?: unknown }).token;
      return typeof token === 'string' ? token : '';
    }

    return '';
  }
}
