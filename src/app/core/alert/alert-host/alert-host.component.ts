import { Component } from '@angular/core';
import { ConfirmPopup } from 'primeng/confirmpopup';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-alert-host',
  imports: [ToastModule, ConfirmPopup],
  templateUrl: './alert-host.component.html',
  styleUrl: './alert-host.component.scss'
})
export class AlertHostComponent {

}
