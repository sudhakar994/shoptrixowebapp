import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ProgressBarModule } from 'primeng/progressbar';

interface Metric {
  value: number;
  trend: number;
  target: number;
}

interface Template {
  id: number;
  name: string;
  desc: string;
  icon: string;
  gradient: string;
  category: string;
  features: string[];
  avatars: string[];
  metrics: { [key: string]: Metric };
}

@Component({
  selector: 'app-report-template',
  standalone: true,
  imports: [
    CommonModule, 
    ChartModule, 
    ButtonModule, 
    DialogModule,
    CardModule,
    TagModule,
    ProgressBarModule
  ],
  templateUrl: './report-template.component.html',
  styleUrls: ['./report-template.component.scss']
})
export class ReportTemplateComponent implements OnInit {
  isPreviewVisible = false;
  selectedTemplateId: number | null = null;
  selectedTemplate: Template | null = null;
  today = new Date();

  templates: Template[] = [
    {
      id: 1,
      name: 'Unified Marketing Report',
      desc: 'Complete overview of all marketing channels and platforms',
      icon: 'pi pi-chart-line',
      gradient: 'from-blue-600 to-indigo-700',
      category: 'Comprehensive',
      features: ['All Platforms', 'Cross-Channel ROI', 'Complete Funnel'],
      avatars: ['https://i.pravatar.cc/40?img=3', 'https://i.pravatar.cc/40?img=4'],
      metrics: {
        // Google Ads Metrics
        googleAdsSpend: { value: 28500, trend: 12.5, target: 27000 },
        googleAdsConversions: { value: 420, trend: 15.8, target: 380 },
        googleAdsROAS: { value: 4.8, trend: 8.3, target: 4.2 },
        googleAdsCTR: { value: 5.2, trend: 3.1, target: 4.8 },
        
        // Meta Ads Metrics
        metaAdsSpend: { value: 16700, trend: 8.7, target: 16000 },
        metaAdsConversions: { value: 320, trend: 12.4, target: 300 },
        metaAdsROAS: { value: 3.9, trend: 6.2, target: 3.5 },
        metaAdsCPC: { value: 1.85, trend: -5.3, target: 2.00 },
        
        // GA4 Metrics
        totalUsers: { value: 45200, trend: 18.3, target: 40000 },
        totalSessions: { value: 65200, trend: 15.7, target: 60000 },
        bounceRate: { value: 42.5, trend: -8.7, target: 45.0 },
        avgSessionDuration: { value: 3.2, trend: 5.8, target: 3.0 },
        
        // SEO Metrics
        organicTraffic: { value: 28500, trend: 22.4, target: 25000 },
        keywordRankings: { value: 156, trend: 18.9, target: 140 },
        organicConversions: { value: 280, trend: 25.3, target: 240 },
        
        // Email Metrics
        emailOpenRate: { value: 28.5, trend: 5.3, target: 27.0 },
        emailClickRate: { value: 4.2, trend: 12.8, target: 3.8 },
        emailRevenue: { value: 18500, trend: 18.7, target: 16000 },
        
        // Social Media Metrics
        socialEngagement: { value: 4.2, trend: 18.7, target: 3.8 },
        socialReach: { value: 125000, trend: 22.4, target: 110000 },
        socialShares: { value: 1250, trend: 25.3, target: 1000 },
        
        // Shopify/E-commerce Metrics
        totalRevenue: { value: 125430, trend: 15.2, target: 120000 },
        totalOrders: { value: 1250, trend: 15.7, target: 1150 },
        averageOrderValue: { value: 102.5, trend: 8.3, target: 98.0 },
        conversionRate: { value: 2.8, trend: 12.5, target: 2.5 }
      }
    },
    {
      id: 2,
      name: 'Google Ads Report',
      desc: 'Performance analysis for Google Ads campaigns',
      icon: 'pi pi-google',
      gradient: 'from-red-600 to-orange-600',
      category: 'PPC',
      features: ['Campaign Performance', 'ROI Tracking', 'Keyword Analysis'],
      avatars: ['https://i.pravatar.cc/40?img=5', 'https://i.pravatar.cc/40?img=6'],
      metrics: {
        totalSpend: { value: 28500, trend: 12.5, target: 27000 },
        totalConversions: { value: 420, trend: 15.8, target: 380 },
        roas: { value: 4.8, trend: 8.3, target: 4.2 },
        ctr: { value: 5.2, trend: 3.1, target: 4.8 },
        cpc: { value: 2.45, trend: -4.7, target: 2.60 },
        impressions: { value: 245000, trend: 12.5, target: 230000 }
      }
    },
    {
      id: 3,
      name: 'Meta Ads Report',
      desc: 'Performance analysis for Meta advertising campaigns',
      icon: 'pi pi-facebook',
      gradient: 'from-blue-500 to-purple-600',
      category: 'Social Ads',
      features: ['Ad Performance', 'Audience Insights', 'Creative Analysis'],
      avatars: ['https://i.pravatar.cc/40?img=7', 'https://i.pravatar.cc/40?img=8'],
      metrics: {
        totalSpend: { value: 16700, trend: 8.7, target: 16000 },
        totalConversions: { value: 320, trend: 12.4, target: 300 },
        roas: { value: 3.9, trend: 6.2, target: 3.5 },
        cpc: { value: 1.85, trend: -5.3, target: 2.00 },
        reach: { value: 285000, trend: 15.8, target: 260000 },
        frequency: { value: 2.8, trend: -3.2, target: 3.0 }
      }
    },
    {
      id: 4,
      name: 'Google Analytics Report',
      desc: 'Website and user behavior analytics from GA4',
      icon: 'pi pi-chart-bar',
      gradient: 'from-green-600 to-emerald-700',
      category: 'Analytics',
      features: ['User Behavior', 'Acquisition Channels', 'E-commerce Tracking'],
      avatars: ['https://i.pravatar.cc/40?img=9', 'https://i.pravatar.cc/40?img=10'],
      metrics: {
        totalUsers: { value: 45200, trend: 18.3, target: 40000 },
        totalSessions: { value: 65200, trend: 15.7, target: 60000 },
        bounceRate: { value: 42.5, trend: -8.7, target: 45.0 },
        avgSessionDuration: { value: 3.2, trend: 5.8, target: 3.0 },
        pageViews: { value: 125000, trend: 15.2, target: 115000 },
        conversionRate: { value: 2.8, trend: 12.5, target: 2.5 }
      }
    },
    {
      id: 5,
      name: 'SEO Performance Report',
      desc: 'Organic search performance and rankings analysis',
      icon: 'pi pi-search',
      gradient: 'from-teal-600 to-cyan-600',
      category: 'SEO',
      features: ['Keyword Rankings', 'Organic Traffic', 'Backlink Analysis'],
      avatars: ['https://i.pravatar.cc/40?img=11', 'https://i.pravatar.cc/40?img=12'],
      metrics: {
        organicTraffic: { value: 28500, trend: 22.4, target: 25000 },
        keywordRankings: { value: 156, trend: 18.9, target: 140 },
        avgPosition: { value: 4.2, trend: 18.5, target: 5.0 },
        backlinks: { value: 1250, trend: 8.7, target: 1200 },
        domainAuthority: { value: 48, trend: 12.4, target: 45 },
        organicConversions: { value: 280, trend: 25.3, target: 240 }
      }
    },
    {
      id: 6,
      name: 'Email Marketing Report',
      desc: 'Email campaign performance and subscriber analytics',
      icon: 'pi pi-envelope',
      gradient: 'from-cyan-600 to-blue-600',
      category: 'Email',
      features: ['Open Rates', 'Click-through Rates', 'Subscriber Growth'],
      avatars: ['https://i.pravatar.cc/40?img=13', 'https://i.pravatar.cc/40?img=14'],
      metrics: {
        openRate: { value: 28.5, trend: 5.3, target: 27.0 },
        clickRate: { value: 4.2, trend: 12.8, target: 3.8 },
        unsubscribeRate: { value: 0.8, trend: -15.2, target: 1.0 },
        subscribers: { value: 45200, trend: 8.4, target: 44000 },
        revenue: { value: 18500, trend: 18.7, target: 16000 },
        clickToOpenRate: { value: 14.7, trend: 7.2, target: 13.5 }
      }
    },
    {
      id: 7,
      name: 'Social Media Report',
      desc: 'Organic social media engagement and growth analytics',
      icon: 'pi pi-share-alt',
      gradient: 'from-pink-600 to-rose-600',
      category: 'Social',
      features: ['Engagement Rate', 'Audience Growth', 'Content Performance'],
      avatars: ['https://i.pravatar.cc/40?img=15', 'https://i.pravatar.cc/40?img=16'],
      metrics: {
        engagementRate: { value: 4.2, trend: 18.7, target: 3.8 },
        reach: { value: 125000, trend: 22.4, target: 110000 },
        followers: { value: 45200, trend: 8.9, target: 44000 },
        shares: { value: 1250, trend: 25.3, target: 1000 },
        videoViews: { value: 45200, trend: 45.2, target: 35000 },
        impressions: { value: 285000, trend: 18.9, target: 250000 }
      }
    }
  ];

