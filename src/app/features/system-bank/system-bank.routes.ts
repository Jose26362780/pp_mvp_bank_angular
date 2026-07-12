import { Routes } from '@angular/router';

export const SYSTEM_BANK_ROUTES: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'deposit',
    loadComponent: () =>
      import('./pages/deposit/deposit.component').then((m) => m.DepositComponent),
  },
  {
    path: 'statement',
    loadComponent: () =>
      import('./pages/statement/statement.component').then((m) => m.StatementComponent),
  },
  {
    path: 'transfer',
    loadComponent: () =>
      import('./pages/transfer/transfer.component').then((m) => m.TransferComponent),
  },
  {
    path: 'withdraw',
    loadComponent: () =>
      import('./pages/withdraw/withdraw.component').then((m) => m.WithdrawComponent),
  },
  // Redireciona rota vazia para o login por enquanto
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
