import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-clientonboarding',
  imports: [CommonModule,
    FormsModule,
    ReactiveFormsModule,

    // ✅ PrimeNG Required Modules
    ButtonModule,
    TagModule,
    MessageModule  ],
  templateUrl: './clientonboarding.component.html',
  styleUrl: './clientonboarding.component.scss'
})
export class ClientonboardingComponent {
inviteForm: any; // ✅ declare only

  constructor(private fb: FormBuilder) {
    this.inviteForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      domain: ['', Validators.required],
    });
  }

  integrations = [
    { name: 'Google Analytics (GA4)', key: 'ga4', connected: false },
    { name: 'Google Ads', key: 'googleAds', connected: false },
    { name: 'Google Search Console', key: 'gsc', connected: false },
    { name: 'Meta / Facebook Ads', key: 'meta', connected: false },
    { name: 'TikTok Ads', key: 'tiktok', connected: false },
    { name: 'LinkedIn Ads', key: 'linkedin', connected: false },
  ];

  inviteCreated = false;
  inviteLink = '';
  copied = false;

  connectIntegration(item: any) {
    item.connected = !item.connected;
  }

  createInvite() {
    if (this.inviteForm.invalid) {
      this.inviteForm.markAllAsTouched();
      return;
    }

    const selected = this.integrations.filter((x) => x.connected).map((x) => x.name);
    console.log('Invite created for:', this.inviteForm.value);
    console.log('Selected integrations:', selected);

    this.inviteCreated = true;
    this.inviteLink = 'https://youragencyapp.com/invite/ABC123XYZ';
  }

  copyInvite() {
    navigator.clipboard.writeText(this.inviteLink);
    this.copied = true;
    setTimeout(() => (this.copied = false), 2500);
  }
}
