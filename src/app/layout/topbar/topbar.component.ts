import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { LayoutService } from '../service/layout.service';
import { ConfiguratorComponent } from '../configurator/configurator.component';
import { MenuModule } from 'primeng/menu';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterModule, CommonModule, MenuModule, StyleClassModule, ConfiguratorComponent],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss'
})
export class TopbarComponent {
  items!: MenuItem[];
  profileItems: MenuItem[] = [];
  constructor(public layoutService: LayoutService,private _router: Router) { }
 ngOnInit() {
  debugger;
    this.profileItems = [
      {
        label: 'Settings',
        icon: 'pi pi-cog',
        command: () => this.logout()  // change to your settings route
      },
      {
        label: 'Logout',
        icon: 'pi pi-sign-out',
        command: () => this.logout()
      }
    ];
  }
  toggleDarkMode() {
    this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
  }
  logout(){
 localStorage.clear();
  this._router.navigate(['/auth/login']);
  }
}