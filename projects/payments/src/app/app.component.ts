import { Component } from '@angular/core';

@Component({
  selector: 'app-payments-remote',
  standalone: true,
  template: `
    <h2>Payments remote</h2>
    <p>Submit a demo payment to publish <code>PAYMENT_COMPLETED</code>.</p>
    <label>Amount ($) <input #amount type="number" min="1" value="125" /></label>
    <button (click)="completePayment(amount.value)">Complete demo payment</button>
    <p class="notice">{{ status }}</p>
  `,
  styles: [`input{padding:.6rem;border:1px solid #cbd5e1;border-radius:8px;margin:.5rem}button{padding:.65rem 1rem;border:0;border-radius:8px;background:#0f766e;color:white;cursor:pointer}.notice{margin-top:1rem;color:#166534}`]
})
export class AppComponent {
  status = 'No payment submitted.';
  completePayment(rawAmount: string): void {
    const amount = Number(rawAmount);
    if (!Number.isFinite(amount) || amount <= 0) { this.status = 'Enter an amount greater than zero.'; return; }
    const paymentId = `PAY-${Date.now()}`;
    window.__HOST_SERVICES__?.publish('PAYMENT_COMPLETED', { paymentId, amount, currency: 'USD' });
    this.status = `Demo payment ${paymentId} completed for $${amount.toFixed(2)}.`;
  }
}

declare global {
  interface Window {
    __HOST_SERVICES__?: {
      publish(event: 'PAYMENT_COMPLETED', payload: { paymentId: string; amount: number; currency: string }): void;
    };
  }
}
