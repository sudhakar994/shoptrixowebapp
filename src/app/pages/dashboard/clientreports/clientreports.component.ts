import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { InputTextModule } from 'primeng/inputtext';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DialogModule } from 'primeng/dialog';
import { MultiSelectModule } from 'primeng/multiselect';

@Component({
  selector: 'app-clientreports',
  templateUrl: './clientreports.component.html',
  styleUrls: ['./clientreports.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AccordionModule,
    ButtonModule,
    TableModule,
    TooltipModule,
    InputTextModule,
    CalendarModule,
    DropdownModule,
    RadioButtonModule,
    DialogModule,
    MultiSelectModule
  ]
})
export class ClientreportsComponent implements OnInit {

  clients: Client[] = [];
  filteredClients: Client[] = [];
  searchTerm: string = '';
  dateRange: Date[] = [];
  selectedStatus: string | null = null;
  statusOptions = [{ label: 'Active', value: 'Active' }, { label: 'Inactive', value: 'Inactive' }, { label: 'Attention', value: 'Attention' }];
  selectedIntegrations: string[] = [];
  integrationOptions = ['GA4', 'Meta', 'GSC'];

  // Report Template & Download
  templates = [
    { id: 1, name: 'Monthly Performance' },
    { id: 2, name: 'SEO Summary' },
    { id: 3, name: 'Campaign Insights' }
  ];
  formats = ['PDF', 'Excel', 'CSV'];
  selectedTemplate: any = null;
  selectedFormat: string = 'PDF';
  showDownloadModal = false;
  currentCampaign: Campaign | null = null;

  // Bulk Download
  showBulkDownloadModal = false;
  bulkSelectedClient: Client | null = null;
  bulkSelectedTemplate: any = null;
  bulkSelectedFormat: string = 'PDF';

  constructor() {}

  ngOnInit(): void {
    this.clients = this.getSampleClients();
    this.filteredClients = [...this.clients]; // ensure filteredClients has data
  }

  // Sample data with domains and campaigns
  getSampleClients(): Client[] {
    return [
      {
        id: 1,
        name: 'ABC Corp',
        email: 'contact@abccorp.com',
        company: 'ABC Ltd',
        domains: [
          {
            id: 1,
            name: 'abc.com',
            status: 'Active',
            integrations: [
              { type: 'GA4', connected: true },
              { type: 'Meta', connected: false },
              { type: 'GSC', connected: true },
            ],
            campaigns: [
              { id: 1, name: 'SEO Campaign', type: 'SEO', status: 'Running', lastReport: '2025-10-20' },
              { id: 2, name: 'PPC Ads', type: 'PPC', status: 'Paused', lastReport: null },
            ],
          },
          {
            id: 2,
            name: 'xyz.com',
            status: 'Inactive',
            integrations: [
              { type: 'GA4', connected: false },
              { type: 'Meta', connected: true },
            ],
            campaigns: [
              { id: 3, name: 'Email Campaign', type: 'Email', status: 'Completed', lastReport: '2025-10-18' },
            ],
          },
        ],
      },
      {
        id: 2,
        name: 'Mega Solutions',
        email: 'info@megasolutions.com',
        company: 'Mega Solutions Ltd',
        domains: [
          {
            id: 3,
            name: 'mega.com',
            status: 'Active',
            integrations: [
              { type: 'GA4', connected: true },
              { type: 'Meta', connected: true },
              { type: 'GSC', connected: false },
            ],
            campaigns: [
              { id: 4, name: 'Social Campaign', type: 'Social', status: 'Running', lastReport: '2025-10-21' },
            ],
          },
        ],
      },
    ];
  }

  // Filters
  applyFilters(): void {
    this.filteredClients = this.clients.filter(client => {
      const matchesSearch = !this.searchTerm || client.name.toLowerCase().includes(this.searchTerm.toLowerCase()) || (client.email && client.email.toLowerCase().includes(this.searchTerm.toLowerCase()));
      const matchesStatus = !this.selectedStatus || client.domains.some(d => this.getClientStatus(d) === this.selectedStatus);
      const matchesIntegration = !this.selectedIntegrations.length || client.domains.some(d => d.integrations.some(i => i.connected && this.selectedIntegrations.includes(i.type)));
      const matchesDate = !this.dateRange.length || client.domains.some(d => d.campaigns.some(c => {
        if (!c.lastReport) return false;
        const reportDate = new Date(c.lastReport);
        return reportDate >= this.dateRange[0] && reportDate <= this.dateRange[1];
      }));
      return matchesSearch && matchesStatus && matchesIntegration && matchesDate;
    });
  }

  getClientStatus(domain: Domain): string {
    return domain.status !== 'Active' ? 'Attention' : 'Active';
  }

  getStatusClass(domain: Domain): string {
    return this.getClientStatus(domain) === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800';
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  // Single Campaign Actions
  openDownloadModal(campaign: Campaign) {
    this.currentCampaign = campaign;
    this.selectedTemplate = this.templates[0];
    this.selectedFormat = 'PDF';
    this.showDownloadModal = true;
  }

  downloadReport() {
    if (!this.currentCampaign || !this.selectedTemplate || !this.selectedFormat) return;
    console.log(`Downloading ${this.selectedTemplate.name} for ${this.currentCampaign.name} as ${this.selectedFormat}`);
    this.showDownloadModal = false;
  }

  // Bulk Actions
  openBulkDownloadModal(client: Client) {
    this.bulkSelectedClient = client;
    this.bulkSelectedTemplate = this.templates[0];
    this.bulkSelectedFormat = 'PDF';
    this.showBulkDownloadModal = true;
  }

  downloadBulkReport() {
    if (!this.bulkSelectedClient || !this.bulkSelectedTemplate || !this.bulkSelectedFormat) return;
    const campaigns = this.bulkSelectedClient.domains.flatMap(d => d.campaigns);
    console.log(`Downloading ${this.bulkSelectedTemplate.name} for ${campaigns.length} campaigns of ${this.bulkSelectedClient.name} as ${this.bulkSelectedFormat}`);
    this.showBulkDownloadModal = false;
  }
}

// Interfaces
interface Client {
  id: number;
  name: string;
  email?: string;
  company?: string;
  domains: Domain[];
}

interface Domain {
  id: number;
  name: string;
  status: string;
  campaigns: Campaign[];
  integrations: Integration[];
}

interface Campaign {
  id: number;
  name: string;
  type: string;
  status: string;
  lastReport?: string | null;
}

interface Integration {
  type: string;
  connected: boolean;
}
