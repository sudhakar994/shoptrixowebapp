import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

  setLocalStorage(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  getLocalStorage(key: string): string | null {
    const value = localStorage.getItem(key);
    return value !== null ? value : null;
  }

  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  clearStorage(keys: string[]): void {
    keys.forEach(key => localStorage.removeItem(key));
  }

  clearAllStorage(): void {
    localStorage.clear();
  }
}
