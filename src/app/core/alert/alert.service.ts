import { Injectable } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) { }

  showConfirm(
    message: string,
    acceptCallback: () => void,
    rejectCallback?: () => void,
    event?: Event
  ) {
    this.confirmationService.confirm({
      ...(event ? { target: event.target as EventTarget } : {}),
      message: message,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Yes',
      rejectLabel: 'No',
      accept: () => {
        if (acceptCallback) acceptCallback();
      },
      reject: () => {
        if (rejectCallback) rejectCallback();
      }
    });
  }

  // Show simple message alerts
  showAlert(msg: string, type: 'success' | 'info' | 'warn' | 'error') {
    this.messageService.add({
      severity: type,
      summary: type.toUpperCase(),
      detail: msg,
      life: 2500
    });
  }
}

