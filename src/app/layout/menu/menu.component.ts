import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { MenuitemComponent } from '../menuitem/menuitem.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule, MenuitemComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {
  model: MenuItem[] = [];

  ngOnInit() {
    this.model = [
      {
        label: 'Home',
        items: [
          { label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/'] },
          { label: 'Client Management', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/dashboard/client-management'] },
        ]
      },
      {
        label: 'Reports',
        items: [
          { label: 'Client Reports', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/dashboard/reports'] },
          { label: 'Report Templates', icon: 'pi pi-fw pi-file', routerLink: ['/dashboard/templates'] },
          { label: 'Perfomance Report', icon: 'pi pi-fw pi-chart-line', routerLink: ['/dashboard/campaignreports'] },
         { label: 'Invite Client for Access', icon: 'pi pi-send', routerLink: ['/dashboard/client-onboarding'] } ,
                  { label: 'Task & Projects', icon: 'pi pi-briefcase', routerLink: ['/dashboard/task'] } // Added sample menu item
// Added sample menu item
 // Added sample menu item
 // Added sample menu item
 // Added sample menu item
        ]
      },
      {
        label: 'Resume',
        items: [
          { label: 'Create Resume', icon: 'pi pi-fw pi-plus-circle', routerLink: ['/resume/create'] },
          { label: 'My Resumes', icon: 'pi pi-fw pi-folder-open', routerLink: ['/resume/my'] },
          { label: 'Download Resume', icon: 'pi pi-fw pi-download', routerLink: ['/resume/download'] },
          { label: 'All Resumes', icon: 'pi pi-fw pi-clone', routerLink: ['/resume/all'] },
          { label: 'Delete/Archive Resume', icon: 'pi pi-fw pi-trash', routerLink: ['/resume/delete-archive'] },
        ]
      },
      {
        label: 'Templates',
        items: [
          { label: 'Browse Templates', icon: 'pi pi-fw pi-eye', routerLink: ['/templates/browse'] },
          { label: 'Change Template', icon: 'pi pi-fw pi-refresh', routerLink: ['/templates/change'] },
          { label: 'Manage Templates', icon: 'pi pi-fw pi-cog', routerLink: ['/templates/manage'] },
          { label: 'Upload Template Preview', icon: 'pi pi-fw pi-upload', routerLink: ['/templates/upload-preview'] },
          { label: 'Set Template Status', icon: 'pi pi-fw pi-check-square', routerLink: ['/templates/set-status'] },
        ]
      },
      {
        label: 'Subscription',
        items: [
          { label: 'My Plan', icon: 'pi pi-fw pi-user-edit', routerLink: ['/subscription/my'] },
          { label: 'Upgrade Plan', icon: 'pi pi-fw pi-sort-amount-up', routerLink: ['/subscription/upgrade'] },
          { label: 'Payment History', icon: 'pi pi-fw pi-calendar', routerLink: ['/subscription/payments'] },
        ]
      },
      {
        label: 'Users',
        items: [
          { label: 'Manage Users', icon: 'pi pi-fw pi-users', routerLink: ['/admin/users'] },
          { label: 'User Details', icon: 'pi pi-fw pi-user', routerLink: ['/admin/user-details'] },
          { label: 'User Subscription', icon: 'pi pi-fw pi-id-card', routerLink: ['/admin/user-subscription'] },
        ]
      },
      {
        label: 'Profile',
        items: [
          { label: 'Edit Profile', icon: 'pi pi-fw pi-user-edit', routerLink: ['/profile/edit'] },
          { label: 'Change Password', icon: 'pi pi-fw pi-lock', routerLink: ['/profile/change-password'] },
        ]
      },
      {
        label: 'Plans',
        items: [
          { label: 'Manage Plans', icon: 'pi pi-fw pi-briefcase', routerLink: ['/plans/manage'] },
          { label: 'Assign Plan to User', icon: 'pi pi-fw pi-user-plus', routerLink: ['/plans/assign'] },
        ]
      },
      {
        label: 'Payment',
        items: [
          { label: 'View Transactions', icon: 'pi pi-fw pi-credit-card', routerLink: ['/payments/transactions'] },
          { label: 'Refund / Cancel Payments', icon: 'pi pi-fw pi-undo', routerLink: ['/payments/refund'] },
        ]
      },
      {
        label: 'Audit Logs',
        items: [
          { label: 'Activity Logs', icon: 'pi pi-fw pi-history', routerLink: ['/audit/logs'] },
        ]
      },
      {
        label: 'Settings',
        items: [
          { label: 'System Configuration', icon: 'pi pi-fw pi-cog', routerLink: ['/settings/system'] },
          { label: 'Manage Roles & Permissions', icon: 'pi pi-fw pi-shield', routerLink: ['/settings/roles'] },
        ]
      },
      {
        label: 'Help & Support',
        items: [
          { label: 'FAQ', icon: 'pi pi-fw pi-question-circle', routerLink: ['/support/faq'] },
          { label: 'Contact Support', icon: 'pi pi-fw pi-envelope', routerLink: ['/support/contact'] },
          { label: 'Feedback', icon: 'pi pi-fw pi-comment', routerLink: ['/support/feedback'] },
          { label: 'Manage FAQs', icon: 'pi pi-fw pi-list', routerLink: ['/support/manage-faqs'] },
          { label: 'View Support Tickets', icon: 'pi pi-fw pi-inbox', routerLink: ['/support/tickets'] },
          { label: 'View Feedback', icon: 'pi pi-fw pi-comments', routerLink: ['/support/view-feedback'] },
        ]
      },
      {
        label: 'Others',
        items: [
          { label: 'Logout', icon: 'pi pi-fw pi-sign-out', routerLink: ['/logout'] },
        ]
      },
      {
        label: 'Menus',
        items: [
          { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', routerLink: ['/uikit/formlayout'] },
          { label: 'Input', icon: 'pi pi-fw pi-check-square', routerLink: ['/uikit/input'] },
          { label: 'Button', icon: 'pi pi-fw pi-mobile', class: 'rotated-icon', routerLink: ['/uikit/button'] },
          { label: 'Table', icon: 'pi pi-fw pi-table', routerLink: ['/uikit/table'] },
          { label: 'List', icon: 'pi pi-fw pi-list', routerLink: ['/uikit/list'] },
          { label: 'Tree', icon: 'pi pi-fw pi-share-alt', routerLink: ['/uikit/tree'] },
          { label: 'Panel', icon: 'pi pi-fw pi-tablet', routerLink: ['/uikit/panel'] },
          { label: 'Overlay', icon: 'pi pi-fw pi-clone', routerLink: ['/uikit/overlay'] },
          { label: 'Media', icon: 'pi pi-fw pi-image', routerLink: ['/uikit/media'] },
          { label: 'Menu', icon: 'pi pi-fw pi-bars', routerLink: ['/uikit/menu'] },
          { label: 'Message', icon: 'pi pi-fw pi-comment', routerLink: ['/uikit/message'] },
          { label: 'File', icon: 'pi pi-fw pi-file', routerLink: ['/uikit/file'] },
          { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/uikit/charts'] },
          { label: 'Timeline', icon: 'pi pi-fw pi-calendar', routerLink: ['/uikit/timeline'] },
          { label: 'Misc', icon: 'pi pi-fw pi-circle', routerLink: ['/uikit/misc'] }
        ]
      },
      {
        label: 'Pages',
        icon: 'pi pi-fw pi-briefcase',
        routerLink: ['/pages'],
        items: [
          {
            label: 'Landing',
            icon: 'pi pi-fw pi-globe',
            routerLink: ['/landing']
          },
          {
            label: 'Auth',
            icon: 'pi pi-fw pi-user',
            items: [
              {
                label: 'Login',
                icon: 'pi pi-fw pi-sign-in',
                routerLink: ['/auth/login']
              },
              {
                label: 'Error',
                icon: 'pi pi-fw pi-times-circle',
                routerLink: ['/auth/error']
              },
              {
                label: 'Access Denied',
                icon: 'pi pi-fw pi-lock',
                routerLink: ['/auth/access']
              },
              {
                label: 'Verification',
                icon: 'pi pi-fw pi-lock',
                routerLink: ['/auth/verification']
              },
              {
                label: 'Forgot Password',
                icon: 'pi pi-fw pi-lock',
                routerLink: ['/auth/forgot-password']
              },
              {
                label: 'Reset Password',
                icon: 'pi pi-fw pi-lock',
                routerLink: ['/auth/reset-password']
              },
            ]
          },
          {
            label: 'Crud',
            icon: 'pi pi-fw pi-pencil',
            routerLink: ['/pages/crud']
          },
          {
            label: 'Not Found',
            icon: 'pi pi-fw pi-exclamation-circle',
            routerLink: ['/pages/notfound']
          },
          {
            label: 'Empty',
            icon: 'pi pi-fw pi-circle-off',
            routerLink: ['/pages/empty']
          }
        ]
      },
      {
        label: 'Hierarchy',
        items: [
          {
            label: 'Submenu 1',
            icon: 'pi pi-fw pi-bookmark',
            items: [
              {
                label: 'Submenu 1.1',
                icon: 'pi pi-fw pi-bookmark',
                items: [
                  { label: 'Submenu 1.1.1', icon: 'pi pi-fw pi-bookmark' },
                  { label: 'Submenu 1.1.2', icon: 'pi pi-fw pi-bookmark' },
                  { label: 'Submenu 1.1.3', icon: 'pi pi-fw pi-bookmark' }
                ]
              },
              {
                label: 'Submenu 1.2',
                icon: 'pi pi-fw pi-bookmark',
                items: [{ label: 'Submenu 1.2.1', icon: 'pi pi-fw pi-bookmark' }]
              }
            ]
          },
          {
            label: 'Submenu 2',
            icon: 'pi pi-fw pi-bookmark',
            items: [
              {
                label: 'Submenu 2.1',
                icon: 'pi pi-fw pi-bookmark',
                items: [
                  { label: 'Submenu 2.1.1', icon: 'pi pi-fw pi-bookmark' },
                  { label: 'Submenu 2.1.2', icon: 'pi pi-fw pi-bookmark' }
                ]
              },
              {
                label: 'Submenu 2.2',
                icon: 'pi pi-fw pi-bookmark',
                items: [{ label: 'Submenu 2.2.1', icon: 'pi pi-fw pi-bookmark' }]
              }
            ]
          }
        ]
      },
      {
        label: 'Get Started',
        items: [
          {
            label: 'Documentation',
            icon: 'pi pi-fw pi-book',
            routerLink: ['/documentation']
          },
          {
            label: 'View Source',
            icon: 'pi pi-fw pi-github',
            url: 'https://github.com/primefaces/sakai-ng',
            target: '_blank'
          }
        ]
      }
    ];
  }
}