  lineChartData: any;
  barChartData: any;
  pieChartData: any;
  platformChartData: any;

  lineChartOptions: any;
  barChartOptions: any;
  pieChartOptions: any;
  platformChartOptions: any;

  ngOnInit(): void {
    this.createBaseCharts();
  }

  previewTemplate(id: number) {
    this.selectedTemplateId = id;
    this.selectedTemplate = this.templates.find(t => t.id === id) || null;
    this.updateChartsForTemplate(this.selectedTemplate);
    this.isPreviewVisible = true;
  }

  closePreview() {
    this.isPreviewVisible = false;
    this.selectedTemplateId = null;
    this.selectedTemplate = null;
  }

  nextTemplate() {
    if (this.selectedTemplateId === null) return;
    
    const currentIndex = this.templates.findIndex(t => t.id === this.selectedTemplateId);
    const nextIndex = (currentIndex + 1) % this.templates.length;
    this.previewTemplate(this.templates[nextIndex].id);
  }

  previousTemplate() {
    if (this.selectedTemplateId === null) return;
    
    const currentIndex = this.templates.findIndex(t => t.id === this.selectedTemplateId);
    const previousIndex = (currentIndex - 1 + this.templates.length) % this.templates.length;
    this.previewTemplate(this.templates[previousIndex].id);
  }

