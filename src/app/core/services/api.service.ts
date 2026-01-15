import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private readonly baseUrl = environment.apiEndpoint;

  constructor(
    private http: HttpClient,
    private localStorageService: LocalStorageService
  ) { }

  private get token(): string {
    return this.localStorageService.getLocalStorage('JwtToken') || '';
  }

  private get jsonHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json; charset=utf-8',
      'Accept': 'application/json',
      'Authorization': `Bearer ${this.token}`
    });
  }

  private get pdfHeaders(): HttpHeaders {
    return this.jsonHeaders; // Same headers; separate if you need different later
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    const errorMessage = error.error instanceof ErrorEvent
      ? `Client Error: ${error.error.message}`
      : `Server Error: ${error.status} ${error.error?.responseMessage || error.message}`;

    console.error('HTTP Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  get<T>(endpoint: string, params?: any): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}${endpoint}`, { headers: this.jsonHeaders, params })
      .pipe(catchError(this.handleError));
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}${endpoint}`, body, { headers: this.jsonHeaders })
      .pipe(catchError(this.handleError));
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}${endpoint}`, body, { headers: this.jsonHeaders })
      .pipe(catchError(this.handleError));
  }

  delete<T>(endpoint: string, params?: any): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}${endpoint}`, { headers: this.jsonHeaders, params })
      .pipe(catchError(this.handleError));
  }

  downloadPdf(endpoint: string, params?: any): Observable<Blob> {
    return this.http.get(`${this.baseUrl}${endpoint}`, {
      headers: this.pdfHeaders,
      params,
      responseType: 'blob'
    }).pipe(catchError(this.handleError));
  }

  postDownloadPdf(endpoint: string, body?: any): Observable<Blob> {
    return this.http.post(`${this.baseUrl}${endpoint}`, body, {
      headers: this.pdfHeaders,
      responseType: 'blob'
    }).pipe(catchError(this.handleError));
  }
}
