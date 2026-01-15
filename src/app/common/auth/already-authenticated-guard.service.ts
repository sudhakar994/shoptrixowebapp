import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AlreadyAuthenticatedGuardService {
constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('JwtToken');
    if (token && !this.isTokenExpired(token)) {
      this.router.navigate(['/dashboard/builder']);
      return false;
    }
    return true; // allow to visit login/signup if not logged in
  }
  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp;
      const now = Math.floor(Date.now() / 1000);
      return expiry < now;
    } catch (error) {
      return true;
    }
  }
}
