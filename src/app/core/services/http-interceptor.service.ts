import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, retry, throwError } from 'rxjs';
import { LoaderService } from './loader.service';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { AlertService } from '../alert/alert.service';
import { AlertMessages } from '../alert/alert-messages';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class HttpInterceptorService implements HttpInterceptor {

  private readonly maxRetryAttempts = 3;

  constructor(
    private loaderService: LoaderService,
    private alertService: AlertService,
    private router: Router
  ) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    // Show loader before the API call starts
    this.loaderService.show();

    return next.handle(request).pipe(
      retry({
        count: this.maxRetryAttempts,
        delay: (error, retryCount) => {
          if (this.isRetryableError(error)) {
            this.alertService.showAlert(AlertMessages.Warning.RetryNetwork + ` (${retryCount + 1}/${this.maxRetryAttempts})`, 'warn');
          }
          return throwError(() => error);
        }
      }),
      catchError((error: HttpErrorResponse) => this.handleError(error)),
      finalize(() => this.loaderService.hide()) // Hide loader after request completes
    );
  }

  private isRetryableError(error: HttpErrorResponse): boolean {
    // Retry network-related errors
    return error.status === 0 || error.status === 503;
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unexpected error occurred.';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client-side error: ${error.error.message}`;
      this.alertService.showAlert(errorMessage, 'error');
    } else {
      // Server-side error
      const apiError = error.error as { ResponseCode: number; ResponseMessage: string; ResponseDetails: string };
      switch (error.status) {
        case 401:
        case 0:
          this.handleUnauthorized(apiError?.ResponseDetails);
          break;
        case 400:
          this.alertService.showAlert(apiError?.ResponseMessage || AlertMessages.Error.BadRequest, 'warn');
          break;
        case 404:
          this.alertService.showAlert(apiError?.ResponseMessage || AlertMessages.Error.NotFound, 'info');
          break;
        case 422:
          this.alertService.showAlert(apiError?.ResponseMessage || AlertMessages.Error.ValidationError, 'warn');
          break;
        case 500:
          this.alertService.showAlert(apiError?.ResponseMessage || AlertMessages.Error.ServerError, 'error');
          break;
        default:
          this.alertService.showAlert(apiError?.ResponseMessage || errorMessage, 'error');
          break;
      }
    }

    return throwError(() => new Error(error.error?.ResponseMessage || errorMessage));
  }

  private handleUnauthorized(details: string): void {
    // You can clear local storage here if needed
    // this.localstorageService.deleteAllLocalStorage();
    this.router.navigate(['/login']);
    this.alertService.showAlert(AlertMessages.Error.Unauthorized + ` ${details}`, 'error');
  }
}
