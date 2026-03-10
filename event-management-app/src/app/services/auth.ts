import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(this.checkToken());

  constructor() { }

  private checkToken(): boolean {
    try {
      return !!localStorage.getItem('user_token');
    } catch {
      return false;
    }
  }

  isLoggedIn(): boolean {
    return this.loggedIn.value;
  }

  getAuthState(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  login(username: string): void {
    try {
      localStorage.setItem('user_token', 'mock-jwt-token');
      localStorage.setItem('user_name', username);
    } catch {
      // Ignore storage failures; keep auth state in memory.
    }
    this.loggedIn.next(true);
  }

  logout(): void {
    try {
      localStorage.removeItem('user_token');
      localStorage.removeItem('user_name');
    } catch {
      // Ignore storage failures.
    }
    this.loggedIn.next(false);
  }

  getUserName(): string | null {
    try {
      return localStorage.getItem('user_name');
    } catch {
      return null;
    }
  }
}
