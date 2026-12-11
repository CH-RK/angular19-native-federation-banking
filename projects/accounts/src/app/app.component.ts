import { Component, OnDestroy, OnInit } from '@angular/core';
import type { HostEventMap } from '../../../shell/src/app/host-services';

declare global { interface Window { __HOST_SERVICES__?: { subscribe<K extends keyof HostEventMap>(event: K, handler: (payload: HostEventMap[K]) => void): () => void }; } }

@Component({
  selector: 'app-accounts-remote',
  standalone: true,
  template: `
    <h2>Accounts remote</h2>
    <p>This remote listens for <code>ACCOUNT_SELECTED</code> from the Dashboard.</p>
    <article class="account"><strong>Everyday Checking</strong><span>•••• 1001</span><b>$4,820.50</b></article>
    <article class="account"><strong>Savings</strong><span>•••• 2002</span><b>$12,450.00</b></article>
    <p class="notice">{{ message }}</p>
  `,
  styles: [`.account{display:flex;gap:1rem;justify-content:space-between;align-items:center;padding:1rem;margin:.75rem 0;border:1px solid #dbe3ee;border-radius:12px}.notice{color:#075985;background:#e0f2fe;padding:.75rem;border-radius:8px}`]
})
export class AppComponent implements OnInit, OnDestroy {
  message = 'No account selected yet.';
  private unsubscribe?: () => void;

  ngOnInit(): void {
    this.unsubscribe = window.__HOST_SERVICES__?.subscribe('ACCOUNT_SELECTED', ({ accountId, accountName }) => {
      this.message = `Received from Dashboard: ${accountName} (${accountId})`;
    });
  }

  ngOnDestroy(): void { this.unsubscribe?.(); }
}
