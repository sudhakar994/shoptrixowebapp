import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-addnewclient',
  imports: [ButtonModule,FormsModule],
  templateUrl: './addnewclient.component.html',
  styleUrl: './addnewclient.component.scss'
})
export class AddnewclientComponent {
  clientDialogVisible=false;
client = {
    name: '',
    email: '',
    company: '',
    ga4Connected: false,
    metaConnected: false,
    gscConnected: false
  };

  connectGA4() {
    // TODO: OAuth flow trigger
    console.log('Connecting GA4...');
    this.client.ga4Connected = true;
  }

  connectMeta() {
    console.log('Connecting Meta...');
    this.client.metaConnected = true;
  }

  connectGSC() {
    console.log('Connecting GSC...');
    this.client.gscConnected = true;
  }

  saveClient() {
    console.log('Client saved:', this.client);
  }
}