  getTrendIcon(trend: number): string {
    return trend >= 0 ? 'pi pi-arrow-up text-green-500' : 'pi pi-arrow-down text-red-500';
  }

  formatMetricValue(key: string, value: number): string {
    if (key.includes('Rate') || key.includes('roas') || key.includes('ctr') || 
        key.includes('openRate') || key.includes('clickRate') || key.includes('unsubscribeRate') ||
        key.includes('conversionRate') || key.includes('engagementRate') || key.includes('bounceRate') ||
        key.includes('clickToOpenRate') || key.includes('frequency') || key.includes('avgPosition') ||
        key.includes('domainAuthority')) {
      return value + '%';
    }
    if (key.includes('cpc') || key.includes('averageOrderValue') || key.includes('Spend') || 
        key.includes('revenue') || key.includes('totalRevenue')) {
      return '$' + value.toLocaleString();
    }
    if (key.includes('avgSessionDuration')) {
      return value + ' mins';
    }
    return value.toLocaleString();
  }

  formatMetricKey(key: string): string {
    const result = key.replace(/([A-Z])/g, ' $1');
    return result.charAt(0).toUpperCase() + result.slice(1);
  }

  getMetricsArray(metrics: { [key: string]: Metric }): { key: string; value: Metric }[] {
    return Object.keys(metrics).map(key => ({ key, value: metrics[key] }));
  }

