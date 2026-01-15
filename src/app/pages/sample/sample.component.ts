import { Component } from '@angular/core';
import { SampleApiService } from '../../core/services/sampleapi.service';
import { CommonModule } from '@angular/common';
import { LoaderService } from '../../core/services/loader.service';

@Component({
    selector: 'app-sample',
    imports: [CommonModule],
    template: `
    <button (click)="fetchData()">Fetch Data</button>
    <div *ngIf="data">
      <h3>API Response:</h3>
      <pre>{{ data | json }}</pre>
    </div>
  `
})
export class SampleComponent {
    data: any;

    constructor(private sampleApiService: SampleApiService, private loaderService: LoaderService) { }

    ngOnInit(): void {
        // this.loaderService.show();
        // Optionally, you can fetch data on component initialization
        this.fetchData();
    }

    fetchData(): void {
        this.sampleApiService.getSampleData().subscribe({
            next: (response) => {
                this.data = response;
            },
            error: (error) => {
                console.error('Error fetching data:', error);
            }
        });
    }
}