import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class PublicGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    debugger;
    const token = localStorage.getItem('JwtToken');
    if (token && !this.isTokenExpired(token)) {
      // If token is valid, redirect to dashboard
      this.router.navigate(['/dashboard/client-management']);
      return false;
    }
    return true; // Allow access to guest page
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp < Math.floor(Date.now() / 1000);
    } catch {
      return true;
    }
  }
}
