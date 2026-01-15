import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SampleApiService {
  constructor(private http: HttpClient) { }

  getSampleData(): Observable<any> {
    // Replace with a real API endpoint or use a mock API like https://jsonplaceholder.typicode.com
    return this.http.get('https://jsonplaceholder.typicode.com/posts');
  }
}