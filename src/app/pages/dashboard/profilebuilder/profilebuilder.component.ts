import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { AvatarModule } from 'primeng/avatar';
import { CalendarModule } from 'primeng/calendar';
import { FormsModule } from '@angular/forms';
import { Dropdown, DropdownModule } from 'primeng/dropdown';
@Component({
  selector: 'app-profilebuilder',
  imports: [TableModule,CommonModule,       // ✅ Fixes *ngFor, ngClass, etc.
    FormsModule,        // ✅ For ngModel and form bindings
    AvatarModule,       // ✅ Fixes <p-avatar>
    CalendarModule,DropdownModule ],
  templateUrl: './profilebuilder.component.html',
  styleUrl: './profilebuilder.component.scss'
})
export class ProfilebuilderComponent {
   searchText: string = '';
  selectedStatus: string | null = null;

  statusOptions = [
    { label: 'All', value: null },
    { label: 'Active', value: 'Active' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Inactive', value: 'Inactive' },
  ];

  clients: Client[] = [
    { name: 'John Doe', email: 'john@agency.com', company: 'ABC Media', status: 'Active' },
    { name: 'Sarah Lee', email: 'sarah@xyz.com', company: 'XYZ Digital', status: 'Pending' },
    { name: 'Mike Ross', email: 'mike@socially.com', company: 'Socially Ltd.', status: 'Inactive' },
  ];

  filteredClients() {
    return this.clients.filter(c => {
      const matchesSearch = this.searchText
        ? c.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
          c.email.toLowerCase().includes(this.searchText.toLowerCase()) ||
          c.company.toLowerCase().includes(this.searchText.toLowerCase())
        : true;

      const matchesStatus = this.selectedStatus ? c.status === this.selectedStatus : true;

      return matchesSearch && matchesStatus;
    });
  }

  viewClient(client: Client) {
    console.log('View client', client);
    // Later: Navigate to detailed analytics dashboard for client
  }
 editClient(client: Client) {
    console.log('Edit client', client);
    // Later: Open dialog for editing client info
  }

  deleteClient(client: Client) {
    if (confirm(`Are you sure you want to delete ${client.name}?`)) {
      this.clients = this.clients.filter(c => c !== client);
    }
  }
}
interface Client {
  name: string;
  email: string;
  company: string;
  status: string;
}
