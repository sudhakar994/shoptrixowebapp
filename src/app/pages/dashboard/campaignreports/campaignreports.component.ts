import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-campaignreports',
  templateUrl: './campaignreports.component.html',
  styleUrls: ['./campaignreports.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AccordionModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    TableModule,
    TooltipModule,
    CalendarModule,
    DropdownModule,
    ChartModule
  ]
})
export class CampaignreportsComponent implements OnInit {
  clients: Client[] = [];
  filteredClients: Client[] = [];
  searchTerm: string = '';
  integrationFilter: 'all' | 'ga4' | 'meta' | 'gsc' = 'all';
  dateRange: Date[] = [];
  selectedTemplate: string | null = null;
  showPreviewDialog = false;
  previewData: any;

  templates = [
    { label: 'Template 1', value: 'template1' },
    { label: 'Template 2', value: 'template2' },
    { label: 'Template 3', value: 'template3' },
  ];

  constructor() {}

  ngOnInit(): void {
    this.initData();
    this.filteredClients = [...this.clients];
  }

  initData() {
    this.clients = [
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
              { type: 'Meta', connected: true },
              { type: 'GSC', connected: true },
            ],
            campaigns: [
              { id: 1, name: 'SEO Campaign', type: 'SEO', status: 'Running', lastReport: '2025-10-20' },
              { id: 2, name: 'PPC Ads', type: 'PPC', status: 'Paused', lastReport: null },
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
              { type: 'Meta', connected: false },
              { type: 'GSC', connected: true },
            ],
            campaigns: [
              { id: 3, name: 'Social Campaign', type: 'Social', status: 'Running', lastReport: '2025-10-21' },
            ],
          },
        ],
      },
    ];
  }

  filterClients() {
    const term = this.searchTerm.toLowerCase();
    this.filteredClients = this.clients.filter(client => {
      const matchesTerm =
        client.name.toLowerCase().includes(term) || client.email?.toLowerCase().includes(term);

      const matchesIntegration =
        this.integrationFilter === 'all' ||
        client.domains.some(d =>
          d.integrations.some(i => i.type.toLowerCase() === this.integrationFilter && i.connected)
        );

      let matchesDate = true;
      if (this.dateRange.length === 2) {
        const [start, end] = this.dateRange;
        matchesDate = client.domains.some(d =>
          d.campaigns.some(c => {
            if (!c.lastReport) return false;
            const reportDate = new Date(c.lastReport);
            return reportDate >= start && reportDate <= end;
          })
        );
      }

      return matchesTerm && matchesIntegration && matchesDate;
    });
  }

  getInitials(name: string) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getStatusClass(domain: Domain) {
    return domain.status !== 'Active' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800';
  }

  openPreview(client: Client, domain: Domain, campaign: Campaign) {
    this.selectedTemplate = this.templates[0].value;
    this.previewData = { client, domain, campaign };
    this.showPreviewDialog = true;
  }

  downloadReport() {
    console.log('Download report for template:', this.selectedTemplate, this.previewData);
    this.showPreviewDialog = false;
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
  integrations: Integration[];
  campaigns: Campaign[];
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
