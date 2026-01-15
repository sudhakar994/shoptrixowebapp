import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoaderComponent } from './app/core/loader/loader.component';
import { AlertHostComponent } from './app/core/alert/alert-host/alert-host.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule,AlertHostComponent, LoaderComponent],
    templateUrl: './app.component.html'
})
export class AppComponent { }