  createBaseCharts() {
    this.lineChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { 
          position: 'top',
          labels: { color: '#6B7280', usePointStyle: true }
        } 
      },
      scales: {
        x: { grid: { color: 'rgba(107, 114, 128, 0.1)' } },
        y: { grid: { color: 'rgba(107, 114, 128, 0.1)' } }
      }
    };

    this.barChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { display: false }
      },
      scales: {
        x: { 
          grid: { display: false },
          ticks: { color: '#6B7280' }
        },
        y: { 
          grid: { color: 'rgba(107, 114, 128, 0.1)' },
          ticks: { color: '#6B7280' }
        }
      }
    };

    this.pieChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { 
          position: 'bottom',
          labels: { color: '#6B7280', usePointStyle: true }
        } 
      }
    };

    this.platformChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      }
    };
  }

  updateChartsForTemplate(template: Template | null) {
    if (!template) return;

    switch(template.id) {
      case 1: // Unified Report
        this.lineChartData = {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            { 
              label: 'Total Revenue', 
              data: [85000, 92000, 105000, 112000, 118000, 125430], 
              borderColor: '#3B82F6', 
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              fill: true
            },
            { 
              label: 'Total Spend', 
              data: [35000, 38000, 42000, 44000, 45000, 45200], 
              borderColor: '#EF4444', 
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              fill: true
            }
          ]
        };

        this.barChartData = {
          labels: ['Google Ads', 'Meta Ads', 'Organic', 'Email', 'Social'],
          datasets: [
            { 
              label: 'Conversions', 
              data: [420, 320, 280, 185, 150], 
              backgroundColor: '#6366F1',
              borderRadius: 6
            }
          ]
        };

        this.pieChartData = {
          labels: ['Google Ads', 'Meta Ads', 'Organic', 'Email', 'Direct', 'Social'],
          datasets: [{
            data: [35, 25, 20, 10, 5, 5],
            backgroundColor: ['#EF4444', '#3B82F6', '#10B981', '#06B6D4', '#8B5CF6', '#EC4899'],
            borderWidth: 0
          }]
        };

        this.platformChartData = {
          labels: ['Google Ads', 'Meta Ads', 'SEO', 'Email', 'Social'],
          datasets: [
            {
              label: 'ROAS',
              data: [4.8, 3.9, 8.2, 6.5, 2.8],
              backgroundColor: '#8B5CF6',
              borderRadius: 6
            }
          ]
        };
        break;

      case 2: // Google Ads
        this.lineChartData = {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            { 
              label: 'Conversions', 
              data: [280, 320, 350, 380, 400, 420], 
              borderColor: '#EF4444', 
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              fill: true
            }
          ]
        };
        break;

      case 3: // Meta Ads
        this.lineChartData = {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            { 
              label: 'Conversions', 
              data: [220, 250, 280, 300, 310, 320], 
              borderColor: '#3B82F6', 
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              fill: true
            }
          ]
        };
        break;

      case 4: // GA4
        this.lineChartData = {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            { 
              label: 'Users', 
              data: [32000, 35000, 38000, 41000, 43000, 45200], 
              borderColor: '#10B981', 
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              fill: true
            }
          ]
        };
        break;

      case 5: // SEO
        this.lineChartData = {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            { 
              label: 'Organic Traffic', 
              data: [18000, 21000, 23000, 25000, 27000, 28500], 
              borderColor: '#06B6D4', 
              backgroundColor: 'rgba(6, 182, 212, 0.1)',
              fill: true
            }
          ]
        };
        break;

      case 6: // Email
        this.lineChartData = {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            { 
              label: 'Open Rate', 
              data: [24.5, 25.8, 26.2, 27.1, 27.8, 28.5], 
              borderColor: '#06B6D4', 
              backgroundColor: 'rgba(6, 182, 212, 0.1)',
              fill: true
            }
          ]
        };
        break;

      case 7: // Social
        this.lineChartData = {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            { 
              label: 'Engagement Rate', 
              data: [2.8, 3.2, 3.5, 3.8, 4.0, 4.2], 
              borderColor: '#EC4899', 
              backgroundColor: 'rgba(236, 72, 153, 0.1)',
              fill: true
            }
          ]
        };
        break;
    }

    // Default charts for specific reports
    if (template.id !== 1) {
      this.barChartData = {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [
          { 
            label: 'Performance', 
            data: [75, 82, 78, 90], 
            backgroundColor: '#6366F1',
            borderRadius: 6
          }
        ]
      };

      this.pieChartData = {
        labels: ['Primary', 'Secondary', 'Tertiary', 'Other'],
        datasets: [{
          data: [45, 25, 20, 10],
          backgroundColor: ['#6366F1', '#10B981', '#F59E0B', '#EF4444'],
          borderWidth: 0
        }]
      };
    }
  }
}