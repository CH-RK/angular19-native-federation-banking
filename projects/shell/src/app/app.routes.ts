import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', loadComponent: () => loadRemoteModule('dashboard', './Component').then((m) => m.AppComponent) },
  { path: 'accounts', loadComponent: () => loadRemoteModule('accounts', './Component').then((m) => m.AppComponent) },
  { path: 'payments', loadComponent: () => loadRemoteModule('payments', './Component').then((m) => m.AppComponent) }
];
