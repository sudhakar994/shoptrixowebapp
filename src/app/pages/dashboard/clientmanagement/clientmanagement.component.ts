import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'app-clientmanagement',
  templateUrl: './clientmanagement.component.html',
  styleUrls: ['./clientmanagement.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    FormsModule,
    ReactiveFormsModule,
    DialogModule,
    InputTextModule,
    TooltipModule,
    BadgeModule
  ]
})
export class ClientmanagementComponent implements OnInit {
  ishowAddClient: boolean = false;
  clientForm!: FormGroup;
  submitted: boolean = false;
  searchTerm: string = '';
  integrationFilter: 'all' | 'ga4' | 'meta' | 'gsc' = 'all';

  // Data
  clients: Client[] = [];
  filteredClients: Client[] = [];

  // For p-table expandable rows
  expandedClients: { [key: number]: boolean } = {};

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();

    // Example sample data with campaigns, integrations and performance metrics
    this.clients = [
      {
        id: 1,
        name: 'Acme Corporation',
        email: 'contact@acme.com',
        ga4: true,
        meta: true,
        gsc: false,
        lastReport: '2024-01-15',
        status: 'active',
        lastActivity: new Date('2024-01-15'),
        campaigns: [
          {
            name: 'Website Redesign',
            domain: 'acme.com',
            integrations: { ga4: true, meta: false, gsc: false },
            metrics: { impressions: 12000, clicks: 540, ctr: 4.5 },
            lastSynced: new Date('2024-01-14T10:00:00'),
            syncStatus: 'ok'
          },
          {
            name: 'Black Friday Ads',
            domain: 'shop.acme.com',
            integrations: { ga4: true, meta: true, gsc: false },
            metrics: { impressions: 65000, clicks: 5200, ctr: 8.0 },
            lastSynced: new Date('2024-01-15T08:30:00'),
            syncStatus: 'ok'
          }
        ]
      },
      {
        id: 2,
        name: 'Global Tech',
        email: 'info@globaltech.com',
        ga4: true,
        meta: false,
        gsc: true,
        lastReport: '2024-01-10',
        status: 'active',
        lastActivity: new Date('2024-01-10'),
        campaigns: [
          {
            name: 'Product Launch',
            domain: 'globaltech.com',
            integrations: { ga4: true, meta: false, gsc: true },
            metrics: { impressions: 23000, clicks: 1850, ctr: 8.04 },
            lastSynced: new Date('2024-01-09T09:00:00'),
            syncStatus: 'warning' // e.g. token near expiry
          }
        ]
      },
      {
        id: 3,
        name: 'Startup Innovations',
        email: undefined,
        ga4: false,
        meta: true,
        gsc: false,
        lastReport: undefined,
        status: 'inactive',
        lastActivity: new Date('2023-12-01'),
        campaigns: [
          {
            name: 'Organic SEO',
            domain: 'startupinnovations.com',
            integrations: { ga4: false, meta: false, gsc: true },
            metrics: { impressions: 5000, clicks: 200, ctr: 4.0 },
            lastSynced: new Date('2023-12-01T11:00:00'),
            syncStatus: 'failed'
          }
        ]
      }
    ];

