import { Component, inject } from '@angular/core';
import { LoaderService } from '../services/loader.service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-loader',
  imports: [ProgressSpinnerModule,CommonModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent {
  isLoading = inject(LoaderService).isLoading$;


}
