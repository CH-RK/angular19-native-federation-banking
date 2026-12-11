import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-remote',
  standalone: true,
  template: `
    <h2>Dashboard remote</h2>
    <p>Select an account to broadcast an event to the Accounts MFE.</p>
    <button (click)="selectAccount('1001', 'Everyday Checking')">Select Everyday Checking</button>
    <button (click)="selectAccount('2002', 'Savings')">Select Savings</button>
  `
})
export class AppComponent {
  selectAccount(accountId: string, accountName: string): void {
    window.__HOST_SERVICES__?.publish('ACCOUNT_SELECTED', { accountId, accountName });
  }
}