    this.filteredClients = [...this.clients];
  }

  initForm(): void {
    this.clientForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      company: [''],
      // top-level client integration toggles (optional)
      ga4Connected: [false],
      metaConnected: [false],
      gscConnected: [false],
      // campaigns FormArray
      campaigns: this.fb.array([])
    });
  }

  // convenience getter for form controls
  get f() {
    return this.clientForm.controls;
  }

  // campaigns FormArray helpers
  get campaignsFormArray(): FormArray {
    return this.clientForm.get('campaigns') as FormArray;
  }

  newCampaignFormGroup(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required]],
      domain: ['', [Validators.required]],
      ga4: [false],
      meta: [false],
      gsc: [false]
    });
  }

  addCampaignToForm(): void {
    this.campaignsFormArray.push(this.newCampaignFormGroup());
  }

  removeCampaignFromForm(index: number): void {
    this.campaignsFormArray.removeAt(index);
  }

  // Add client modal open
  addNewClient(): void {
    this.submitted = false;
    // reset form and ensure at least one campaign row to start
    this.clientForm.reset();
    // clear campaigns FormArray
    while (this.campaignsFormArray.length) { this.campaignsFormArray.removeAt(0); }
    this.addCampaignToForm();
    this.ishowAddClient = true;
  }

  saveClient(): void {
    this.submitted = true;
    if (this.clientForm.invalid) {
      return;
    }

    const newId = this.clients.length ? Math.max(...this.clients.map(c => c.id)) + 1 : 1;

    // convert campaigns form array into campaign objects with default metrics & health
    const campaigns = this.campaignsFormArray.controls.map(ctrl => {
      const val = ctrl.value;
      return {
        name: val.name,
        domain: val.domain,
        integrations: { ga4: !!val.ga4, meta: !!val.meta, gsc: !!val.gsc },
        metrics: { impressions: 0, clicks: 0, ctr: 0 },
        lastSynced: undefined,
        syncStatus: 'failed' as SyncStatus
      } as Campaign;
    });

    const clientPayload: Client = {
      id: newId,
      name: this.clientForm.value.name,
      email: this.clientForm.value.email,
      company: this.clientForm.value.company,
      ga4: !!this.clientForm.value.ga4Connected,
      meta: !!this.clientForm.value.metaConnected,
      gsc: !!this.clientForm.value.gscConnected,
      lastReport: undefined,
      status: 'active',
      lastActivity: new Date(),
      campaigns
    };

    this.clients.unshift(clientPayload);
    this.filterClients();
    this.ishowAddClient = false;
  }

  // Stats helpers
  getActiveIntegrationsCount(): number {
    return this.clients.reduce((count, client) => {
      return count + [client.ga4, client.meta, client.gsc].filter(Boolean).length;
    }, 0);
  }

  getTotalCampaignsCount(): number {
    return this.clients.reduce((sum, c) => sum + (c.campaigns?.length || 0), 0);
  }

  getRecentReportsCount(): number {
    const thirtyDaysAgo = new Date(); thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return this.clients.filter(client => client.lastActivity && client.lastActivity > thirtyDaysAgo).length;
  }

  // Search & Filters
  filterClients(): void {
    const term = this.searchTerm?.trim().toLowerCase() || '';
    this.filteredClients = this.clients.filter(client => {
      const matchesTerm = !term || client.name.toLowerCase().includes(term) || (client.email && client.email.toLowerCase().includes(term));
      const matchesIntegration = this.integrationFilter === 'all'
        ? true
        : client.campaigns.some(c => (this.integrationFilter === 'ga4' && c.integrations.ga4)
                              || (this.integrationFilter === 'meta' && c.integrations.meta)
                              || (this.integrationFilter === 'gsc' && c.integrations.gsc));
      return matchesTerm && matchesIntegration;
    });
  }

  setIntegrationFilter(filter: 'all' | 'ga4' | 'meta' | 'gsc'): void {
    this.integrationFilter = filter;
    this.filterClients();
  }

  // UI helpers
  getInitials(name?: string): string {
    if (!name) return 'NA';
    return name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2);
  }

  getClientStatus(client: Client): string {
    return client.status || 'active';
  }

  getStatusClass(client: Client): string {
    const status = this.getClientStatus(client).toLowerCase();
    if (status === 'active') return 'bg-green-100 text-green-800';
    if (status === 'inactive') return 'bg-red-100 text-red-800';
    if (status === 'pending') return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  }

  // Determine integration badge class for campaign integrations
  getIntegrationBadgeClass(active: boolean): string {
    return active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600';
  }

  // Integration health derived from syncStatus
  getHealthBadgeClass(syncStatus: SyncStatus | undefined): string {
    switch (syncStatus) {
      case 'ok': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  // Simulate syncing campaign data (would call API in real product)
  syncCampaign(client: Client, campaign: Campaign): void {
    // mark as syncing (quick UI optimistic update)
    campaign.syncStatus = 'ok';
    campaign.lastSynced = new Date();

    // fake metric update (in real app you'd fetch from integrations)
    campaign.metrics.impressions = Math.floor((campaign.metrics.impressions || 0) + Math.random() * 2000);
    campaign.metrics.clicks = Math.floor((campaign.metrics.clicks || 0) + Math.random() * 200);
    campaign.metrics.ctr = campaign.metrics.impressions ? +(campaign.metrics.clicks / campaign.metrics.impressions * 100).toFixed(2) : 0;

    // update client's lastActivity
    client.lastActivity = new Date();
  }

  // View report for campaign (navigate or open dialog)
  viewCampaignReport(client: Client, campaign: Campaign): void {
    console.log('Open reports for', client.name, campaign.name);
    // TODO: navigate to campaign-level report page
  }

  // Edit client (placeholder)
  editClient(client: Client): void {
    console.log('Edit client', client);
    // TODO: prefill form and open dialog for edit
  }

  // Expand/collapse row
  toggleExpand(client: Client): void {
    this.expandedClients[client.id] = !this.expandedClients[client.id];
  }

  // Helper to compute health label
  healthLabel(syncStatus: SyncStatus | undefined): string {
    if (!syncStatus) return 'Unknown';
    if (syncStatus === 'ok') return 'Healthy';
    if (syncStatus === 'warning') return 'Warning';
    return 'Failed';
  }
}

type SyncStatus = 'ok' | 'warning' | 'failed';

interface Client {
  id: number;
  name: string;
  email?: string;
  company?: string;
  ga4: boolean;
  meta: boolean;
  gsc: boolean;
  lastReport?: string;
  status?: string;
  lastActivity?: Date;
  campaigns: Campaign[];
}

interface Campaign {
  name: string;
  domain: string;
  integrations: { ga4: boolean; meta: boolean; gsc: boolean; };
  metrics: { impressions: number; clicks: number; ctr: number; };
  lastSynced?: Date;
  syncStatus?: SyncStatus;
}
